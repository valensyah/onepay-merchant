import { AButton } from "@/components/button/AButton";
import { XForm } from "@/components/form/XForm";
import { setup } from "@/csrf";
import { Box, Button, Flex, Image, Link, SimpleGrid, Text, useToast } from "@chakra-ui/react";
import axios from "axios";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { StaticBackground } from "@/components/StaticBackground";
import { defaultErrorToastProps } from "@/util";
import { parseCookie } from '@/util';

const cookies_name = process.env.KUE_NAME ?? 'e-gate-cookies';


export const getServerSideProps = setup(async (context: any) => {
  let is_login = false;
  try {
    if (context.cookies[cookies_name]) {
      is_login = true;
    }
  } catch (error) {
    return { props: { token: '' } }
  } finally {
    if (is_login === true) {
      return {
        redirect: {
          destination: '/main',
          permanent: false
        }
      };
    } else {
      return { props: { token: '' } }
    }
  }
})

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();
  const toast = useToast();
  let emailtemp = Array.isArray(router.query.email) ? router.query.email[0] : router.query.email;
  let emailtempp = emailtemp ? emailtemp : '';
  const [email, setEmail] = useState<string>(emailtempp);

  async function forgotPasswordDireact(emailtempp: string) {
    setLoading(true);
    try {
      await axios.post('/forgot-password', { email: emailtempp });
      window.location.href = `/email-reset-password-sent?email=${emailtempp}`;
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
    }
  }

  async function forgotPassword() {
    setLoading(true);
    if(email.length === 0 ){
      toast({
        description: 'Email tidak boleh kosong',
        ...defaultErrorToastProps
      });
      setLoading(false);
      return;
    }
    try {
      await axios.post('/forgot-password', { email });
      window.location.href = `/email-reset-password-sent?email=${email}`;
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let emailtemp = Array.isArray(router.query.email) ? router.query.email[0] : router.query.email;
    let emailtempp = emailtemp ? emailtemp : '';
    if (String(emailtempp)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      )) {
      forgotPasswordDireact(emailtempp);
    }
  }, []);

  return (
    <SimpleGrid columns={{ base: 1, lg: 2 }} maxW={'1920px'}>
      <Flex flex={1} height={'100%'}>
        <Flex
          bg='white'
          flex={1}
          p={{ base:'1em 1em', lg:'6% 20%'}}
          gap={{ base:'12px', lg:'18px'}}
          flexDirection={'column'}>
          <Flex mb={'24px'}>
            <AButton
              onClick={() => window.history.back()}
              variant={'outline'}
              leftIcon={<Image transform={'rotate(180deg)'} src={'/icons/arrow-right.svg'} />}>
              Back
            </AButton>
          </Flex>
          <Flex
              justify={'left'}
              mt={{ base:'0', lg:'0'}}
                >
              <Image
                  objectFit={'contain'}
                  boxSize={{ base:'120px', lg:'140px'}}
                  src={'icons/logo.svg'}/>
          </Flex>
          <Flex
            direction={'column'}
            gap={'6px'}>
            <Text
              fontWeight={700}
              fontFamily={'Arial'}
              fontSize='3xl'>
              Forgot Password
            </Text>
            <Text
              fontWeight={400}
              fontSize='lg'
              fontFamily={'Arial'}
              mb={'4%'}>
              Please enter your registrated email
            </Text>
          </Flex>
          <XForm forms={[{
            label: 'Email',
            key: 'email',
            placeholder: 'Your email address..',
            type: 'text',
            value: email,
            onChange: setEmail,
            onKeyDown(e: any) {
              if (e.key === 'Enter') {
                forgotPassword();
              }
              }
          }]} />
          <AButton
            isLoading={loading}
            onClick={forgotPassword}
            color={'white'}
            bg={'#E70000'}
            _hover={{
              bg: '#E74444',
            }}
            borderRadius={'8px'}>
            Continue
          </AButton>
        </Flex>
      </Flex>
      <Flex flex={1} hideBelow={'991px'} zIndex={-1} height={'100vh'}>
            <Flex
            bg='white'
            flex={1}
            flexDirection={'column'}>
                <Flex
                    justify={'right'}>
                    <Image
                        objectFit={'cover'}
                        position={'fixed'}
                        height={'100vh'}
                        src={'/auth-background-new.png'}/>
                </Flex>
            </Flex>
      </Flex>
    </SimpleGrid >
  );
}
