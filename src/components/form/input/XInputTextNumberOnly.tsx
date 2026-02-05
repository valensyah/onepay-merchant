import { Input } from "@chakra-ui/react";
import { InputIconContainer } from "../InputIconContainer";
import { XFormTextNumberOnly } from "../interface";
import { XFormLabel } from "../XFormLabel";

interface XInputTextProps extends XFormTextNumberOnly {}

export function XInputTextNumberOnly(props: XInputTextProps) {
  return (
    <>
    <XFormLabel 
      prefix={props.prefix}
      label={props.label}
      required={props.required}
      error={props.error}
      displayError={props.displayError ? props.displayError : true}
      label_color={props.label_color}>
      <InputIconContainer
        leftItem={props.leftItem}
        style={props.containerStyle}>
        <Input
          disabled={props.disabled}
          inputMode={'numeric'}
          pattern="[0-9]*"
          border={`solid 1.8px ${props.error ? 'red !important' : '#C7C9D9'}`}
          type={'number'}
          value={props.value}
          fontSize={'.9em'}
          p={'24px 12px'}
          onKeyDown={props.onKeyDown}
          onChange={e => props.onChange && props.onChange(e.target.value)}
          placeholder={props.placeholder}
          maxLength={props.maxLength}
          style={props.style} />
      </InputIconContainer>
    </XFormLabel>
    </>
  );
}
