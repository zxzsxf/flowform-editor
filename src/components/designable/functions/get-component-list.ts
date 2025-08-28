import * as components from '../../materials/index'
import { getGlobalInfo } from '@/utils/get-global-info'

const {
  Input,

  // ArrayCards,
  // Checkbox,
  // CheckboxGroup,
  // CustomCheckbox,
  // CustomCheckboxGroup,
  // InputNumber,
  // Selector,
  // RemoteSelector,
  // RadioGroup,
  // CustomRadioGroup,
  // Upload,
  // Row,
  // Col,
  // FormGrid,
  // FormLayout,
  // ObjectContainer,
  // ModalContainer,
  // SliderContainer,
  // PanelContainer,
  // ReuseContainer,
  // HyperText,
  // ReactSlot,
  // CityGroupPicker,
  // CityPicker,
  // DatePicker,
  // Switch,
  // CustomSwitch,
  // FormActionsContainer,
  // EntSearch,
  // FormStep,
} = components

const componentList = [
  {
    title: '基础',
    sources: [
      Input,
      // InputNumber,
      // Selector,
      // RemoteSelector,
      // RadioGroup,
      // CustomRadioGroup,
      // Checkbox,
      // CustomCheckbox,
      // CheckboxGroup,
      // CustomCheckboxGroup,
      // Switch,
      // CustomSwitch,
      // DatePicker,
      // Upload,
      // FormStep,
    ],
  },
  // {
  //   title: '容器',
  //   sources: [ArrayCards, ObjectContainer, ModalContainer, SliderContainer, PanelContainer, ReuseContainer],
  // },
  // {
  //   title: '布局',
  //   sources: [FormGrid, FormLayout, Row, Col],
  // },
  // {
  //   title: '非表单',
  //   sources: [HyperText, ReactSlot, FormActionsContainer],
  // },
  // {
  //   title: '业务',
  //   sources: [CityGroupPicker, CityPicker, EntSearch],
  // },
]

export const getComponentList = () => {
  return componentList
}
