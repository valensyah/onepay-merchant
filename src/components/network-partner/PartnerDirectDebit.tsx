import { SimpleGrid, Image } from '@chakra-ui/react';

export function PartnerDirectDebit() {
  return (
    <SimpleGrid
      columns={{ base: 3, lg: 5 }}
      spacing={1}
      ml={{ base: '0', lg: '-3em' }}
    >
      {/* <Image src={'/logos/logo_oneklik.svg'} mr={{ base: '0', lg: '1.5em' }} />
      <Image src={'/logos/logo_ipay.svg'} />
      <Image src={'/logos/logo_epay_bri.svg'} />
      <Image src={'/logos/logo_bca_klikpay.svg'} />
      <Image src={'/logos/logo_klikbca.svg'} /> */}
      <Image src={'/logos/logo_bni.svg'}  mr={{ base: '0', lg: '1.5em' }} />
    </SimpleGrid>
  );
}
