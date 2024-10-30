import { Box, Image, Text, VStack, HStack, UnorderedList, ListItem, SimpleGrid } from "@chakra-ui/react"

export function HomeFooter() {
  return (
    <Box
      w={'full'}
      h={'100%'}
      backgroundImage={'/bg_footer.png'}
      backgroundSize={'cover'}>
      <SimpleGrid
        columns={{ base: 1, md: 2 }}
        spacing={1}
        ml={'5%'}
        py={'10%'}
        justifyContent={'center'}>
        <VStack
          pr={'20%'}
          align={'left'}>
          <Image
            w={'20%'}
            src={'/logo_footer.png'}
          />
          <Text
            fontFamily={'Manrope'}
            fontWeight={600}
            fontSize={'24px'}
            color={'#FFFFFF'}>
            PT.Inovasi Pembayaran Digital
          </Text>
          <Text
            fontFamily={'Manrope'}
            fontWeight={600}
            fontSize={'18px'}
            color={'#FFFFFF'}>
            SOHO CAPITAL TOWER
          </Text>
          <Text
            fontFamily={'Manrope'}
            fontWeight={400}
            fontSize={'18px'}
            color={'#FFFFFF'}>
            Jl. Let. S. Parman Kav.28, Soho Capital, 33 <br />
            Floor Unit 7, Tanjung Duren Selatan, <br />
            Kec. Grogol Petamburan, Kota Jakarta Barat 11470
          </Text>
        </VStack>
        <VStack
          align={'left'}
          pr={'20%'}>
          <Text
            align={'left'}
            fontFamily={'Manrope'}
            fontWeight={600}
            fontSize={'24px'}
            color={'#FFFFFF'}>
            SITE MAP
          </Text>
          <UnorderedList
            pl={'1em'}
            fontFamily={'Manrope'}
            fontWeight={600}
            fontSize={'18px'}
            color={'#FFFFFF'}>
            <ListItem>About Us</ListItem>
            <ListItem>Our Services</ListItem>
            <ListItem>Contact Us</ListItem>
          </UnorderedList>
        </VStack>
      </SimpleGrid>
    </Box>
  );
}