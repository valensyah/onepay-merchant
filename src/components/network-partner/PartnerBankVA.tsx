import { HStack, Image, SimpleGrid } from '@chakra-ui/react';

export function PartnerBankVA() {
  return (
    <SimpleGrid
      columns={{ base: 3, lg: 5 }}
      spacing={1}
      ml={{ base: '0', lg: '-3em' }}
    >
      <Image src={'/logos/logo_bni.svg'}  mr={{ base: '0', lg: '1.5em' }}/>
      <Image src={'/logos/logo_bca.svg'}  mr={{ base: '0', lg: '1.5em' }}/>
            {/* <Image
              src={'/logos/logo_bca.svg'}
            />
            <Image
              src={'/logos/logo_mandiri.svg'}
            />
            
            <Image
              src={'/logos/logo_bri.svg'}
            /> */}
    </SimpleGrid>
  );
}
