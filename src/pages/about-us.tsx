import { Template } from '@/template';
import { Text, Heading, Box, Image, Center, VStack, HStack, Container, SimpleGrid } from '@chakra-ui/react';
import { HomeFooter } from '@/components/footer/home-footer';
import { parseCookie } from '@/util';

const cookies_name = 'kue-company';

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
        w={'full'}
        h={'100%'}
        pb={'2em'}
        backgroundImage={'/bg_about_us.png'}
        backgroundSize={'cover'}>
        <Center>
          <VStack>
            <Text
              mt={'1.5em'}
              mb={'1em'}
              fontFamily={'Manrope'}
              fontWeight={800}
              fontSize={{
                base: '16px',
                md: '32px',
                lg: '60px'
              }}
              color={'#272727'}>
              Becoming The Best Payment in Asia
            </Text>
            <Image
              boxSize='65%'
              alignItems={'flex-start'}
              src={'/laptop_about.png'}
            />
          </VStack>
        </Center>
      </Box>
      <Box
        w={'full'}
        h={'full'}
        backgroundImage={'/bg_about_us2.png'}
        backgroundSize={'cover'}>
        <Center
          py={'12%'}>
          <VStack>
            <Text
              py={{ base: '0.25em', lg: '1em' }}
              fontFamily={'Manrope'}
              fontWeight={700}
              fontSize={'20px'}
              color={'#6E7191'}>
              ABOUT US
            </Text>
            <Container
              py={'1em'}
              textAlign={'center'}
              fontFamily={'Manrope'}
              fontWeight={400}
              fontSize={{
                base: '16px',
                lg: '20px'
              }}
              color={'#272727'}>
              PT Inovasi Pembayaran Digital (IPD) was formed in September 2022 on an initiave initiated by PT Mitra Koleksi Mandiri in collaboration with Kuai Kuai Belt and Holding Pte Ltd (KKBR)
            </Container>
            <Text
              pb={'0.5em'}
              fontFamily={'Manrope'}
              fontWeight={400}
              fontSize={{
                base: '16px',
                lg: '20px'
              }}
              color={'#272727'}>
              There are two main objectives of IPD being formed
            </Text>
            <SimpleGrid
              px={'15%'}
              columns={{ base: 1, lg: 2 }}
              spacing={3}>
              <SimpleGrid
                columns={{ base: 1, lg: 2 }}
                py={'2em'}
                px={'1.5em'}
                backgroundColor={'#FCFCFC'}>
                <Image
                  boxSize={'120px'}
                  src={'/about_support.png'} />
                <Container
                  fontFamily={'Manrope'}
                  fontWeight={400}
                  fontSize={{
                    base: '16px',
                    lg: '20px'
                  }}
                  color={'#272727'}>
                  Support the need for payment transaction processing services in internal businesses. This point will the main focus at this time.
                </Container>
              </SimpleGrid>
              <SimpleGrid
                columns={{ base: 1, lg: 2 }}
                py={'2em'}
                px={'1.5em'}
                backgroundColor={'#FCFCFC'}>
                <Image
                  boxSize={'120px'}
                  src={'/about_cashless.png'} />
                <Container
                  fontFamily={'Manrope'}
                  fontWeight={400}
                  fontSize={{
                    base: '16px',
                    lg: '20px'
                  }}
                  color={'#272727'}>
                  Encouraging a cashless payment society in certain industrial sectors. This item will be a long-term plan for the establishment of an IPD Payment Gateway service.
                </Container>
              </SimpleGrid>
            </SimpleGrid>
          </VStack>
        </Center>
        <Center
          backgroundColor={'#FFFFFF'}>
          <SimpleGrid
            px={'5%'}
            py={'10%'}
            columns={{ base: 1, lg: 3 }}
            spacing={3}>
            <VStack
              pt={'2.5em'}
            >
              <Text
                textAlign={'center'}
                fontFamily={'Manrope'}
                fontWeight={400}
                fontSize={'20px'}
                color={'#272727'}>
                VISION
              </Text>
              <Text
                pt={'1em'}
                textAlign={'center'}
                fontFamily={'Manrope'}
                fontWeight={700}
                fontSize={'32px'}
                color={'#272727'}>
                Become the biggest payment in Asia
              </Text>
            </VStack>
            <VStack>
              <Image src={'/about_vision.png'} />
            </VStack>
            <VStack
              pt={'2.5em'}
            >
              <Text
                textAlign={'center'}
                fontFamily={'Manrope'}
                fontWeight={400}
                fontSize={'20px'}
                color={'#272727'}>
                MISSION
              </Text>
              <Text
                pt={'0.75em'}
                textAlign={'center'}
                fontFamily={'Manrope'}
                fontWeight={700}
                fontSize={'32px'}
                color={'#272727'}>
                To be the best, most trusted, and largest payment facility
              </Text>
            </VStack>
          </SimpleGrid>
        </Center>
        <SimpleGrid
          columns={{ base: 1, lg: 2 }}
          py={'12%'}
          px={'10%'}
          backgroundColor={'#F7F7FC'}>
          <Image
            ml={{ base: '2em', lg: '0' }}
            mb={{ base: '1.5em', lg: '0' }}
            boxSize={{ base: '200px', lg: '600px' }}
            src={'/img_our_expertise.png'} />
          <VStack
            align={'left'}>
            <Heading
              ml={{ base: '0.5em', lg: '0' }}
              mb={'1em'}
              pl={'0.5em'}>
              Our Expertise
            </Heading>
            <SimpleGrid
              columns={{ base: 1, lg: 2 }}>
              <VStack
                px={'0.5em'}
                align={'left'}>
                <Image
                  boxSize={'25%'}
                  src={'/icons/icon_tech.svg'} />
                <Text
                  pl={'1em'}>
                  Innovating technologies for orchestrating your business need
                </Text>
              </VStack>
              <VStack
                px={'0.5em'}
                align={'left'}>
                <Image
                  boxSize={'25%'}
                  src={'/icons/icon_agile.svg'} />
                <Text
                  pl={'1em'}>
                  Agile and Flexible industry certified delivery model
                </Text>
              </VStack>
            </SimpleGrid>
            <SimpleGrid columns={{ base: 1, lg: 2 }}>
              <VStack
                px={'0.5em'}
                align={'left'}>
                <Image
                  boxSize={'25%'}
                  src={'/icons/icon_solution.svg'} />
                <Text
                  pl={'1em'}>
                  Solutions enabling monetization of future customer need
                </Text>
              </VStack>
              <VStack
                px={'0.5em'}
                align={'left'}>
                <Image
                  boxSize={'25%'}
                  src={'/icons/icon_multilingual.svg'} />
                <Text
                  pl={'1em'}>
                  Global, multi-lingual and 24/7 assistance
                </Text>
              </VStack>
            </SimpleGrid>
          </VStack>
        </SimpleGrid>
        <HomeFooter />
      </Box >
    </Template >
  );
}