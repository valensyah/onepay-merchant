import { ChakraStylesConfig, GroupBase, Select, SingleValue } from "chakra-react-select";
import { OptionData, XFormItem, XFormItemDropdown } from "../interface";
import { XFormLabel } from "../XFormLabel";

interface XInputSelectProps extends XFormItemDropdown {
  chakraStyles?: ChakraStylesConfig<OptionData, false, GroupBase<OptionData>> | undefined;
  label_color?: string;
}

export function XInputSelect(props: XInputSelectProps) {
  const list_option = props.options ?? [];
  return (
    <XFormLabel 
      prefix={props.prefix}
      label={props.label}
      required={props.required}
      error={props.error}
      label_color={props.label_color}>
      <Select<OptionData>
        useBasicStyles  
        focusBorderColor="#2394E5"
        selectedOptionColorScheme="blue"
        value={!props.value ? null : list_option.find((o: OptionData) => o.value == props.value)}
        onChange={(option: SingleValue<OptionData>) => props.onChange && props.onChange(option?.value)}
        placeholder={props.placeholder}
        chakraStyles={props.chakraStyles ?? {
          control(x) {
            return {
              ...x,
              border: `solid 1.8px`,
              borderColor: props.error ? 'red' : '#C7C9D9',
            }
          }
        }}
        isDisabled={props.disabled}
        options={list_option}
      />
    </XFormLabel>
  );
}
