import { Template } from '@/template';
import { Center, Image, Text, Heading, VStack, HStack, SimpleGrid, Box, Container } from '@chakra-ui/react';
import { PartnerDebitCredit } from '@/components/network-partner/PartnerDebitCredit'
import { PartnerBankVA } from '@/components/network-partner/PartnerBankVA'
import { PartnerDirectDebit } from '@/components/network-partner/PartnerDirectDebit'
import { PartnerInstantCredit } from '@/components/network-partner/PartnerInstantCredit'
import { PartnerEWallet } from '@/components/network-partner/PartnerEWallet'
import { HomeFooter } from '@/components/footer/home-footer';
import { parseCookie } from '@/util';

const cookies_name = 'kue-ayolinx';

export async function getServerSideProps(context: any) {
  console.log(context.req.headers);
  if (context.req.headers.cookie) {
    const objCookie = parseCookie(context.req.headers.cookie);
    if (objCookie[cookies_name]) {
      return { props: { token: objCookie[cookies_name] } }
    } else {
      return { props: { token: '' } }
    }
  } else {
    return { props: { token: '' } }
  }
}

export interface WithTokenPageProps {
  token: string
}

export default function Home(props: WithTokenPageProps) {
  return (
    <Template token={props.token}>
      <Image
        src='/banner_our_services.png' />
      <Center
        my={'10%'}
        backgroundColor={'#FFFFFF'}>
        <SimpleGrid columns={2} spacing={5}>
          <VStack
            align={'left'}
            mt={'25%'}
            pl={'5%'}
            pr={'10%'}>
            <Heading
              fontFamily={'Manrope'}
              fontWeight={800}
              fontSize={'40px'}
              color={'#272727'}>
              Single Integrations
            </Heading>
            <Text
              fontFamily={'Manrope'}
              fontWeight={400}
              fontSize={'24px'}
              color={'#6E7191'}>
              Single API to connect to multiple Payment Channel
            </Text>
          </VStack>
          <Image
            src='/img_single_integration.png' />
        </SimpleGrid>
      </Center>
      <Center
        py={'10%'}
        px={'10%'}
        backgroundColor={'#F7F7FC'}>
        <SimpleGrid columns={2} spacing={5}>
          <Image
            mr={'5%'}
            src='/img_payment_link.png' />
          <VStack
            ml={'5%'}
            py={'1.5em'}
            px={'1em'}
            align={'left'}>
            <Heading
              as="h1"
              fontFamily={'Manrope'}
              fontWeight={800}
              fontSize={'40px'}
              color={'#4E4B66'}>
              Payment Link
            </Heading>
            <Text
              py={'2em'}
              fontFamily={'Manrope'}
              fontWeight={400}
              fontSize={'24px'}
              color={'#6E7191'}>
              Payment Link is a Payment Link service that enable merchant create and send single invoice or bulk invoice.
            </Text>
            <Image src='/line_11.svg' />
            <Heading
              as="h4"
              py={'1em'}
              fontFamily={'Manrope'}
              fontWeight={800}
              fontSize={'20px'}
              color={'#4E4B66'}>
              Receive payment with simple steps
            </Heading>
            <SimpleGrid columns={3} spacing={3}>
              <Image src='/payment_link1.png' />
              <Image src='/payment_link2.png' />
              <Image src='/payment_link3.png' />
            </SimpleGrid>
          </VStack>
        </SimpleGrid>
      </Center>
      <Center
        py={'10%'}
        px={'5%'}>
        <SimpleGrid columns={2} spacing={3}>
          <VStack
            ml={'5%'}
            px={'5%'}
            align={'left'}>
            <Heading
              as="h1"
              fontFamily={'Manrope'}
              fontWeight={800}
              fontSize={'40px'}
              color={'#272727'}>
              Custom Payment
            </Heading>
            <Text
              pt={'1.5em'}
              pb={'1em'}
              fontFamily={'Manrope'}
              fontWeight={400}
              fontSize={'24px'}
              color={'#6E7191'}>
              Self custom payment page for easy service integration into our merchant to access all our payment channel with easily.
            </Text>
            {/* <PartnerDebitCredit />
            <PartnerBankVA />
            <PartnerDirectDebit />
            <PartnerInstantCredit />
            <PartnerEWallet /> */}
          </VStack>
          <Image src='/img_custom_payment.png' />
        </SimpleGrid>
      </Center>
      <Center
        py={'10%'}
        px={'5%'}
        backgroundColor={'#F7F7FC'}>
        <SimpleGrid columns={2} spacing={3}>
          <Image
            pl={{ base: '0', lg: '20%' }}
            src='/img_payment_card.png' />
          <VStack
            pt={'35%'}
            pl={'10%'}
            align={'left'}>
            <Heading
              as="h1"
              fontFamily={'Manrope'}
              fontWeight={800}
              fontSize={'40px'}
              color={'#4E4B66'}>
              Payment Card
            </Heading>
            <Text
              pt={'1em'}
              fontFamily={'Manrope'}
              fontWeight={400}
              fontSize={'24px'}
              color={'#6E7191'}>
              Manage Card Transaction
            </Text>
          </VStack>
        </SimpleGrid>
      </Center>
      <Center
        py={'15%'}
        px={'8%'}>
        <SimpleGrid columns={2} spacing={3}>
          <VStack
            py={'25%'}
            px={'5%'}
            align={'left'}>
            <Heading
              as="h1"
              fontFamily={'Manrope'}
              fontWeight={800}
              fontSize={'40px'}
              color={'#4E4B66'}>
              Fraud Detection System
            </Heading>
            <Text
              pt={'1em'}
              fontFamily={'Manrope'}
              fontWeight={400}
              fontSize={'24px'}
              color={'#6E7191'}>
              Merchant can set and utilize Fraud Detection System to avoid and prevent credit card and debit card frauds on every transactions.
            </Text>
          </VStack>
          <Image
            px={'5%'}
            src='/img_fds.png' />
        </SimpleGrid>
      </Center>
      <Center
        py={'15%'}
        px={'8%'}
        backgroundColor={'#F7F7FC'}>
        <SimpleGrid columns={2} spacing={3}>
          <Image
            px={'5%'}
            src='/img_ayolinx_service.png' />
          <VStack
            pt={'25%'}
            ml={{ base: '1em', lg: '0' }}
            align={'left'}>
            <Heading
              as="h1"
              fontFamily={'Manrope'}
              fontWeight={800}
              fontSize={'40px'}
              color={'#4E4B66'}>
              Web Ayolinx Service
           </Heading>
           <Text
             pt={'1em'}
             fontFamily={'Manrope'}
             fontWeight={400}
             fontSize={'24px'}
             color={'#6E7191'}>
             Payment use in online marketplace. There are several source of funds such as: Kas Ayolinx, Credit Card, Debit Card & Wallet.
           </Text>
          </VStack>
        </SimpleGrid>
      </Center>
      <HomeFooter />
    </Template>
  );
}
