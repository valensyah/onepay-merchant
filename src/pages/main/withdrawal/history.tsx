import { TemplateAuth } from '@/template-auth'
import { Flex, Text } from '@chakra-ui/react'
import { generateGetServerSideProps, WithMerchantPageProps } from 'cookies.util'
import React from 'react'
export const getServerSideProps = generateGetServerSideProps('Withdrawal');

export default function HistoryInquery(props: WithMerchantPageProps) {
  return (
    <TemplateAuth merchant={props.merchant} merchantUser={props.merchantUser}>
    <Flex direction={'column'} gap={'12px'}>
      <Text fontSize={'1.9em'} fontWeight={900}>
        Withdraw History
      </Text>
      <Flex
        borderRadius={'12px'}
        bg={'#FFF'}
        p={'20px 40px'}
        direction={'column'}
        gap={'18px'}
        w={'100%'}
      >
      </Flex>
    </Flex>
  </TemplateAuth>
  )
}
