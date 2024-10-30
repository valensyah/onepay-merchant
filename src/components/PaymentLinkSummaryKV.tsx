import { Flex, Text } from "@chakra-ui/react";

interface PaymentLinkSummaryKVProps {
  label: string
  children?: any
}

export function PaymentLinkSummaryKV(props: PaymentLinkSummaryKVProps) {
  return (
    <Flex
      justify={'space-between'}
      align={'center'}
      fontSize={'.9em'}
      color={'#262338'}>
      <Text>
        { props.label }
      </Text>
      { props.children }
    </Flex>
  );
}
