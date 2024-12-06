import { Flex } from '@chakra-ui/react';
import { NavbarAuth } from './components/navbar/NavbarAuth';
import { Sidebar } from './components/sidebar/Sidebar';
import { Merchant } from 'data-design/src/entity/Merchant.entity';
import { MerchantUser } from 'data-design/src/entity/MerchantUser.entity';

interface TemplateAuthProps {
  children?: any
  merchant: Merchant
  merchantUser: MerchantUser
}

export function TemplateAuth(props: TemplateAuthProps) {
  return (
    <Flex 
      direction={'column'}
      h={'100vh'}
      bg={'#e9f1f7'}>
      <NavbarAuth merchant={props.merchant} merchantUser={props.merchantUser}/>
      <Flex 
        flex={1}
        overflow={'auto'}
        w={'100%'}>
        <Sidebar merchant={props.merchant} merchantUser={props.merchantUser}/>
        <Flex 
          direction={'column'}
          flex={1}
          h={'100%'}
          maxH={'100%'}
          minH={'100%'}
          p={'1.8em 2.2em'}
          overflowY={'auto'}>
          { props.children }
        </Flex>
      </Flex>
    </Flex>
  );
}
