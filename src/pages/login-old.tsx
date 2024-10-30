import { AButton } from "@/components/button/AButton";
import { XForm } from "@/components/form/XForm";
import { ModalInfo, OnModalReady } from "@/components/modal/ModalInfo";
import { ModalLoginNotVerified } from "@/components/modal/ModalLoginNotVerified";
import { StaticBackground } from "@/components/StaticBackground";
import { setup } from "@/csrf";
import { defaultErrorToastProps } from "@/util";
import { Box, Button, Center, Checkbox, Fade, Flex, Image, Link, SimpleGrid, Text, useDisclosure, useToast } from "@chakra-ui/react";
import axios from "axios";
import { useState } from "react";

export const getServerSideProps = setup(async (context: any) => {
  return { props: {} };
});

interface LoginPageProps {}

export namespace LoginDTO {
  export interface LoginRequestData {
    merchant_id: string
    email: string
    password: string
  }
}

export default function LoginPage() {
  const [login_data, setLoginData] = useState<LoginDTO.LoginRequestData>({
    merchant_id: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState<boolean>(false);
  const { isOpen, onToggle } = useDisclosure();
  const [modal, setModal] = useState<OnModalReady>();
  const toast = useToast()

  async function login() {
    setLoading(true);
    try {
      const token = (await axios.post('/login', login_data)).data;
      window.location.href = `/otp-auth?token=${token}&email=${login_data.email}`;
    } catch (err: any) {
      console.log(err)
      if(err.response.data.toString() == 'Email anda belum terverifikasi'){
        modal?.open();
      }else{
        toast({
          description: err.response.data.toString(),
          ...defaultErrorToastProps
        })
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <SimpleGrid columns={{ base:1, lg:2 }}>
      {/* <Flex
        flex={1}
        position={'sticky'}
        top={0}
        left={0}
        height={'100vh'}
        bg={'#272727'}> */}
        {/*  */}
        <StaticBackground>
        <Flex
        flex={1}
        position={'sticky'}
        top={0}
        left={0}
        height={{ base:'5em', lg:'100vh'}}
        direction={'column'}
        justify={'space-between'}>
          <Flex 
          justify={'left'}
          mt={{ base:'0', lg:'5%'}}
          ml={{ base:'0', lg:'5%'}}>
          <Image 
          objectFit={'contain'}
          boxSize={{ base:'100px', lg:'200px'}}
          src={'/logo-whitebox.png'}/>
          </Flex>
          <Text 
          mt={{ base:'-4em', lg:'0' }}
          mb={{ base:'0', lg:'20%'}}
          ml={{ base:'4.5em', lg:'10%'}}
          width={'55%'}
          fontWeight={800}
          fontSize={{ base:'20px', lg:'40px'}}
          lineHeight={{ base:'25px', lg:'56px'}}
          color={'#FFFFFF'}>
          Provide convenience in every transaction</Text>
          <Flex 
          mt={{ base: '39.5em', lg:'0' }}
          mb={{ base:'0', lg:'30%'}}
          justify={'center'}
          h={'300px'}
          w={'100%'}>
          <Image 
          objectFit={'contain'}
          boxSize={{ base:'150px', lg:'300px'}}
          src={'/login-shop.svg'}/>
          </Flex>
        </Flex>
      </StaticBackground>
          {/* </Flex> */}
      <Flex flex={1}>
        <Flex
          bg='white'
          flex={1}
          p={{ base:'1em 1em', lg:'15% 20%'}}
          gap={{ base:'12px', lg:'36px'}}
          flexDirection={'column'}>
          <Flex mb={'24px'}>
            <AButton 
              onClick={() => window.history.back()}
              variant={'outline'}
              leftIcon={<Image transform={'rotate(180deg)'} src={'/icons/arrow-right.svg'} />}>
              Back
            </AButton>
          </Flex>
          <Text 
            fontWeight={900}
            fontFamily={'Arial'}
            fontSize={20}>
            Sign in to your account
          </Text>
          <Checkbox onChange={onToggle}>Login as PIC</Checkbox>
          {/* <Button borderRightRadius="0">Button 1</Button> */}
          { isOpen && <XForm forms={[{
            label: 'Merchant Code',
            key: 'merchant_code',
            placeholder: 'Merchant Code',
            type: 'text',
            value: login_data.merchant_id,
            onChange(merchant_id: string) {
              setLoginData({
                ...login_data,
                merchant_id
              });
            },
            onKeyDown(e: any) {
              if (e.key === 'Enter') {
                login();
              }
            }
          }]} /> }
          <XForm forms={[{
            label: 'Email',
            key: 'email',
            placeholder: 'Email',
            type: 'text',
            value: login_data.email,
            onChange(email: string) {
              setLoginData({
                ...login_data,
                email
              });
            },
            onKeyDown(e: any) {
              if (e.key === 'Enter') {
                login();
              }
            }
          }, {
            label: 'Password',
            key: 'password',
            placeholder: 'Password',
            type: 'password',
            value: login_data.password,
            onChange(password: string) {
              setLoginData({
                ...login_data,
                password
              });
            },
            onKeyDown(e: any) {
              if (e.key === 'Enter') {
                login();
              }
            }
          }]} />
          <Link 
            alignSelf={'flex-end'}
            fontWeight={600}
            fontSize={15}
            color={'#0576F0'}
            href={login_data.email ? `/forgot-password?email=${login_data.email}` : '/forgot-password'}>
            Forgot Password
          </Link>
          <AButton 
            isLoading={loading}
            onClick={login}>
            Login
          </AButton>
          <Flex 
            mt={'48px'}
            alignItems={'center'}
            justify={'space-between'}>
            <Text 
              alignSelf={'flex-end'}
              fontWeight={600}
              fontSize={15}>
              Don't have an account?
            </Text>
            <AButton 
              onClick={() => window.location.href = '/register'}
              variant={'outline'}
              borderColor={'#FFE01B'}>
              Register
            </AButton>
          </Flex>
        </Flex>
      </Flex>
      <ModalInfo
      title={''}
      setOnModalReady={setModal}
      borderRadius = {'32px'}
      mdWidth={550}>
        <ModalLoginNotVerified email={login_data.email} onClose={modal?.close}/>
      </ModalInfo>
    </SimpleGrid>
  );
}
