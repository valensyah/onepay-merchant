import { Box, Flex, Text } from "@chakra-ui/react";

export interface ItemTabGeneral {
  label: string
  key: any
}

interface TabGeneralProps {
  tabs: ItemTabGeneral[]
  active?: any
  onChange?(active: any): void
}

export function TabGeneral(props: TabGeneralProps) {
  return (
    <Flex
      flex={1}
      w={'100%'}>
      {
        props.tabs.map((item: ItemTabGeneral, i: number) => {
          const is_active = item.key === props.active;
          return (
            <Flex 
              direction={'column'}
              cursor={'pointer'}
              onClick={() => props.onChange && props.onChange(item.key)}
              key={i}>
              <Text
                p={'16px 32px'}
                fontSize={'.9em'}
                color={is_active ? '#E70000' : '#14142B'}>
                { item.label }
              </Text>
              <Box
                w={'100%'}
                h={'2px'}
                bg={is_active ? '#E70000' : 'transparent'} />
            </Flex>
          );
        })
      }
    </Flex>
  );
}
