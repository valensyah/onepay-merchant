import { Box, Flex, FlexProps } from "@chakra-ui/react";
import { CSSProperties } from "react";

interface InputIconContainerProps extends FlexProps {
  children?: any
  leftItem?: any
  rightItem?: any
  style?: CSSProperties
  prefix?: string
  label?: string
}

export function InputIconContainer({children, leftItem, rightItem, style, prefix, label, ...props}: InputIconContainerProps) {
  return (
    <Flex
      align={'center'}
      position={'relative'}
      style={style}
      {...props}>
      <Box
        position={'absolute'}
        zIndex={99}>
        { leftItem }
      </Box>
      { children }
      <Box
        right={0}
        position={'absolute'}
        zIndex={99}>
        { rightItem }
      </Box>
    </Flex>
  );
}
