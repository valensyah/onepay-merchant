import { SimpleGrid, Image } from "@chakra-ui/react"

export function PartnerEWallet() {
  return (
    <SimpleGrid columns={{ base:3, lg:5 }} spacing={1} ml={{ base:'0', lg:'-3em' }}>
      <Image
        src={'/logos/logo_ovo.svg'}
        mr={{ base:'0', lg:'1.5em' }}
      />
      <Image
        src={'/logos/logo_dana.svg'}
      />
      {/* <Image
        src={'/logos/logo_gopay.svg'}
      />
      <Image
        src={'/logos/logo_shopeepay.svg'}
      />
      <Image
        src={'/logos/logo_linkaja.svg'}
      /> */}
    </SimpleGrid>
  );
}
