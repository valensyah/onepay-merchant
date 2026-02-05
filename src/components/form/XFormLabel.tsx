import { Box, Flex, Text, Image } from '@chakra-ui/react';
import { CSSProperties } from 'react';

interface XFormLabelProps {
  label?: string;
  hint?: string;
  image?: string;
  defaultImage?: string;
  prefix?: string;
  style?: CSSProperties;
  required?: boolean;
  children: any;
  error?: string;
  displayError?: boolean;
  label_color?: string;
}

export function XFormLabel(props: XFormLabelProps) {
  return (
    <>
      {(props.defaultImage && (
        <Flex direction={'row'}>
          {(props.image && (
            <Image
              borderRadius="full"
              backgroundColor={'#E3FEFF'}
              boxSize="90px"
              objectFit={'contain'}
              marginRight={'10px'}
              src={props.image}
            />
          )) || (
            <Image
              id='8787'
              borderRadius="full"
              backgroundColor={'#E3FEFF'}
              boxSize="90px"
              objectFit={'contain'}
              marginRight={'10px'}
              style={{padding: '15px'}}
              src={props.defaultImage}
            />
          )}
          <Flex direction={'column'} style={props.style} gap={'4px'}>
            {props.label && (
              <Text fontWeight={500} color={'#A0A3BD'} fontSize={'.9em'}>
                {props.label}
                {props.required && (
                  <span style={{ color: props.label_color ? props.label_color : 'red', marginLeft: '4px' }}>*</span>
                )}
              </Text>
            )}
            {props.hint && (
              <Text fontWeight={500} color={'#A0A3BD'} fontSize={'.9em'}>
                {props.hint}
              </Text>
            )}
            <Flex align={'center'} gap={'12px'}>
              {props.prefix && <Text fontWeight={600}>{props.prefix}</Text>}
              <Flex flex={1} position={'relative'} direction={'column'}>
                {props.children}
              </Flex>
            </Flex>
            {props.required && props.error && props.displayError && (
              <Text fontSize={'.8em'} color={'red'}>
                {props.error}
              </Text>
            )}
          </Flex>
        </Flex>
      )) || (
        <Flex direction={'column'} style={props.style} gap={'4px'}>
          {props.label && (
            <Text fontWeight={500} color={'#A0A3BD'} fontSize={'.9em'}>
              {props.label}
              {props.required && (
                <span style={{ color: props.label_color ?? 'red', marginLeft: '4px' }}>*</span>
              )}
            </Text>
          )}
          {props.hint && (
            <Text fontWeight={500} color={'#A0A3BD'} fontSize={'.9em'}>
              {props.hint}
            </Text>
          )}
          <Flex align={'center'} gap={'12px'}>
            {props.prefix && <Text fontWeight={600}>{props.prefix}</Text>}
            <Flex flex={1} position={'relative'} direction={'column'}>
              {props.children}
            </Flex>
          </Flex>
          {props.required && props.error && props.displayError && (
            <Text fontSize={'.8em'} color={'red'}>
              {props.error}
            </Text>
          )}
        </Flex>
      )}
    </>
  );
}
