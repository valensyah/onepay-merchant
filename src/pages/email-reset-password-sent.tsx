import { AButton } from "@/components/button/AButton";
import { StaticBackground } from "@/components/StaticBackground";
import { WhiteBox } from "@/components/white-box/WhiteBox";
import { Flex, Image, Text } from "@chakra-ui/react";
import { useRouter } from "next/router";

export default function EmailResetPasswordSentPage() {
  const router = useRouter();
  const email = router.query.email;

  return (
    <StaticBackground>
      <Flex 
        w={'100%'}
        h={'100vh'}
        align={'center'}
        justify={'center'}
        p={{base: '24px'}}>
        <WhiteBox w={'500px'}>
          <Flex 
            gap={'12px'}
            direction={'column'}
            alignItems={'center'}>
            <Image src={'/icons/icon-check-box.svg'} />
            <Text 
              fontSize={'28px'}
              fontWeight={900}>
              Reset Password
            </Text>
            <Text 
              textAlign={'center'}
              mb={'12px'}>
              We have sent a link to <b>{email}</b> if your email is registered in the system, you can access to reset your password immediately
            </Text>
            <AButton 
              w={'100%'}
              onClick={() => window.location.href = '/login'}
              color={'white'}
              bg={'#E70000'}
              _hover={{
                bg: '#AA0000',
              }}
              borderRadius={'8px'}>
              Go back to login page
            </AButton>
          </Flex>
        </WhiteBox>
      </Flex>
    </StaticBackground>
  );
}
