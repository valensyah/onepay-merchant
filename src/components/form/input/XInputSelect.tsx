import { Select, SingleValue } from "chakra-react-select";
import { OptionData, XFormItem, XFormItemDropdown } from "../interface";
import { XFormLabel } from "../XFormLabel";

interface XInputSelectProps extends XFormItemDropdown {}

export function XInputSelect(props: XInputSelectProps) {
  const list_option = props.options ?? [];
  return (
    <XFormLabel 
      prefix={props.prefix}
      label={props.label}
      required={props.required}
      error={props.error}>
      <Select<OptionData>
        useBasicStyles
        focusBorderColor="red"
        selectedOptionColorScheme="red"
        value={!props.value ? null : list_option.find((o: OptionData) => o.value == props.value)}
        onChange={(option: SingleValue<OptionData>) => props.onChange && props.onChange(option?.value)}
        placeholder={props.placeholder}
        chakraStyles={{
          control(x) {
            return {
              ...x,
              paddingY: '8px',
              border: `solid 1.8px ${props.error ? 'red !important' : '#C7C9D9'}`
            }
          }
        }}
        isDisabled={props.disabled}
        options={list_option}
      />
    </XFormLabel>
  );
}
