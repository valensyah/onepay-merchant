import { AButton } from "@/components/button/AButton";
import { StaticBackground } from "@/components/StaticBackground";
import { WhiteBox } from "@/components/white-box/WhiteBox";
import { setup } from "@/csrf";
import { Flex, Image, Text } from "@chakra-ui/react";
import axios from "axios";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { COLORS } from "@/constant";

const {
    PRIMARY,
    PRIMARY_DARK
} = COLORS;

export const getServerSideProps = setup(async (context: any) => {
  return { props: {} };
});

export default function VerifyEmailPage() {
  const router = useRouter();
  const t = router.query.t;
  const [loading, setLoading] = useState<boolean>(false);

  async function verify() {
    try {
      setLoading(true);
      await axios.post('/verify-email', { t });
      setLoading(false);
    } catch (err: any) {
    }
  }

  useEffect(() => {
    if (!t) {
      return;
    }
    verify();
  }, [t]);

  return (
    <StaticBackground>
      <Flex
        w={'100%'}
        h={'100vh'}
        align={'center'}
        justify={'center'}
        p={{ base: '24px' }}>
        <WhiteBox w={'500px'}>
          <Flex justify={{ base: 'center', lg: 'left' }}>
            <Image
              objectFit={'contain'}
              mb={{ base: '20px', lg: '20px' }}
              w={'170px'}
              mx={'auto'}
              src={'/icons/logo.svg'} />
          </Flex>
          <Flex
            gap={'12px'}
            direction={'column'}
            alignItems={'center'}>
            <Image src={'/icons/icon-check-box.svg'} />
            <Text
              fontSize={'28px'}
              fontWeight={900}>
              {loading ? 'Verifying' : 'Email Verified'}
            </Text>
            <Text textAlign={'center'}>
              {loading ? 'Please wait...' : 'Your email has been verified'}
            </Text>
            <AButton
              isLoading={loading}
              w={'100%'}
              onClick={() => window.location.href = '/login'}
              color={'white'}
              bg={PRIMARY}
              _hover={{
                bg: PRIMARY_DARK,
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
