import { AButton } from '@/components/button/AButton';
import { Navbar } from '@/components/navbar/Navbar';
import { PartnerDebitCredit } from '@/components/network-partner/PartnerDebitCredit';
import { PartnerBankVA } from '@/components/network-partner/PartnerBankVA';
import { PartnerDirectDebit } from '@/components/network-partner/PartnerDirectDebit';
import { PartnerInstantCredit } from '@/components/network-partner/PartnerInstantCredit';
import { PartnerEWallet } from '@/components/network-partner/PartnerEWallet';
import { Template } from '@/template';
import {
  Flex,
  Center,
  Image,
  Text,
  Heading,
  VStack,
  HStack,
  Box,
  Container,
  List,
  ListIcon,
  ListItem,
  UnorderedList,
  SimpleGrid,
  Grid,
  GridItem,
  propNames,
} from '@chakra-ui/react';
import { MdCheckCircle } from 'react-icons/md';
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
      <Box
        w={'100%'}
        h={'100%'}
        backgroundImage={'/BG.png'}
        backgroundSize={'cover'}
        backgroundPosition={'center center'}
        pt="10%"
      >
        <Flex align="center" justify="center">
          <Text
            fontFamily={'Manrope'}
            fontWeight={800}
            fontSize={{
              base: '16px',
              md: '32px',
              lg: '64px',
            }}
            textAlign={'center'}
            color={'#FCFCFC'}
          >
            The Most trusted and largest
          </Text>
        </Flex>
        <Flex align="center" justify="center">
          <Text
            fontFamily={'Manrope'}
            fontWeight={800}
            fontSize={{
              base: '16px',
              md: '32px',
              lg: '64px',
            }}
            textAlign={'center'}
            color={'#FCFCFC'}
          >
            Payment Technology Innovation
          </Text>
        </Flex>
        <Center>
          <Image
            boxSize={{
              base: '300px',
              md: '400px',
              lg: '600px',
            }}
            objectFit={'contain'}
            src={'/Foto.png'}
          ></Image>
        </Center>
      </Box>
      <Box w={'full'} pb={'1em'} backgroundColor={'#EFF0F6'}>
        <VStack justify="center">
          <Text
            fontFamily={'Manrope'}
            fontWeight={400}
            fontSize={'16px'}
            color={'#6E7191'}
            mt={'1.75em'}
          >
            Certified & Licensed
          </Text>
          <SimpleGrid columns={{ base: 1, md: 1, lg: 1 }} spacing={1} px={'10%'} pb={'1.5em'}>
            {/* <Image pt={'1.75em'} src={'logo_bi.png'}></Image> */}
            {/* <Image src={'fintech_indo.png'}></Image> */}
            {/* <Image pl={'1em'} pt={'1.5em'} src={'pci_dss.png'}></Image> */}
            {/* <Image pl={'1em'} pt={'1.5em'} src={'aspi.png'}></Image> */}
            {/* <Image pl={'1.5em'} pt={'1.25em'} src={'idea.png'}></Image> */}
            <Image pl={'auto'} pt={'1.25em'} src={'iso_270001_cl.svg'}></Image>
            {/* <Image pt={'1.5em'} src={'ida.png'}></Image> */}
          </SimpleGrid>
        </VStack>
      </Box>
      <Box w={'100%'} h={'100%'}>
        <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={1}>
          <VStack>
            <HStack mt={'5%'} pr={{ base: '12em', md: '24em', lg: '7em' }}>
              <Heading
                as="h1"
                fontFamily={'Manrope'}
                fontSize={{
                  base: '24px',
                  md: '32px',
                  lg: '40px',
                }}
                fontWeight={800}
                color={'#272727'}
              >
                About Us
              </Heading>
              <Image src={'yellow_dot.png'} pt={'0.5em'}></Image>
            </HStack>
            <Container mt={'3%'} ml={'10%'}>
              <Text
                fontFamily={'Manrope'}
                fontSize={{
                  base: '16px',
                  md: '20px',
                  lg: '20px',
                }}
                fontWeight={400}
                color={'#272727'}
                pl={{
                  base: '1em',
                  md: '0.25em',
                  lg: '5.5em',
                }}
                mt={'1.5em'}
                mb={'1em'}
              >
                PT Inovasi Pembayaran Digital was formed in September 2022 on an
                initiative initiated by PT Mitra Koleksi Mandiri in
                collaboration with Kuai Kuai Belt and Road Holdings Pte Ltd
                (KKBR)
              </Text>
              <Text
                fontFamily={'Manrope'}
                fontSize={{
                  base: '16px',
                  md: '20px',
                  lg: '20px',
                }}
                fontWeight={400}
                color={'#272727'}
                pl={{
                  base: '1em',
                  md: '0.25em',
                  lg: '5.5em',
                }}
              >
                There are two main objectives of IPD being formed:
              </Text>
              <UnorderedList
                fontFamily={'Manrope'}
                fontSize={{
                  base: '16px',
                  md: '20px',
                  lg: '20px',
                }}
                fontWeight={400}
                color={'#272727'}
                pl={{
                  base: '1em',
                  md: '0.25em',
                  lg: '5.5em',
                }}
              >
                <ListItem>
                  Support the need for payment transaction processing services
                  in internal business. This point will be the main focus at
                  this time.
                </ListItem>
                <ListItem>
                  Encouraging a cashless payment society in certain industrial
                  sectors. This item will be a long-term plan for the
                  establishment of an IPD Payment Gateway service.
                </ListItem>
              </UnorderedList>
              <AButton
                mt={'2em'}
                ml={{
                  lg: '5.5em',
                }}
                mb={{ lg: '3em' }}
                bgColor={'confirm'}
                style={{ borderColor: '#FFE01B' }}
                variant={'outline'}
                onClick={() => (window.location.href = '')}
                rightIcon={<Image src={'/icons/arrow-right.svg'} />}
              >
                Read more
              </AButton>
            </Container>
          </VStack>
          <Image src="/foto_aboutus.png" />
        </SimpleGrid>
      </Box>
      <Box
        w={'full'}
        h={'100%'}
        backgroundImage={'/bg_services.png'}
        backgroundSize={'cover'}
      >
        <Center>
          <VStack my={'10%'} mx={'7%'}>
            <Text
              fontFamily={'Manrope'}
              fontWeight={700}
              fontSize={'16px'}
              color={'#D9DBE9'}
            >
              OUR SERVICES
            </Text>
            <Text
              pt={'2%'}
              fontFamily={'Manrope'}
              fontWeight={400}
              fontSize={'20px'}
              textAlign={'center'}
              color={'#FFFFFF'}
            >
              Supported by its user-friendly features Ayolinx Payment Gateway
              offer an effortless method of transactions with more than 26
              payment methods for you and your customer convenience.
            </Text>
            <SimpleGrid
              pt={'5%'}
              px={'1em'}
              columns={{ base: 1, md: 3 }}
              spacing={1}
            >
              <VStack py={'3em'} px={'3em'} backgroundColor={'#151515'}>
                <Image boxSize={'120px'} src={'/integrations.png'}></Image>
                <Heading
                  as="h3"
                  py={'0.5em'}
                  fontWeight={800}
                  fontSize={'24px'}
                  textAlign={'center'}
                  color={'#D9DBE9'}
                >
                  Single Integrations
                </Heading>
                <Text
                  px={'5%'}
                  textAlign={'center'}
                  fontFamily={'Manrope'}
                  fontWeight={400}
                  fontSize={'16px'}
                  color={'white'}
                >
                  Single API to connect to multiple Payment Channel
                </Text>
              </VStack>
              <VStack py={'3em'} px={'1em'} backgroundColor={'#151515'}>
                <Image boxSize={'120px'} src={'/e_invoice.png'}></Image>
                <Heading
                  as="h3"
                  py={'0.5em'}
                  fontWeight={800}
                  fontSize={'24px'}
                  textAlign={'center'}
                  color={'#D9DBE9'}
                >
                  Payment Link
                </Heading>
                <Text
                  px={'5%'}
                  textAlign={'center'}
                  fontFamily={'Manrope'}
                  fontWeight={400}
                  fontSize={'16px'}
                  color={'white'}
                >
                  Payment Link is a Payment Link service that enable merchant
                  create and send single invoice or bulk invoice
                </Text>
              </VStack>
              <VStack py={'3em'} px={'1em'} backgroundColor={'#151515'}>
                <Image boxSize={'120px'} src={'/payment_page.png'}></Image>
                <Heading
                  as="h3"
                  py={'0.5em'}
                  fontWeight={800}
                  fontSize={'24px'}
                  textAlign={'center'}
                  color={'#D9DBE9'}
                >
                  Custom Payment
                </Heading>
                <Text
                  px={'5%'}
                  textAlign={'center'}
                  fontFamily={'Manrope'}
                  fontWeight={400}
                  fontSize={'16px'}
                  color={'white'}
                >
                  Self custom payment page for easy service integration into our
                  merchant to access all our payment channel with easily
                </Text>
              </VStack>
            </SimpleGrid>
            <SimpleGrid
              pt={'0.5em'}
              pb={'5em'}
              px={'1em'}
              columns={{ base: 1, md: 3 }}
              spacing={1}
            >
              <VStack py={'3em'} px={'3em'} backgroundColor={'#151515'}>
                <Image boxSize={'120px'} src={'/cards.png'}></Image>
                <Heading
                  as="h3"
                  py={'0.5em'}
                  fontWeight={800}
                  fontSize={'24px'}
                  textAlign={'center'}
                  color={'#D9DBE9'}
                >
                  Payment Card
                </Heading>
                <Text
                  px={'5%'}
                  textAlign={'center'}
                  fontFamily={'Manrope'}
                  fontWeight={400}
                  fontSize={'16px'}
                  color={'white'}
                >
                  Manage card transaction
                </Text>
              </VStack>
              <VStack py={'3em'} px={'2em'} backgroundColor={'#151515'}>
                <Image boxSize={'120px'} src={'/fraud.png'}></Image>
                <Heading
                  as="h3"
                  py={'0.5em'}
                  fontWeight={800}
                  fontSize={'24px'}
                  textAlign={'center'}
                  color={'#D9DBE9'}
                >
                  Fraud Detection System
                </Heading>
                <Text
                  px={'5%'}
                  textAlign={'center'}
                  fontFamily={'Manrope'}
                  fontWeight={400}
                  fontSize={'16px'}
                  color={'white'}
                >
                  Merchant can set and utilize Fraud Detection System to avoid
                  and prevent Credit Card and Debit Card frauds on every
                  transactions
                </Text>
              </VStack>
              <VStack py={'3em'} px={'2em'} backgroundColor={'#151515'}>
                <Image boxSize={'120px'} src={'/web.png'}></Image>
                <Heading
                  as="h3"
                  py={'0.5em'}
                  fontWeight={800}
                  fontSize={'24px'}
                  textAlign={'center'}
                  color={'#D9DBE9'}
                >
                  Web Ayolinx Service
                </Heading>
                <Text
                  px={'5%'}
                  textAlign={'center'}
                  fontFamily={'Manrope'}
                  fontWeight={400}
                  fontSize={'16px'}
                  color={'white'}
                >
                  Payments use in online marketplace there are several source of
                  funds such as: Kas AyoLinx, Credit Card, Debit Card and
                  Wallet.
                </Text>
              </VStack>
            </SimpleGrid>
            <AButton
              bgColor={'confirm'}
              style={{ borderColor: '#FFE01B', color: '#FFE01B' }}
              variant={'outline'}
              onClick={() => (window.location.href = '')}
              rightIcon={<Image src={'/icons/arrow-right-yellow.svg'} />}
            >
              Read more
            </AButton>
          </VStack>
        </Center>
      </Box>
      <Box backgroundImage={'/bg_home_dashboard.png'}>
        <SimpleGrid columns={{ base: 1, md: 2 }}>
          <VStack pt={'35%'}>
            <HStack
              pl={{
                base: '0.5em',
                md: '2.25em',
              }}
              pr={{ lg: '3em' }}
            >
              <Heading as="h1">Powerful Dashboard</Heading>
              <Image src={'yellow_dot.png'} pt={'1em'}></Image>
            </HStack>
            <Text
              pl={{
                base: '2em',
              }}
              fontFamily={'Manrope'}
              fontWeight={400}
              fontSize={'20px'}
              color={'#272727'}
            >
              Transaction is getting easier and more trusted.
            </Text>
            <List pb={'1.5em'} pr={{ base: '5em', md: '6em', lg: '9.5em' }}>
              <ListItem my={'0.5em'}>
                <ListIcon as={MdCheckCircle} color="#18BB0C" />
                Real time transaction
              </ListItem>
              <ListItem my={'0.5em'}>
                <ListIcon as={MdCheckCircle} color="#18BB0C" />
                Real time status transaction
              </ListItem>
              <ListItem my={'0.5em'}>
                <ListIcon as={MdCheckCircle} color="#18BB0C" />
                Easy settlement
              </ListItem>
            </List>
            <Container pl={{ base: '2.5em', lg: '6.5em' }}>
              <AButton variant={'default'}>Register Now</AButton>
            </Container>
          </VStack>
          <Image src={'/home_dashboard.png'}></Image>
        </SimpleGrid>
      </Box>
      <Box
        w={'full'}
        h={'100%'}
        backgroundImage={'/bg_partner.png'}
        backgroundSize={'cover'}
      >
        <VStack>
          <Heading
            as="h1"
            mt={'2em'}
            pb={'0.5em'}
            fontFamily={'Manrope'}
            fontWeight={800}
            fontSize={{
              base: '24px',
              md: '32px',
              lg: '40px',
            }}
            color="#272727"
          >
            Network Payment Partner
          </Heading>
          <Box>
            <Text
              px={'15%'}
              textAlign={'center'}
              fontFamily={'Manrope'}
              fontWeight={400}
              fontSize={'20px'}
              color="#272727"
            >
              Ayolinx helps to connect your business with more than 26 payment
              methods.
            </Text>
          </Box>
          <Box>
            <SimpleGrid mt={'15%'} mb={'25%'}>
              {/* <HStack border={'1px'} borderColor={'#D9DBE9'} p={'1em'}>
                <SimpleGrid columns={{ base: 1, lg: 2 }}>
                  <HStack w="240px">
                    <Image mr={'0.1em'} src={'/icons/icon_debit_credit.svg'} />
                    <Text>Debit / Credit Card</Text>
                  </HStack>
                  <PartnerDebitCredit />
                </SimpleGrid>
              </HStack> */}
              <HStack border={'1px'} borderColor={'#D9DBE9'} p={'1em'}>
                <SimpleGrid columns={{ base: 1, lg: 2 }} pr={'20%'}>
                  <HStack w="240px">
                    <Image mr={'0.1em'} src={'/icons/icon_bank_va.svg'} />
                    <Text>Bank Virtual Account</Text>
                  </HStack>
                  <PartnerBankVA />
                </SimpleGrid>
              </HStack>
              <HStack border={'1px'} borderColor={'#D9DBE9'} p={'1em'}>
                <SimpleGrid columns={{ base: 1, lg: 2 }} pr={'20%'}>
                  <HStack w="240px">
                    <Image mr={'0.1em'} src={'/icons/icon_direct_debit.svg'} />
                    <Text>Direct Debit</Text>
                  </HStack>
                  <PartnerDirectDebit />
                </SimpleGrid>
              </HStack>
              {/* <HStack border={'1px'} borderColor={'#D9DBE9'} p={'1em'}>
                <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={1}>
                  <HStack w="240px">
                    <Image src={'/icons/icon_instant_credit.svg'} />
                    <Text>Instant Credit</Text>
                  </HStack>
                  <PartnerInstantCredit />
                </SimpleGrid>
              </HStack> */}
              <HStack border={'1px'} borderColor={'#D9DBE9'} p={'1em'}>
                <SimpleGrid columns={{ base: 1, lg: 2 }} pr={'20%'}>
                  <HStack w="240px">
                    <Image mr={'0.1em'} src={'/icons/icon_direct_debit.svg'} />
                    <Text>eWallet / eMoney</Text>
                  </HStack>
                  <PartnerEWallet />
                </SimpleGrid>
              </HStack>
            </SimpleGrid>
          </Box>
        </VStack>
      </Box>
      <HomeFooter />
    </Template>
  );
}