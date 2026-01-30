import { CSSProperties } from "react"

export interface OptionData {
  label: string
  value: any
  adds?: {[key: string]: any}
}

export interface XFormBase {
  label?: string
  hint?: string
  prefix?: string
  key: string
  disabled?: boolean
  loading?: boolean
  hide?: boolean
  placeholder?: string
  onChange?(value: any): void
  onKeyDown?(e: any): void
  continue?: boolean
  style?: CSSProperties
  required?: boolean
  error?: string
  displayError?: boolean
  leftItem?: any
  rightItem?: any
  containerStyle?: CSSProperties
  maxLength?: number
  label_color?: string
}

export interface XFormItemText extends XFormBase {
  type?: 'text'
  value?: string
  onChange?(value: string): void
  label_color?: string
}

export interface XFormItemFile extends XFormBase {
  type?: 'file'
  accept?: string
  value?: string
  onChange?(value: any): void
  onClick?(value: any): void
  label_color?: string
}

export interface XFormItemCustomFile extends XFormBase {
  type?: 'custom-file'
  accept?: string
  value?: string
  image?: string
  defaultImage?: string
  onChange?(value: any): void
  onClick?(value: any): void
  label_color?: string
}

export interface XFormItemTextarea extends XFormBase {
  type: 'textarea'
  value?: string
  label_color?: string
}

export interface XFormItemPassword extends XFormBase {
  type: 'password'
  value?: string
  label_color?: string
}

export interface XFormItemReconfirmPassword extends XFormBase {
  type: 'reconfirm-password'
  value?: string
  label_color?: string
}

export interface XFormItemNumber extends XFormBase {
  type: 'number'
  currency?: boolean
  value?: number
  formatter?: Intl.NumberFormat
  label_color?: string
}

export interface XFormItemDate extends XFormBase {
  type: 'date'
  value?: Date
  label_color?: string
}

export interface XFormItemTime extends XFormBase {
  type: 'time'
  value?: Date
  label_color?: string
}

export interface XFormItemDropdown extends XFormBase {
  value?: string | number
  type: 'dropdown'
  options?: OptionData[]
  label_color?: string
}

export interface XFormItemRadioTick extends XFormBase {
  value?: string | number
  type: 'radio-tick'
  options?: OptionData[]
  label_color?: string
}

export interface XFormItemSwitch extends XFormBase {
  value?: boolean
  type: 'switch'
  label_color?: string
}

export interface XFormItemMultipleCheck extends XFormBase {
  options?: OptionData[]
  values?: (string | number)[]
  onChange?(values: (string | number)[]): void
  type: 'multiple-check'
  label_color?: string
}

export interface XFormItemMultiValue extends XFormBase {
  values?: any[]
  type: 'multivalue'
  labelAddButton?: string
  onAddButtonClick?(): void
  renderHeader?(): JSX.Element
  renderRow(value: any, i?: number): JSX.Element
  label_color?: string
}

export interface XFormItemConstant extends XFormBase {
  type: 'constant'
  value?: string
  label_color?: string
}

export interface XFormItemRangeDate extends XFormBase {
  type: 'range-date'
  dates: Date[]
  onDateChange?(date: Date[]): void
  label_color?: string
}

export interface XFormTextNumberOnly extends XFormBase {
  type: 'text-number-only'
  value?: string
  onChange?(value: string): void
  label_color?: string
}

export type XFormItem = XFormItemText
 | XFormItemTextarea
 | XFormItemPassword
 | XFormItemReconfirmPassword
 | XFormItemNumber
 | XFormItemDropdown
 | XFormItemSwitch
 | XFormItemMultipleCheck
 | XFormItemMultiValue
 | XFormItemDate
 | XFormItemRadioTick
 | XFormItemFile
 | XFormItemCustomFile
 | XFormItemTime
 | XFormItemRangeDate
 | XFormItemConstant
 | XFormTextNumberOnly;