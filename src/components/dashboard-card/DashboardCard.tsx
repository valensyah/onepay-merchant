import { Box, Button, Flex, Image, Link, Text } from "@chakra-ui/react";
import { AButton } from "../button/AButton";

interface DashboardCardProps {
  title?: string
  description?: string
  buttonLabel?: string
  bglogo?: string
  logo?: string
  href?: string
}

export function DashboardCard(props: DashboardCardProps) {
  return (
    <Flex
      bg={'#FCFCFC'}
      direction={'column'}
      p={'24px'}
      gap={'20px'}
      borderRadius={16}
      flex={1}>
      <Flex>
        <Box 
          bg={props.bglogo}
          borderRadius={16}
          p={'12px'}>
          <Image 
            w={'20px'}
            h={'20px'}
            src={props.logo} />
        </Box>
      </Flex>
      <Flex
        direction={'column'}
        gap={'5px'}>
        <Text 
          fontSize={'1em'}
          fontWeight={700}>
          { props.title }
        </Text>
        <Text
          fontSize={'.9em'}>
          { props.description }
        </Text>
      </Flex>
      <Flex>
        <Link href={props.href}>
          <AButton
            pt={'6px !important'}
            pb={'6px !important'}
            h={'30px !important'}
            color = {'white'}
            _hover={{
                bg: '#0F4F7F',
            }}
            borderRadius={'8px'}
            fontWeight={500}>
            {props.buttonLabel}
          </AButton>
        </Link>
      </Flex>
    </Flex>
  );
}
