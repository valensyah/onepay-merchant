import { Box, Flex } from "@chakra-ui/react";

interface WhiteBoxProps {
  children?: any
  w?: number | string
}

export function WhiteBox(props: WhiteBoxProps) {
  return (
    <Flex 
      w={{lg: '500px', base: '350px', sm: '500px'}}
      bg={'#FFF'}
      boxShadow={'2xl'}
      p={'40px 56px'}
      direction={'column'}
      borderRadius={'24px'}>
      { props.children }
    </Flex>
  );
}
