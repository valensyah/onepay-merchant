import { Flex, Image, Input } from '@chakra-ui/react';
import { useState } from 'react';
import { InputIconContainer } from '../InputIconContainer';
import {
  XFormItem,
  XFormItemPassword,
  XFormItemReconfirmPassword,
  XFormItemText,
} from '../interface';
import { XFormLabel } from '../XFormLabel';

interface XInputReconfirmPasswordProps extends XFormItemReconfirmPassword {}

export function XInputReconfirmPassword(props: XInputReconfirmPasswordProps) {
  const [show, setShow] = useState<boolean>(false);
  return (
    <>
      <XFormLabel
        prefix={props.prefix}
        label={props.label}
        required={props.required}
        error={props.error}
        displayError={props.displayError ? props.displayError : true}
        label_color={props.label_color}
      >
        <InputIconContainer
          leftItem={props.leftItem}
          style={props.containerStyle}
        >
          <Input
            disabled={props.disabled}
            type={show ? 'text' : 'password'}
            value={props.value}
            border={`solid 1.8px ${props.error ? 'red !important' : '#C7C9D9'}`}
            fontSize={'.9em'}
            p={'24px 12px'}
            onChange={(e) => props.onChange && props.onChange(e.target.value)}
            placeholder={props.placeholder}
            onKeyDown={props.onKeyDown}
          />
          <Flex
            position={'absolute'}
            top={'50%'}
            marginTop={'2.5px'}
            right={'20px'}
            cursor={'pointer'}
            zIndex={999}
          >
            {!show && (
              <Image
                w={'18px'}
                h={'18px'}
                mt={'-12px'}
                objectFit={'contain'}
                src={'/icons/icon-password-show.svg'}
                onClick={() => setShow(true)}
              />
            )}
            {show && (
              <Image
                w={'18px'}
                h={'18px'}
                mt={'-12px'}
                objectFit={'contain'}
                src={'/icons/icon-password-hide.svg'}
                onClick={() => setShow(false)}
              />
            )}
          </Flex>
        </InputIconContainer>
      </XFormLabel>
    </>
  );
}
