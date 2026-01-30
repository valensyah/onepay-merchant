import { Input, Textarea } from "@chakra-ui/react";
import { XFormItem, XFormItemTextarea } from "../interface";
import { XFormLabel } from "../XFormLabel";

interface XInputTextareaProps extends XFormItemTextarea {}

export function XInputTextarea(props: XInputTextareaProps) {
  return (
    <XFormLabel 
      prefix={props.prefix}
      label={props.label}
      required={props.required}
      error={props.error}
      label_color={props.label_color}>
      <Textarea 
        disabled={props.disabled}
        value={props.value}
        border={`solid 1.8px ${props.error ? 'red !important' : '#C7C9D9'}`}
        fontSize={'.9em'}
        p={'12px 16px'}
        onKeyDown={props.onKeyDown}
        onChange={e => props.onChange && props.onChange(e.target.value)}
        placeholder={props.placeholder} />
    </XFormLabel>
  );
}
