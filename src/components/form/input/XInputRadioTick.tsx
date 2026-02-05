import { Flex, Image, Text } from "@chakra-ui/react";
import { OptionData, XFormItem, XFormItemDropdown, XFormItemRadioTick } from "../interface";
import { XFormLabel } from "../XFormLabel";

interface XInputRadioTickProps extends XFormItemRadioTick {}

export function XInputRadioTick(props: XInputRadioTickProps) {
  const list_option = props.options ?? [];
  return (
    <XFormLabel 
      prefix={props.prefix}
      label={props.label}
      required={props.required}
      style={{
        marginTop: props.continue ? '-12px' : ''
      }}
      error={props.error}
      label_color={props.label_color}>
      <Flex gap={'12px'}>
        {
          list_option.map((option: OptionData, i: number) => (
            <RadioTickItem 
              key={i}
              active={props.value == option.value}
              label={option.label}
              iconLabel={(option.adds ?? {})['icon']}
              onTick={() => props.onChange && props.onChange(option.value)}
              disabled={props.disabled} 
              theme={props.label_color}
            />
          ))
        }
      </Flex>
    </XFormLabel>
  );
}

interface RadioTickItemProps {
  active?: boolean
  onTick?(): void
  iconLabel?: string
  label?: string
  disabled?: boolean
  theme?: string
}

function RadioTickItem(props: RadioTickItemProps) {
  return (
    <Flex 
      border={'solid 1px'}
      flex={1}
      borderRadius={'12px'}
      p={'13px 18px'}
      borderColor={props.active ? props.theme ? props.theme : '#E70000' : '#D9DBE9'}
      bg={props.active ? props.theme ? '#F6FFFB' : '#FEF2F2' : 'transparent'}
      align={'center'}
      gap={'12px'}
      cursor={'pointer'}
      onClick={!props.disabled ? props.onTick : (() => undefined)}
      pointerEvents={props.disabled ? 'none' : 'auto'}>
      { props.iconLabel && <Image src={props.iconLabel} /> }
      <Text 
        fontSize={'15px'}
        fontWeight={props.iconLabel ? 700 : 500}
        textAlign={props.iconLabel ? 'left' : 'center'}
        color={props.active ? props.theme ?? '#E70000' : 'black'}
        w={props.iconLabel ? '' : '100%'}>
        { props.label }
      </Text>
    </Flex>
  );
}
