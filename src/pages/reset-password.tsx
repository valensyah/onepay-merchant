import { AButton } from "@/components/button/AButton";
import { XForm } from "@/components/form/XForm";
import { StaticBackground } from "@/components/StaticBackground";
import { WhiteBox } from "@/components/white-box/WhiteBox";
import { setup } from "@/csrf";
import { defaultErrorToastProps, defaultSuccessToastProps } from "@/util";
import { Flex, Image, Text, useDisclosure, useToast } from "@chakra-ui/react";
import axios from "axios";
import { useRouter } from "next/router";
import { CSSProperties, ReactNode, useState } from "react";

export const getServerSideProps = setup(async (context: any) => {
  return { props: {} };
});

interface ResetPasswordData {
  token: string
  password: string
}

export default function ResetPasswordPage() {
  const router = useRouter();
  const toast = useToast();
  const [data, setData] = useState<ResetPasswordData>({
    token: router.query.token as string,
    password: ''
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [re_password, setRePassword] = useState<string>('');

  const is_contain_character = data.password.length > 7;
  const is_contain_lowercase = data.password.match(/[a-z]/);
  const is_contain_uppercase = data.password.match(/[A-Z]/);
  const is_contain_number = data.password.match(/[0-9]/);
  const is_contain_specialchar = data.password.match(/[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/);

  const is_match = matchPassword();

  function matchPassword() {
    if (!data.password || !re_password)
    return;
    if (data.password !== re_password) {
      return 'password not match';
    } else {
      return 'password match';
    }
  }

  async function resetPassword() {
    if (!(is_contain_character && is_contain_lowercase && is_contain_uppercase && is_contain_number && is_contain_specialchar)) {
      toast({
        description: 'Please check your password validation',
        ...defaultErrorToastProps
      });
      return;
    }

    if (data.password !== re_password) {
      toast({
        description: 'Password not match',
        ...defaultErrorToastProps
      });
      return;
    }
    
    setLoading(true);
    try {
      await axios.post('/reset-password', data);
      toast({
        description: 'Password berhasil diubah.',
        ...defaultSuccessToastProps
      });
      window.location.href = '/login';
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
    }
  }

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
            <Image 
              src={'/icons/logo.svg'}
              objectFit={'contain'}
              w={'170px'}
              mx={'auto'}
              />
            <Text 
              fontSize={'28px'}
              fontWeight={900}
              mb={'24px'}>
              Create New Password
            </Text>
            <XForm forms={[{
              label: 'New Password',
              key: 'password',
              placeholder: 'Password',
              type: 'password',
              value: data.password,
              onChange(password: string) {
                setData({
                  ...data,
                  password
                });
              }
            }]} />
            <Flex width={'100%'} justifyContent={'space-between'}>
              <Flex direction={'column'} fontSize={'12px'}>
                <Flex>
                  <Image
                    h={'18px'}
                    objectFit={'contain'}
                    src={is_contain_character ? '/icons/success-check.svg' : '/icons/failed-check.svg'} mr={1} />
                  <Text color={is_contain_character ? '#000000' : '#808080'}>
                    minimum 8 characters
                  </Text>
                </Flex>
                <Flex>
                  <Image
                    h={'18px'}
                    objectFit={'contain'}
                    src={is_contain_lowercase ? '/icons/success-check.svg' : '/icons/failed-check.svg'} mr={1} />
                  <Text color={is_contain_lowercase ? '#000000' : '#808080'}>
                    minimal 1 lowercase
                  </Text>
                </Flex>
                <Flex>
                  <Image
                    h={'18px'}
                    objectFit={'contain'}
                    src={is_contain_uppercase ? '/icons/success-check.svg' : '/icons/failed-check.svg'} mr={1} />
                  <Text color={is_contain_uppercase ? '#000000' : '#808080'}>
                    minimal 1 uppercase
                  </Text>
                </Flex>
              </Flex>
              <Flex direction={'column'} fontSize={'12px'}>
                <Flex>
                  <Image
                    h={'18px'}
                    objectFit={'contain'}
                    src={is_contain_number ? '/icons/success-check.svg' : '/icons/failed-check.svg'} mr={1} />
                  <Text color={is_contain_number ? '#000000' : '#808080'}>
                    minimal 1 number
                  </Text>
                </Flex>
                <Flex>
                  <Image
                    h={'18px'}
                    objectFit={'contain'}
                    src={is_contain_specialchar ? '/icons/success-check.svg' : '/icons/failed-check.svg'} mr={1} />
                  <Text color={is_contain_specialchar ? '#000000' : '#808080'}>
                    minimal 1 symbol/character
                  </Text>
                </Flex>
              </Flex>
            </Flex>
            <XForm forms={[{
              label: 'Confirm Password',
              key: 're_password',
              placeholder: 'Repeat Password',
              type: 'password',
              value: re_password,
              onChange: setRePassword
            }]}/>
            <Text width={'100%'} fontSize={'12px'}>
            {is_match}
            </Text>
            <AButton 
              isLoading={loading}
              w={'100%'}
              mt={'24px'}
              onClick={resetPassword}
              color={'white'}
              bg={'#2394E5'}
              _hover={{
                bg: '#0161A5',
              }}
              borderRadius={'8px'}>
              Change Password
            </AButton>
            <AButton 
              w={'100%'}
              mt={'12px'}
              onClick={() => router.push('/forgot-password')}
              variant="outline"
              color={'#2394E5'}
              borderColor={'#2394E5'}
              _hover={{
                bg: '#E6F4FF',
              }}
              borderRadius={'8px'}>
              Back to Forgot Password page
            </AButton>
          </Flex>
        </WhiteBox>
      </Flex>
    </StaticBackground>
  );
}
