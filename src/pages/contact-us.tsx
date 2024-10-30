import { Template } from '@/template';
import { Box, SimpleGrid, VStack, HStack, Image, Text } from '@chakra-ui/react';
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
      <Box>
        <SimpleGrid
          py={'10%'}
          px={'8%'}
          columns={2} spacing={3}>
          <Image
            pl={'15%'}
            src='/ayolinx_map.png' />
          <HStack
            pb={'75%'}>
            <Image
              pb={'12%'}
              src="/icons/icon_location.svg" />
            <VStack
              align={'left'}>
              <Text
                px={'1em'}
                fontFamily={'Manrope'}
                fontWeight={700}
                fontSize={'16px'}
                color={'#000000'}>
                  Soho Capital
              </Text>
              <Text
                px={'1em'}
                fontFamily={'Manrope'}
                fontWeight={400}
                fontSize={'14px'}
                color={'#000000'}>
                Level 33 <br /> Jl. Tanjung Duran Raya No.1, Kec. Grogol Petamburan <br /> Kota Jakarta Barat, Jakarta 11470
              </Text>
            </VStack>
          </HStack>
        </SimpleGrid>
      </Box>
      <HomeFooter />
    </Template>
  );
}
