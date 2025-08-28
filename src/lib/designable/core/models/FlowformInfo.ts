import { observable, define, action } from '@formily/reactive'
import { getQuery } from '@/utils/query-params'

export type FormActionType = 'create' | 'save' | 'update' | 'detail'

export type FormModal = { [K in FormActionType]?: object }

export interface YapiInfoItem {
  axiosConfig: object
  url: string
}

export type YapiInfo = { [K in FormActionType]?: YapiInfoItem }

export interface FormInfo {
  formCode: string
  form: {
    yapiInfo: YapiInfo
    formModal: FormModal
  }
  lpmCode: string
  lpmJson?: string // 只在Preview模式下会使用
}

const setForm = (form: FormInfo['form'], payload: FormInfo['form'] | null) => {
  form.yapiInfo = payload?.yapiInfo || {}
  form.formModal = payload?.formModal || {}
}

export class flowformInfo {
  formCode: string
  form: {
    yapiInfo: YapiInfo
    formModal: FormModal
  }
  lpmCode: string
  lpmJson?: string // 只在Preview模式下会使用

  constructor() {
    this.formCode = getQuery('formCode') || ''
    this.form = {
      yapiInfo: {},
      formModal: {},
    }
    this.lpmCode = ''
    this.lpmJson = undefined

    this.makeObservable()
  }

  makeObservable() {
    define(this, {
      formCode: observable.ref,
      form: observable,
      lpmCode: observable.ref,
      lpmJson: observable.ref,
      setFormInfo: action,
      clearInfoByType: action,
      updateFormInfoByType: action,
      setLpmCode: action,
    })
  }

  setFormInfo(payload: FormInfo) {
    this.formCode = payload.formCode
    this.lpmCode = payload.lpmCode
    this.lpmJson = payload.lpmJson
    setForm(this.form, payload.form)
  }

  clearInfoByType(type: FormActionType) {
    const form = this.form
    if (form.formModal[type]) {
      delete form.formModal[type]
    }
    if (form.yapiInfo[type]) {
      delete form.yapiInfo[type]
    }
  }

  updateFormInfoByType(formInfo: any, type: FormActionType) {
    const form = this.form
    form.formModal = {
      ...form.formModal,
      [type]: formInfo.formModal[type],
    }
    form.yapiInfo = {
      ...form.yapiInfo,
      [type]: formInfo.yapiInfo[type],
    }
  }

  setLpmCode(lpmCode: string) {
    this.lpmCode = lpmCode
  }
}
