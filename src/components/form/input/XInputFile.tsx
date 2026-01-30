import { Flex, Input, Image, Spinner, Text } from '@chakra-ui/react';
import { XFormItem, XFormItemFile, XFormItemText } from '../interface';
import { XFormLabel } from '../XFormLabel';
import { AButton } from '@/components/button/AButton';
import { InputIconContainer } from '../InputIconContainer';
import { useEffect, useRef, useState } from 'react';
import { uuid } from 'uuidv4';

interface XInputFileProps extends XFormItemFile {}

export function XInputFile(props: XInputFileProps) {
  // let current_date = new Date();
  // const id = current_date.getTime().toString();

  const [id, setId] = useState<string>('');
  const [fileValue, setFileValue] = useState<string>('');

  useEffect(() => {
    setId(uuid());
  }, []);

  return (
    <XFormLabel
      prefix={props.prefix}
      label={props.label}
      hint={props.hint}
      required={props.required}
      error={props.error}
      label_color={props.label_color}
    >
      <InputIconContainer
        borderColor={'#D9DBE9'}
        borderWidth={'2px'}
        borderRadius={'10px'}
        paddingX={'10px'}
        paddingY={'10px'}
        border={`solid 1.8px ${props.error ? 'red !important' : '#C7C9D9'}`}
        rightItem={
            
          <Image
          w={'18px'}
          h={'18px'}
          objectFit={'contain'}
          src={'/icons/icon-vector.svg'}
          marginTop={'3px'}
          marginRight={'5px'}
          onClick={e => {
            if (!props.onChange) {
              return;
            }
            setFileValue('')
            props.onChange(null); 
          }}
          hidden={props.value ? false : true}
        />
        }
        style={props.containerStyle}
      >
        <Flex>
          <AButton
            variant={'outline'}
            borderColor={'#FFE01B'}
            color={'#FFE01B'}
            p={'12px 48px !important'}
            hidden={props.value ? true : false}
            onClick={(e) => {
              document.getElementById(id)?.click();
            }}
          >
            Choose File
          </AButton>
          <Flex marginLeft={'10px'} marginTop={'5px'}>
            <Image
              w={'18px'}
              h={'18px'}
              objectFit={'contain'}
              src={'/icons/icon-check.svg'}
              marginTop={'3px'}
              marginRight={'5px'}
              hidden={props.value ? false : true}
            />
            {props.value
              ? props.label + '.' + props.value.split('.').pop()!
              : 'no file selected'}
          </Flex>
        </Flex>
      </InputIconContainer>

        <Input
        id={id}
        value={fileValue}
        disabled={props.disabled}
        type={'file'}
        fontSize={'.9em'}
        p={'12px 12px'}
        h={'54px'}
        accept={props.accept}
        onChange={(e) => {
          if (!props.onChange) {
            return;
          }
          const files = e.target.files;
          if (!files) {
            return;
          }
          props.onChange(files[0]);
          setFileValue(e.target.value);
        }}
        placeholder={props.placeholder}
        hidden
      />
      
      {props.loading && (
        <Spinner right={'15px'} mt={'15px'} position={'absolute'} />
      )}
    </XFormLabel>
  );
}
