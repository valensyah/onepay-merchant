import { HStack, Image } from "@chakra-ui/react"

export function PartnerInstantCredit() {
  return (
    <HStack ml={{ base:'0', lg:'-0.15em' }}>
      <Image
        src={'/logos/logo_kredivo.svg'}
      />
      <Image
        src={'/logos/logo_homecredit.svg'}
      />
      <Image
        src={'/logos/logo_indodana.svg'}
      />
      <Image
        src={'/logos/logo_pinjamyuk.svg'}
      />
    </HStack>
  );
}
