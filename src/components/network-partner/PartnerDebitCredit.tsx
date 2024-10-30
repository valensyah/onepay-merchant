import { HStack, Image } from "@chakra-ui/react"

export function PartnerDebitCredit() {
  return (
    <HStack>
      <Image
        src={'/logos/logo_visa.svg'}
      />
      <Image
        src={'/logos/logo_mastercard.svg'}
      />
      <Image
        src={'/logos/logo_jcb.svg'}
      />
      <Image
        src={'/logos/logo_amex.svg'}
      />
    </HStack>
  );
}
