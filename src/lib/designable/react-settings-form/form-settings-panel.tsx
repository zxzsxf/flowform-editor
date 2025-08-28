import React, { useCallback, useEffect, useState, useMemo, useRef } from 'react'
import cls from 'classnames'
import { useDesigner, useflowformInfo, usePrefix } from '@designable/react'
import { observer } from '@formily/react'
import { transformToTreeNode } from '@designable/formily-transformer'
import { Modal, Button, Checkbox, Input, Space, Tooltip, Select } from 'antd'
import { QuestionCircleOutlined } from '@ant-design/icons'
import { FormActionType } from '@designable/core'
// import { getYapiStructure, searchFromLpm } from '@/api'
// import msg from '@/utils/msg'
import debounce from 'lodash/debounce'
import { Spin } from 'antd'

interface ItemConfig {
  enabled: boolean
  link: string
}

export interface ConfigItemProps {
  title: string
  value?: ItemConfig
  placeholder?: string
  hideButton?: boolean
  onChange?: (val: ItemConfig) => unknown
  onConfirm?: (val: ItemConfig) => unknown
}

const ConfigItem: React.FC<ConfigItemProps> = function (props) {
  const prefix = usePrefix('setting-items')
  const { enabled = false, link = '' } = props.value || {}

  return (
    <div className={prefix}>
      <Checkbox
        checked={enabled}
        onChange={e => {
          const enabled = e.target.checked
          props.onChange &&
            props.onChange({
              link,
              enabled,
            })
        }}>
        {props.title}
      </Checkbox>
      <div className={`${prefix}-input-line`}>
        <Input
          disabled={!enabled}
          placeholder={props.placeholder}
          value={link}
          onChange={e => {
            const link = e.target.value
            props.onChange &&
              props.onChange({
                link,
                enabled,
              })
          }}
          className={`${prefix}-input`}
        />
        {props.hideButton ? null : (
          <Button
            disabled={!enabled}
            className={`${prefix}-button`}
            onClick={() => {
              props.onConfirm &&
                props.onConfirm({
                  enabled,
                  link,
                })
            }}
            type="link">
            更新
          </Button>
        )}
      </div>
    </div>
  )
}

const LpmItem: React.FC = observer(function () {
  const flowformInfo = useflowformInfo()
  const lpmCode = flowformInfo.lpmCode
  const [searchKey, setSearchKey] = useState<string>()
  const [fetching, setFetching] = useState(false)
  const [options, setOptions] = useState([])
  const prefix = usePrefix('setting-items')
  const [value, setValue] = useState<ItemConfig>({
    enabled: false,
    link: '',
  })

  useEffect(() => {
    setValue({
      enabled: !!lpmCode?.length,
      link: lpmCode,
    })
    setSearchKey(lpmCode)
  }, [lpmCode])

  const onChange = (v: ItemConfig) => {
    if (v.enabled) {
      flowformInfo.setLpmCode(v.link)
    } else {
      flowformInfo.setLpmCode('')
    }
    setValue(v)
  }

  const fetchLpmList = useCallback((keyword: string) => {
    setOptions([])
    setFetching(true)
    // searchFromLpm(keyword)
    Promise.resolve(keyword)
      .then(body =>
        body.data.data.map((lpmItem: any) => ({
          label: `${lpmItem.logicName}(${lpmItem.logicCode})`,
          value: lpmItem.logicCode,
        })),
      )
      .then(newOptions => {
        setOptions(newOptions)
        setFetching(false)
      })
  }, [])

  const debounceFetcher = useMemo(() => debounce(fetchLpmList, 300), [fetchLpmList])

  const handleSearch = (keyword: string) => {
    setSearchKey(keyword)
    debounceFetcher(keyword)
  }

  const toLpmCreate = () => {
    const url = {
      qa: 'https://lpm.waimai.test.sankuai.com/pages/index.html#/logic/list',
      production: 'https://lpm.sankuai.com/pages/index.html#/logic/list',
    }
    // [API_ENV]
    window.open(`${url.qa}?efxLogicCode=${searchKey}`, '_blank') // 线上环境要是也跳逻辑编排线上环境，容易直接操作线上逻辑，然后就炸了，所以直接跳转线下环境即可。

    // 监听lpm页面成功创建logic的postMessage,并回填
    const handleLogicCreated = (event: MessageEvent) => {
      if (event.data.type === 'efxCreateSuccess') {
        console.log('收到新窗口消息：', event.data)
        const logicCode = event.data.logicCode
        onChange({
          enabled: true,
          link: logicCode,
        })
        // msg(`逻辑编排创建成功`, 'success', { duration: 0, closable: true, children: `逻辑编码已回填：${logicCode}` })
        window.removeEventListener('message', handleLogicCreated)
      }
    }
    window.addEventListener('message', handleLogicCreated)
  }

  return (
    <>
      <div className={prefix}>
        <Checkbox
          checked={value.enabled}
          onChange={e => {
            const enabled = e.target.checked
            onChange({
              link: value.link,
              enabled,
            })
          }}>
          逻辑编排
        </Checkbox>
        <div className={`${prefix}-input-line`}>
          <Select
            showSearch
            placeholder="请选择逻辑编排"
            searchValue={searchKey}
            filterOption={false}
            onSearch={handleSearch}
            onDropdownVisibleChange={() => handleSearch(searchKey!)}
            notFoundContent={
              fetching ? (
                <Spin size="small" />
              ) : (
                <>
                  没搜到逻辑编码？
                  <Button type="link" onClick={toLpmCreate}>
                    去创建
                  </Button>
                </>
              )
            }
            options={options}
            onChange={newValue => {
              onChange({
                link: newValue!,
                enabled: true,
              })
            }}
            style={{ width: '100%' }}
          />
        </div>
      </div>
      <Button type="link" block disabled={!value.enabled || !lpmCode}>
        <a target="_blank" href={`http://lpm.waimai.test.sankuai.com/pages/index.html#/logic/editor?code=${lpmCode}`}>
          去平台编辑
        </a>
      </Button>
    </>
  )
})

interface YapiItemProps extends ConfigItemProps {
  type: FormActionType
}
const YapiItem: React.FC<YapiItemProps> = observer(function (props) {
  const engine = useDesigner()
  const flowformInfo = useflowformInfo()
  const type: FormActionType = props.type
  const [value, setValue] = useState<ItemConfig>({
    enabled: false,
    link: '',
  })
  const [isModalOpen, setIsModalOpen] = useState(false)

  const service = useCallback(
    async (yapiUrl: string, type: FormActionType, onlyUpdateYapiInfo: boolean) => {
      try {
        // const res = await getYapiStructure({ yapiUrl, type })
        const res = {}
        const { easyFormSchema, form } = res?.data?.data
        flowformInfo.updateFormInfoByType(form, type)
        !onlyUpdateYapiInfo &&
          engine.setCurrentTree(
            transformToTreeNode({
              form: {},
              schema: easyFormSchema as any,
            }),
          )
        // msg.success('更新成功')
        setIsModalOpen(false)
      } catch (e) {
        // msg.fail(e.response?.data?.msg || '更新失败，请检查接口')
      }
    },
    [engine, flowformInfo],
  )

  const getYapiData = async (yapiUrl: string, type: FormActionType) => {
    if (engine.getCurrentTree().children.length) {
      setIsModalOpen(true)
    } else {
      service(yapiUrl, type, false)
    }
  }

  const onGetYapiClick = async (payload: ItemConfig, type: FormActionType) => {
    if (!payload.enabled) return
    getYapiData(payload.link, type)
  }

  const onChange = (value: ItemConfig, type: FormActionType) => {
    setValue(value)
    if (!value.enabled) {
      flowformInfo.clearInfoByType(type)
      setValue({
        enabled: false,
        link: '',
      })
    }
  }

  useEffect(() => {
    const info = flowformInfo.form.yapiInfo?.[type]
    if (info) {
      setValue({
        enabled: true,
        link: info.url,
      })
    }
  }, [flowformInfo.form.yapiInfo, type])

  return (
    <>
      <ConfigItem
        {...props}
        value={value}
        onChange={(v: ItemConfig) => onChange(v, type)}
        onConfirm={payload => onGetYapiClick(payload, type)}
      />
      <Modal
        title="提示"
        visible={isModalOpen}
        footer={
          <>
            <Button onClick={() => setIsModalOpen(false)}>取消</Button>
            <Button type="primary" onClick={() => service(value.link, type, true)}>
              只更新接口链接
            </Button>
            <Button type="primary" danger onClick={() => service(value.link, type, false)}>
              覆盖
            </Button>
          </>
        }
        onCancel={() => setIsModalOpen(false)}>
        本地已有表单结构，是否覆盖?
      </Modal>
    </>
  )
})

export const FormSettingPanel: React.FC = observer(() => {
  const prefix = usePrefix('form-settings-panel')
  return (
    <div className={cls(prefix)} style={{ justifyContent: 'space-between' }}>
      <div>
        <div className={`${prefix}-section-title`}>
          <Space>
            接口配置
            <Tooltip title="填写对应接口后，点击更新按钮">
              <QuestionCircleOutlined />
            </Tooltip>
          </Space>
        </div>
        <YapiItem title="表单创建" placeholder="请填写提交接口 YAPI 链接" type="create" />
        <YapiItem title="表单更新" placeholder="请填写提交接口 YAPI 链接" type="update" />
        <YapiItem title="表单保存" placeholder="请填写保存接口 YAPI 链接" type="save" />
        <YapiItem title="获取表单详情" placeholder="请填写详情接口 YAPI 链接" type="detail" />
        <div className={`${prefix}-seperator`} />
        <div className={`${prefix}-section-title`}>其他配置</div>
        <LpmItem />
      </div>
    </div>
  )
})
