import { AButton } from '@/components/button/AButton';
import { StaticBackground } from '@/components/StaticBackground';
import { WhiteBox } from '@/components/white-box/WhiteBox';
import { setup } from '@/csrf';
import { defaultErrorToastProps } from '@/util';
import {
  Flex,
  HStack,
  Link,
  PinInput,
  PinInputField,
  Text,
  useToast,
  Image,
  extendTheme,
} from '@chakra-ui/react';
import axios from 'axios';
import { useRouter } from 'next/router';
import { useState, useEffect, use } from 'react';
import { ReCaptchaProvider } from 'next-recaptcha-v3';
import { AuthActionType } from 'data-design/src/entity/MerchantUserAuth.entity';
import { COLORS } from "@/constant";

const {
    PRIMARY,
    PRIMARY_DARK
} = COLORS;
const RECAPTCHA_SITE_KEY = process.env.RECAPTCHA_SITE_KEY;
const cookies_name = process.env.KUE_NAME ?? 'e-gate-cookies';

export const getServerSideProps = setup(async (context: any) => {
  let is_login = false;
  let token = '';
  try {
    if (context.cookies[cookies_name]) {
      is_login = true;
    }
  } catch (error) {
    return { props: { token: '' } };
  } finally {
    if (is_login === true) {
      return {
        redirect: {
          destination: '/main',
          permanent: false,
        },
      };
    } else {
      return { props: { token, RECAPTCHA_SITE_KEY } };
    }
  }
});

interface OTPAuthData {
  email: string;
  otp_token: string;
  otp: string;
}

export default function OTPAuthPage(props: any) {
  const router = useRouter();
  const toast = useToast();
  const [data, setData] = useState<OTPAuthData>({
    email: router.query.email as string,
    otp_token: router.query.token as string,
    otp: '',
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [tryVerify, settryVerify] = useState<boolean>(false);

  const handleChange = (otp: string) => {
    setData({ ...data, otp });
    settryVerify(false);
  };

  useEffect(() => {
    if (data.otp.length >= 6 && tryVerify == false) {
      verifyOTP();
      settryVerify(true);
    }
  });

  async function verifyOTP() {
    setLoading(true);
    try {
      const existingData = {
        ...data,
        auth_action_type: AuthActionType.LOGIN,
      }
      const response = await axios.post('/verify-otp', existingData);
      console.log('response', response.data)
      const { otp_token, email } = response.data;
      if(response.data.status === 202){
        toast({
          description: response.data.message,
          ...defaultErrorToastProps,
          onCloseComplete: () => {
            window.location.href = `/otp-auth?token=${otp_token}&email=${email}`;
          },
          duration: 2500,
          
        });
        return;
      }
      // If verification is successful, redirect to main page
      window.location.href = '/main';
    } catch (err: any) {
      if (err.response?.status === 429) {
        // If the OTP limit has been reached, redirect to the OTP auth page with new token
        toast({
          description:
            err.response?.data?.message || err.response?.data,
          ...defaultErrorToastProps,
        });
      } else {
        toast({
          description:
            err.response?.data || 'An error occurred during OTP verification.',
          ...defaultErrorToastProps,
        });
      }
    } finally {
      setLoading(false);
    }
  }

  async function resendMail() {
    setLoading(true);
    try {
      const existingData = {
        ...data,
        action_type: AuthActionType.LOGIN,
      }
      const token = (await axios.post('/resend-otp', existingData)).data;
      window.location.href = `/otp-auth?token=${token}&email=${data.email}`;
    } catch (error: any) {
      toast({
        description: error.response.data.toString(),
        ...defaultErrorToastProps,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <ReCaptchaProvider reCaptchaKey={props.RECAPTCHA_SITE_KEY}>
      <StaticBackground>
        <Flex
          w={'100%'}
          h={'100vh'}
          align={'center'}
          justify={'center'}
          p={{ base: '50px' }}
        >
          <WhiteBox>
            <Flex justify={{ base: 'center', lg: 'left' }}>
              <Image
                objectFit={'contain'}
                mb={{ base: '20px', lg: '20px' }}
                w={'170px'}
                mx={'auto'}
                src={'/icons/logo.svg'}
              />
            </Flex>
            <Flex gap={'2px'} direction={'column'} alignItems={'center'}>
              <Text fontSize={'28px'} fontWeight={400}>
                <b>OTP Verification</b>
              </Text>
              <Text align={{ base: 'center' }}>
                We have sent 6 digit code to your email at
              </Text>
              <Text>
                <b>{router.query.email}</b> <br />
              </Text>
              <Text align={{ base: 'center' }}>
                Please check your spam folder if you don't see it
              </Text>
              <HStack my={'24px'}>
                <PinInput onChange={handleChange}>
                  <PinInputField />
                  <PinInputField />
                  <PinInputField />
                  <PinInputField />
                  <PinInputField />
                  <PinInputField />
                </PinInput>
              </HStack>
              <Text mb={2}>Didn't receive an email?</Text>
              <AButton
                isLoading={loading}
                w={'50%'}
                onClick={resendMail}
                color={'white'}
                bg={PRIMARY}
                _hover={{
                  bg: PRIMARY_DARK,
                }}
                borderRadius={'8px'}
              >
                Resend Email
              </AButton>
              <Text mt={6}>
                Need help?{' '}
                <Link color={'#2394E5'} href="#">
                  Contact Us
                </Link>
              </Text>
            </Flex>
          </WhiteBox>
        </Flex>
      </StaticBackground>
    </ReCaptchaProvider>
  );
}
