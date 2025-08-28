import { action, define, observable, toJS } from '@formily/reactive'
import { uid, isFn } from '@designable/shared'
import { GlobalRegistry } from '../registry'
import { TreeNode } from './TreeNode'

export interface IYapiTreeNode {
  componentName?: string
  sourceName?: string
  hidden?: boolean
  isSourceNode?: boolean
  id?: string
  props?: Record<string | number | symbol, any>
  children?: IYapiTreeNode[]
  origin: TreeNode
}

export interface INodeFinder1 {
  (node: YapiTreeNode): boolean
}

const removeNode = (node: YapiTreeNode) => {
  if (node.parent) {
    node.parent.children = node.parent.children.filter(child => child !== node)
  }
}

const resetNodesParent = (nodes: YapiTreeNode[], parent: YapiTreeNode) => {
  // 重置节点深度
  const resetDepth = (node: YapiTreeNode) => {
    // 如果有父节点，深度为父节点深度+1，否则为0
    // 递归重置子节点深度
    node.children.forEach(resetDepth)
  }

  // 浅重置节点，只重置当前节点，不递归子节点
  const shallowReset = (node: YapiTreeNode) => {
    // 重置父节点和根节点
    node.parent = parent
    node.root = parent.root
    // 重置节点深度
    resetDepth(node)
  }

  // 深重置节点，包括当前节点和所有子节点
  const deepReset = (node: YapiTreeNode) => {
    // 浅重置当前节点
    shallowReset(node)
    // 递归重置所有子节点
    resetNodesParent(node.children, node)
  }

  return nodes.map(node => {
    // 如果节点就是父节点，直接返回
    if (node === parent) return node
    // 如果父节点不是源节点
    if (!parent.isSourceNode) {
      // 如果当前节点是源节点，克隆节点并重置深度
      if (node.isSourceNode) {
        node = node.clone(parent)
        resetDepth(node)
      } else if (!node.isRoot && node.isInOperation) {
        // 如果节点不是根节点且在操作中，从选择中移除并从父节点中移除，然后浅重置
        node.root.operation.selection.remove(node)
        removeNode(node)
        shallowReset(node)
      } else {
        // 否则深重置节点
        deepReset(node)
      }
    } else {
      // 如果父节点是源节点，深重置节点
      deepReset(node)
    }

    return node
  })
}

export const yapiTreeNodeMap = new Map<string, YapiTreeNode>()

export class YapiTreeNode {
  parent: YapiTreeNode

  root: YapiTreeNode

  id: string

  componentName = 'NO_NAME_COMPONENT'

  children: YapiTreeNode[] = []

  origin: TreeNode

  // props: any

  constructor(node: TreeNode, parent?: YapiTreeNode) {
    this.id = node.id || uid()
    this.origin = node
    // this.props = toJS(node.props)
    yapiTreeNodeMap.set(this.id, this)

    if (parent) {
      this.parent = parent
      this.root = parent.root
    } else {
      this.parent = this
      this.root = this
    }

    this.makeObservable()
  }

  makeObservable() {
    define(this, {
      componentName: observable.ref,
      // props: observable,
      children: observable.shallow,
      append: action,
      clone: action,
      remove: action,
      setProps: action,
      setChildren: action,
      insertChildren: action,
      setComponent: action,
    })
  }

  get type() {
    return this.origin.props?.type
  }
  get props() {
    return this.origin.props
  }

  /**
   * 重置节点数组中每个节点的父节点
   *
   * @param nodes 要重置父节点的节点数组
   * @param parent 新的父节点
   * @returns 返回已经重置父节点的节点数组
   *
   * 说明：
   * - 通过过滤掉当前节点（this），避免自我引用导致的循环引用问题
   * - 调用 resetNodesParent 方法实际进行父节点的重置操作
   */
  resetNodesParent(nodes: YapiTreeNode[], parent: YapiTreeNode) {
    return resetNodesParent(
      nodes.filter(node => node !== this),
      parent,
    )
  }

  setProps(props?: any) {
    this.origin.setProps(props)
  }

  setComponent(dragNode: TreeNode) {
    /**
     * 模拟treeNode的setProps函数
     * 由于setProps是将【原有props】和【传入props】合并，但是object组件的props中只有type而没有x-component
     * 直接使用props的合并会导致type: object与x-component: [某个组件]共存，会导致渲染问题
     * 因此这里只保留name\x-decorator\x-designable-id，其他字段删除
     * */
    const originNode = this.origin
    const newProps = {
      ...(dragNode.props || {}),
      // 保留title\name\x-decorator\x-decorator-props\x-designable-id\x-component-props.style
      name: originNode?.props?.name || '',
      title: originNode?.props?.title || '',
      'x-decorator': originNode?.props?.['x-decorator'] || '',
      'x-decorator-props': originNode?.props?.['x-decorator-props'] || {},
      'x-component-props': {
        style: originNode?.props?.['x-component-props']?.style || {},
      },
      'x-designable-id': originNode?.props?.['x-designable-id'] || '',
    }
    originNode.setProps(newProps)
    this.props = newProps
  }

  append(...nodes: YapiTreeNode[]) {
    this.origin.append(...nodes.map(item => item.origin))
  }

  insertChildren(start: number, ...nodes: YapiTreeNode[]) {
    this.origin.insertChildren(start, ...nodes.map(node => node.origin))

    if (this.children?.length) {
      const newNodes = this.resetNodesParent(nodes, this)
      if (!newNodes.length) return []

      this.children = this.children.reduce((buf, node, index) => {
        if (index === start) {
          return buf.concat(newNodes).concat([node])
        }
        return buf.concat([node])
      }, [] as YapiTreeNode[])
      return newNodes
    }
  }

  setChildren(...nodes: YapiTreeNode[]) {
    this.origin.setChildren(...nodes.map(node => node.origin))
    const newNodes = this.resetNodesParent(nodes, this)
    this.children = newNodes
  }

  remove() {
    removeNode(this)
    yapiTreeNodeMap.delete(this.id)
    this.origin.remove()
  }

  clone() {
    const originNode = this.origin

    const newNode = originNode.clone()
    const newYapiTreeNode = new YapiTreeNode(newNode)
    return newYapiTreeNode
  }
}
