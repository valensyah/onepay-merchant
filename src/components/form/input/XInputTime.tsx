import { Input } from "@chakra-ui/react";
import moment from "moment";
import { XFormItemTime } from "../interface";
import { XFormLabel } from "../XFormLabel";

interface XInputTimeProps extends XFormItemTime {}

export function XInputTime(props: XInputTimeProps) {
  return (
    <XFormLabel 
      prefix={props.prefix}
      label={props.label}
      required={props.required}
      label_color={props.label_color}>
      <Input 
        type={'time'}
        step="1"
        disabled={props.disabled}
        onKeyDown={props.onKeyDown}
        border={'solid 1.8px #C7C9D9'}
        p={'24px 12px'}
        fontSize={'.9em'}
        value={moment(props.value).format('HH:mm:ss')}
        onChange={e => props.onChange && props.onChange(moment(e.target.value, 'HH:mm:ss').toDate())}
        placeholder={props.placeholder} />
    </XFormLabel>
  );
}
