import { AButton } from '@/components/button/AButton';
import { StaticBackground } from '@/components/StaticBackground';
import { WhiteBox } from '@/components/white-box/WhiteBox';
import { defaultErrorToastProps } from '@/util';
import { Flex, Image, Link, Text, useToast } from '@chakra-ui/react';
import axios from 'axios';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { COLORS } from "@/constant";

const {
    PRIMARY,
    PRIMARY_DARK
} = COLORS;

export default function EmailResetPasswordSentPage() {
  const router = useRouter();
  const toast = useToast()
  const email = router.query.email;

  const [loading, setLoading] = useState<boolean>(false);

  const resendEmail = async () => {
    setLoading(true);
    try {
      await axios.post('/resend-verify-email', { email });
      window.location.href = `/email-register-sent?email=${email}`;
    } catch (error: any) {
      toast({
        description: error.response.data.toString(),
        ...defaultErrorToastProps,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <StaticBackground>
      <Flex w={'100%'}
        h={'100vh'}
        align={'center'}
        justify={'center'}
        p={{ base: '24px' }}>
        <WhiteBox>
          <Flex justify={{ base: 'center', lg: 'left' }}>
            <Image
              objectFit={'contain'}
              mb={{ base: '20px', lg: '20px' }}
              w={'170px'}
              mx={'auto'}
              src={'/icons/logo.svg'} />
          </Flex>
          <Flex gap={'12px'} direction={'column'} alignItems={'center'}>
            <Image src={'/icons/icon-check-box.svg'} />
            <Text fontSize={'28px'} fontWeight={900}>
              Verify Email
            </Text>
            <Text textAlign={'center'} mb={'12px'}>
              We have sent a link verification email to <br />
              <b>{email}</b>
            </Text>
            <Text textAlign={'center'}>Didn’t receive an email?</Text>
            <AButton
              isLoading={loading}
              w={'100%'}
              mb={'24px'}
              onClick={resendEmail}
              color={'white'}
              bg={PRIMARY}
              _hover={{
                bg: PRIMARY_DARK,
              }}
              borderRadius={'8px'}
            >
              Resend Email
            </AButton>
            <Link href="/login" color={'#0047AF'}>
              Back to login Page
            </Link>
          </Flex>
        </WhiteBox>
      </Flex>
    </StaticBackground>
  );
}
