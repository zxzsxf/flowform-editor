import { action, define, observable, toJS } from '@formily/reactive'
import { uid, isFn } from '@designable/shared'
import { Operation } from './Operation'
import {
  InsertBeforeEvent,
  InsertAfterEvent,
  InsertChildrenEvent,
  PrependNodeEvent,
  AppendNodeEvent,
  WrapNodeEvent,
  UpdateChildrenEvent,
  RemoveNodeEvent,
  UpdateNodePropsEvent,
  CloneNodeEvent,
  FromNodeEvent,
} from '../events'
import { IDesignerControllerProps, IDesignerProps, IDesignerLocales } from '../types'
import { GlobalRegistry } from '../registry'
import { mergeLocales } from '../internals'
import { getGlobalInfo } from '@/utils/get-global-info'
export interface ITreeNode {
  componentName?: string
  sourceName?: string
  operation?: Operation
  hidden?: boolean
  isSourceNode?: boolean
  id?: string
  props?: Record<string | number | symbol, any>
  children?: ITreeNode[]
}

export interface INodeFinder {
  (node: TreeNode): boolean
}

const { isSgs } = getGlobalInfo()

// 此处用Map的话，会不会在from一个新的树时，没有把旧的子节点删除？
const TreeNodes = new Map<string, TreeNode>()

const CommonDesignerPropsMap = new Map<string, IDesignerControllerProps>()

const removeNode = (node: TreeNode) => {
  if (node.parent) {
    node.parent.children = node.parent.children.filter(child => child !== node)
  }
}

const resetNodesParent = (nodes: TreeNode[], parent: TreeNode) => {
  // 重置节点深度
  const resetDepth = (node: TreeNode) => {
    // 如果有父节点，深度为父节点深度+1，否则为0
    node.depth = node.parent ? node.parent.depth + 1 : 0
    // 递归重置子节点深度
    node.children.forEach(resetDepth)
  }

  // 浅重置节点，只重置当前节点，不递归子节点
  const shallowReset = (node: TreeNode) => {
    // 重置父节点和根节点
    node.parent = parent
    node.root = parent.root
    // 重置节点深度
    resetDepth(node)
  }

  // 深重置节点，包括当前节点和所有子节点
  const deepReset = (node: TreeNode) => {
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
    // 检查节点是否已经注册，如果没有，则注册
    if (!TreeNodes.has(node.id)) {
      TreeNodes.set(node.id, node)
      CommonDesignerPropsMap.set(node.componentName, node.designerProps)
    }
    return node
  })
}


const resetParent = (node: TreeNode, parent: TreeNode) => {
  return resetNodesParent([node], parent)[0]
}

const resolveDesignerProps = (node: TreeNode, props: IDesignerControllerProps) => {
  if (isFn(props)) return props(node)
  return props
}

export class TreeNode {
  parent: TreeNode

  root: TreeNode

  operation: Operation

  id: string

  depth = 0

  hidden = false

  componentName = 'NO_NAME_COMPONENT'

  sourceName = ''

  props: ITreeNode['props'] = {}

  children: TreeNode[] = []

  isSelfSourceNode: boolean

  constructor(node?: ITreeNode, parent?: TreeNode) {
    if (node instanceof TreeNode) {
      return node
    }
    this.id = node.id || uid()
    if (parent) {
      this.parent = parent
      this.depth = parent.depth + 1
      this.root = parent.root
      TreeNodes.set(this.id, this)
    } else {
      this.root = this
      this.operation = node.operation
      this.isSelfSourceNode = node.isSourceNode || false
      TreeNodes.set(this.id, this)
    }
    if (node) {
      this.from(node)
    }
    // 如果在sgs场景下，需要在侧边栏字段名处显示id。
    if(isSgs) {
      this.setProps({name: this.id})
    }
    this.makeObservable()
  }

  makeObservable() {
    define(this, {
      componentName: observable.ref,
      props: observable,
      hidden: observable.ref,
      children: observable.shallow,
      designerProps: observable.computed,
      designerLocales: observable.computed,
      wrap: action,
      prepend: action,
      append: action,
      insertAfter: action,
      insertBefore: action,
      remove: action,
      setProps: action,
      setChildren: action,
      setComponentName: action,
    })
  }

  get designerProps(): IDesignerProps {
    const behaviors = GlobalRegistry.getDesignerBehaviors(this)
    const designerProps: IDesignerProps = behaviors.reduce((buf, pattern) => {
      if (!pattern.designerProps) return buf
      Object.assign(buf, resolveDesignerProps(this, pattern.designerProps))
      return buf
    }, {})
    return designerProps
  }

  get designerLocales(): IDesignerLocales {
    const behaviors = GlobalRegistry.getDesignerBehaviors(this)
    const designerLocales: IDesignerLocales = behaviors.reduce((buf, pattern) => {
      if (!pattern.designerLocales) return buf
      mergeLocales(buf, pattern.designerLocales)
      return buf
    }, {})
    return designerLocales
  }

  get previous() {
    if (this.parent === this || !this.parent) return
    return this.parent.children[this.index - 1]
  }

  get next() {
    if (this.parent === this || !this.parent) return
    return this.parent.children[this.index + 1]
  }

  get siblings() {
    if (this.parent) {
      return this.parent.children.filter(node => node !== this)
    }
    return []
  }

  get index() {
    if (this.parent === this || !this.parent) return 0
    return this.parent.children.indexOf(this)
  }

  /**
   * 获取当前节点的所有后代节点
   *
   * 通过递归遍历当前节点的子节点，将每个子节点及其后代节点累加到结果数组中。
   * 使用 reduce 方法遍历子节点数组，对每个子节点执行以下操作：
   * - 将当前子节点添加到累加器数组中
   * - 递归调用当前子节点的 descendants getter，将其结果也添加到累加器数组中
   * 最终返回包含所有后代节点的数组。
   */
  get descendants(): TreeNode[] {
    return this.children.reduce((buf, node) => {
      return buf.concat(node).concat(node.descendants)
    }, [])
  }

  get isRoot() {
    return this === this.root
  }

  get isInOperation() {
    return !!this.root?.operation
  }

  get lastChild() {
    return this.children[this.children.length - 1]
  }

  get firstChild() {
    return this.children[0]
  }

  /**
   * 判断当前节点是否为源节点
   *
   * @returns {boolean} 如果根节点是源节点，则返回 true；否则返回 false
   *
   * 说明：
   * - 源节点通常指设计器中的原始组件节点
   * - 该属性通过检查根节点的 isSelfSourceNode 属性来确定
   * - 这样设计可以让整个树结构共享相同的源节点状态
   */
  get isSourceNode() {
    return this.root.isSelfSourceNode
  }

  getPrevious(step = 1) {
    return this.parent.children[this.index - step]
  }

  getAfter(step = 1) {
    return this.parent.children[this.index + step]
  }

  getSibling(index = 0) {
    return this.parent.children[index]
  }

  /**
   * 获取当前节点及其所有父节点
   *
   * @param node 可选参数，指定从哪个节点开始获取父节点。如果不传，则默认从当前节点开始。
   * @returns TreeNode[] 包含当前节点及其所有父节点的数组
   */
  getParents(node?: TreeNode): TreeNode[] {
    const _node = node || this
    return _node?.parent ? [_node.parent].concat(this.getParents(_node.parent)) : []
  }

  getParentByDepth(depth = 0) {
    let parent = this.parent
    if (parent?.depth === depth) {
      return parent
    } else {
      return parent?.getParentByDepth(depth)
    }
  }

  getMessage(token: string) {
    return GlobalRegistry.getDesignerMessage(token, this.designerLocales)
  }

  /**
   * 判断指定节点是否为当前节点的祖先节点
   *
   * @param node 要判断的目标节点
   * @returns {boolean} 如果目标节点是当前节点的祖先节点，则返回 true；否则返回 false
   *
   * 说明：
   * - 如果目标节点与当前节点相同，或者目标节点是当前节点的直接父节点，则直接返回 false，因为这两种情况不符合祖先节点的定义
   * - 使用 `contains` 方法来判断目标节点是否包含当前节点，从而确定目标节点是否为祖先节点
   */
  isMyAncestor(node: TreeNode) {
    if (node === this || this.parent === node) return false
    return node.contains(this)
  }

  isMyParent(node: TreeNode) {
    return this.parent === node
  }

  isMyParents(node: TreeNode) {
    if (node === this) return false
    return this.isMyParent(node) || this.isMyAncestor(node)
  }

  isMyChild(node: TreeNode) {
    return node.isMyParent(this)
  }

  isMyChildren(node: TreeNode) {
    return node.isMyParents(this)
  }

  /**
   * 捕获当前状态快照
   *
   * @param type 可选参数，指定快照的类型
   *
   * 说明：
   * - 如果当前节点所在的根节点有操作对象，则调用操作对象的 snapshot 方法来捕获快照
   * - 这个方法通常在某些操作之后调用，用于记录操作前后的状态变化，便于后续的撤销、重做等操作
   */
  takeSnapshot(type?: string) {
    if (this.root?.operation) {
      this.root.operation.snapshot(type)
    }
  }

  triggerMutation<T>(event: any, callback?: () => T, defaults?: T): T {
    if (this.root?.operation) {
      const result = this.root.operation.dispatch(event, callback) || defaults
      this.takeSnapshot(event?.type)
      return result
    } else if (isFn(callback)) {
      return callback()
    }
  }

  /**
   * 查找满足条件的第一个节点
   *
   * @param finder 一个函数，用于判断节点是否满足条件
   * @returns {TreeNode | undefined} 返回找到的第一个满足条件的节点，如果没有找到则返回 undefined
   */
  find(finder: INodeFinder): TreeNode {
    if (finder(this)) {
      return this
    } else {
      let finded = undefined
      this.eachChildren(node => {
        if (finder(node)) {
          finded = node
          return false
        }
      })
      return finded
    }
  }

  findAll(finder: INodeFinder): TreeNode[] {
    const results = []
    if (finder(this)) {
      results.push(this)
    }
    this.eachChildren(node => {
      if (finder(node)) {
        results.push(node)
      }
    })
    return results
  }

  /**
   * 计算当前节点与指定节点之间的距离
   *
   * @param node 要计算距离的目标节点
   * @returns 距离值。如果两个节点不在同一个树中，或者不是同一父节点的子节点，则返回 Infinity
   */
  distanceTo(node: TreeNode) {
    if (this.root !== node.root) {
      return Infinity
    }
    if (this.parent !== node.parent) {
      return Infinity
    }
    return Math.abs(this.index - node.index)
  }

  /**
   * 获取当前节点与指定节点之间的所有兄弟节点
   *
   * @param node 指定的目标节点
   * @returns TreeNode[] 返回位于当前节点与指定节点之间的所有兄弟节点数组
   *
   * 说明：
   * - 如果当前节点与指定节点不具有相同的父节点，则返回空数组，表示没有交叉的兄弟节点
   * - 计算当前节点与指定节点在父节点的子节点数组中的索引位置，确定遍历的起始和结束位置
   * - 遍历这两个索引之间的所有节点，并将它们收集到结果数组中返回
   */
  crossSiblings(node: TreeNode): TreeNode[] {
    if (this.parent !== node.parent) return []
    const minIndex = Math.min(this.index, node.index)
    const maxIndex = Math.max(this.index, node.index)
    const results = []
    for (let i = minIndex + 1; i < maxIndex; i++) {
      results.push(this.parent.children[i])
    }
    return results
  }

  /**
   * 判断节点是否允许作为兄弟节点插入
   *
   * @param nodes 要插入的节点数组
   * @returns {boolean} 如果允许插入则返回 true，否则返回 false
   *
   * 说明：
   * - 首先检查 designerProps 中是否定义了 allowSiblings 方法，并调用它判断是否允许插入
   * - 如果未定义 allowSiblings 方法或方法允许插入，则进一步检查父节点是否允许插入这些节点
   */
  allowSibling(nodes: TreeNode[]) {
    if (this.designerProps?.allowSiblings?.(this, nodes) === false) return false
    return this.parent?.allowAppend(nodes)
  }

  allowDrop(parent: TreeNode) {
    console.log('allowDrop nodes', this.designerProps.allowDrop);
    
    if (!isFn(this.designerProps.allowDrop)) return true
    return this.designerProps.allowDrop(parent)
  }

  allowAppend(nodes: TreeNode[]) {
    console.log('allowAppend nodes', this.designerProps);

    if (!this.designerProps?.droppable) return false
    if (this.designerProps?.allowAppend?.(this, nodes) === false) return false
    if (nodes.some(node => !node.allowDrop(this))) return false
    if (this.root === this) return true
    return true
  }

  allowClone() {
    if (this === this.root) return false
    return this.designerProps.cloneable ?? true
  }

  allowDrag() {
    if (this === this.root && !this.isSourceNode) return false
    return this.designerProps.draggable ?? true
  }

  allowResize(): false | Array<'x' | 'y'> {
    if (this === this.root && !this.isSourceNode) return false
    const { resizable } = this.designerProps
    if (!resizable) return false
    if (resizable.width && resizable.height) return ['x', 'y']
    if (resizable.width) return ['x']
    return ['y']
  }

  allowTranslate(): boolean {
    if (this === this.root && !this.isSourceNode) return false
    const { translatable } = this.designerProps
    if (translatable?.x && translatable?.y) return true
    return false
  }

  allowDelete() {
    if (this === this.root) return false
    return this.designerProps.deletable ?? true
  }

  findById(id: string) {
    if (!id) return
    if (this.id === id) return this
    if (this.children?.length > 0) {
      return TreeNodes.get(id)
    }
  }

  /**
   * 判断当前节点是否包含指定的节点或节点数组
   *
   * @param nodes 要判断的节点或节点数组
   * @returns {boolean} 如果所有指定的节点都被当前节点包含，则返回 true；否则返回 false
   *
   * 说明：
   * - 一个节点被认为包含另一个节点，如果它是另一个节点的父节点、祖先节点，或者就是那个节点本身
   * - 使用 `every` 方法遍历所有传入的节点，对每个节点进行判断
   * - 对于每个节点，如果它等于当前节点、它的父节点是当前节点，或者它在当前节点的某个深度上的父节点是当前节点，则认为当前节点包含它
   */
  contains(...nodes: TreeNode[]) {
    return nodes.every(node => {
      if (node === this || node?.parent === this || node?.getParentByDepth(this.depth) === this) {
        return true
      }
      return false
    })
  }

  eachChildren(callback?: (node: TreeNode) => void | boolean) {
    if (isFn(callback)) {
      for (let i = 0; i < this.children.length; i++) {
        const node = this.children[i]
        if (callback(node) === false) return
        node.eachChildren(callback)
      }
    }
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
  resetNodesParent(nodes: TreeNode[], parent: TreeNode) {
    return resetNodesParent(
      nodes.filter(node => node !== this),
      parent,
    )
  }

  setProps(props?: any) {
    return this.triggerMutation(
      new UpdateNodePropsEvent({
        target: this,
        source: null,
      }),
      () => {
        Object.assign(this.props, props)
      },
    )
  }

  setComponentName(componentName: string) {
    this.componentName = componentName
  }

  /**
   * 在当前节点的子节点数组前添加一个或多个节点
   *
   * @param nodes 要添加的节点数组
   * @returns 添加后的新节点数组，如果因为循环引用而未添加，则返回空数组
   */
  prepend(...nodes: TreeNode[]) {
    //检查是否存在循环引用：if (nodes.some(node => node.contains(this))) return []：首先检查传入的节点中是否有任何一个节点包含（即是父节点或祖先节点）当前节点，如果是，则存在循环引用，直接返回空数组，避免无限循环或错误。
    if (nodes.some(node => node.contains(this))) return []
    const originSourceParents = nodes.map(node => node.parent)
    const newNodes = this.resetNodesParent(nodes, this)
    if (!newNodes.length) return []
    return this.triggerMutation(
      new PrependNodeEvent({
        originSourceParents,
        target: this,
        source: newNodes,
      }),
      () => {
        this.children = newNodes.concat(this.children)
        return newNodes
      },
      [],
    )
  }

  append(...nodes: TreeNode[]) {
    if (nodes.some(node => node.contains(this))) return []
    const originSourceParents = nodes.map(node => node.parent)
    const newNodes = this.resetNodesParent(nodes, this)
    if (!newNodes.length) return []
    return this.triggerMutation(
      new AppendNodeEvent({
        originSourceParents,
        target: this,
        source: newNodes,
      }),
      () => {
        this.children = this.children.concat(newNodes)
        return newNodes
      },
      [],
    )
  }

  wrap(wrapper: TreeNode) {
    if (wrapper === this) return
    const parent = this.parent
    return this.triggerMutation(
      new WrapNodeEvent({
        target: this,
        source: wrapper,
      }),
      () => {
        resetParent(this, wrapper)
        resetParent(wrapper, parent)
        return wrapper
      },
    )
  }

  insertAfter(...nodes: TreeNode[]) {
    const parent = this.parent
    if (nodes.some(node => node.contains(this))) return []
    if (parent?.children?.length) {
      const originSourceParents = nodes.map(node => node.parent)
      const newNodes = this.resetNodesParent(nodes, parent)
      if (!newNodes.length) return []

      return this.triggerMutation(
        new InsertAfterEvent({
          originSourceParents,
          target: this,
          source: newNodes,
        }),
        () => {
          parent.children = parent.children.reduce((buf, node) => {
            if (node === this) {
              return buf.concat([node]).concat(newNodes)
            } else {
              return buf.concat([node])
            }
          }, [])
          return newNodes
        },
        [],
      )
    }
    return []
  }

  insertBefore(...nodes: TreeNode[]) {
    const parent = this.parent
    if (nodes.some(node => node.contains(this))) return []
    if (parent?.children?.length) {
      const originSourceParents = nodes.map(node => node.parent)
      const newNodes = this.resetNodesParent(nodes, parent)
      if (!newNodes.length) return []
      return this.triggerMutation(
        new InsertBeforeEvent({
          originSourceParents,
          target: this,
          source: newNodes,
        }),
        () => {
          parent.children = parent.children.reduce((buf, node) => {
            if (node === this) {
              return buf.concat(newNodes).concat([node])
            } else {
              return buf.concat([node])
            }
          }, [])
          return newNodes
        },
        [],
      )
    }
    return []
  }

  insertChildren(start: number, ...nodes: TreeNode[]) {
    if (nodes.some(node => node.contains(this))) return []
    if (this.children?.length) {
      const originSourceParents = nodes.map(node => node.parent)
      const newNodes = this.resetNodesParent(nodes, this)
      if (!newNodes.length) return []
      return this.triggerMutation(
        new InsertChildrenEvent({
          originSourceParents,
          target: this,
          source: newNodes,
        }),
        () => {
          this.children = this.children.reduce((buf, node, index) => {
            if (index === start) {
              return buf.concat(newNodes).concat([node])
            }
            return buf.concat([node])
          }, [])
          return newNodes
        },
        [],
      )
    }
    return []
  }

  setChildren(...nodes: TreeNode[]) {
    const originSourceParents = nodes.map(node => node.parent)
    const newNodes = this.resetNodesParent(nodes, this)
    return this.triggerMutation(
      new UpdateChildrenEvent({
        originSourceParents,
        target: this,
        source: newNodes,
      }),
      () => {
        this.children = newNodes
        return newNodes
      },
      [],
    )
  }

  /**
   * @deprecated
   * please use `setChildren`
   */
  setNodeChildren(...nodes: TreeNode[]) {
    return this.setChildren(...nodes)
  }

  remove() {
    return this.triggerMutation(
      new RemoveNodeEvent({
        target: this,
        source: null,
      }),
      () => {
    console.log(this)

        removeNode(this)
        console.log(234)
        TreeNodes.delete(this.id)
      },
    )
  }

  clone(parent?: TreeNode) {
    const newNode = new TreeNode(
      {
        id: uid(),
        componentName: this.componentName,
        sourceName: this.sourceName,
        props: toJS(this.props),
        children: [],
      },
      parent ? parent : this.parent,
    )
    newNode.children = resetNodesParent(
      this.children.map(child => {
        return child.clone(newNode)
      }),
      newNode,
    )
    return this.triggerMutation(
      new CloneNodeEvent({
        target: this,
        source: newNode,
      }),
      () => newNode,
    )
  }

  /**
   * 从给定的节点信息创建或更新当前节点
   *
   * @param node 可选的节点信息，用于更新当前节点的属性和子节点
   * @returns 触发的变更事件结果
   *
   * 说明：
   * - 如果没有提供节点信息，则不执行任何操作
   * - 触发一个从节点事件，用于处理节点信息的更新
   * - 如果提供的节点 ID 与当前节点 ID 不同，则更新当前节点在全局节点映射中的注册
   * - 更新当前节点的组件名称、属性、隐藏状态和子节点
   * - 子节点会被递归地转换为 TreeNode 实例
   */
  from(node?: ITreeNode) {
    if (!node) return
    return this.triggerMutation(
      new FromNodeEvent({
        target: this,
        source: node,
      }),
      () => {
        if (node.id && node.id !== this.id) {
          TreeNodes.delete(this.id) // 删除当前节点在全局映射中的旧注册
          TreeNodes.set(node.id, this) // 用新的 ID 注册当前节点
          this.id = node.id // 更新当前节点的 ID
        }
        if (node.componentName) {
          this.componentName = node.componentName // 更新组件名称
        }
        this.props = node.props ?? {} // 更新节点属性，如果未提供则初始化为空对象
        if (node.hidden) {
          this.hidden = node.hidden // 更新节点的隐藏状态
        }
        if (node.children) {
          this.children =
            node.children?.map?.(node => {
              return new TreeNode(node, this) // 递归创建子节点的 TreeNode 实例
            }) || []
        }
      },
    )
  }

  serialize(): ITreeNode {
    return {
      id: this.id,
      componentName: this.componentName,
      sourceName: this.sourceName,
      props: toJS(this.props),
      hidden: this.hidden,
      children: this.children.map(treeNode => {
        return treeNode.serialize()
      }),
    }
  }

  static create(node: ITreeNode, parent?: TreeNode) {
    return new TreeNode(node, parent)
  }

  static findById(id: string) {
    return TreeNodes.get(id)
  }
}
