import { TemplateAuth } from '@/template-auth';
import { Flex, Text } from '@chakra-ui/react';
import { generateGetServerSideProps, WithMerchantPageProps } from '../../../../cookies.util';
export const getServerSideProps = generateGetServerSideProps('Simulate Direct Debit');

export default function(props: WithMerchantPageProps) {
  return (
    <TemplateAuth
      merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex 
        direction={'column'}
        gap={'12px'}>
        <Text 
          fontSize={'1.9em'}
          fontWeight={900}>
          Simulation Direct Debit
        </Text>
      </Flex>
    </TemplateAuth>
  );
}
