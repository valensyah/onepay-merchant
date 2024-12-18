import { Box, Button, ButtonProps, Flex, Image } from "@chakra-ui/react";

interface AButtonProps extends ButtonProps {
  clearBackground?: boolean
  leftItem?: any
}

export function AButton(props: AButtonProps) {
  let bg = 'transparent';
  switch (props.variant) {
    case 'outline':
      bg = 'transparent';
      break;
    case 'confirm':
      bg = '#0063F7';
      break;
    case 'white':
      bg = '#FCFCFC';
      break;
    default:
      bg = '#2394E5';
      break;
  }
  if (props.clearBackground) {
    bg = '#FFE01B';
  }

  return (
    <Button
      color={'white'}
      leftIcon={props.leftItem}
      borderRadius={'8px'}
      fontWeight={600}
      bgColor={bg}
      p={'18px'}
      pl={'20px'}
      pr={'22px'}
      {...props} />
  );
}
