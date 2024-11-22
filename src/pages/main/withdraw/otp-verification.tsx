import { AButton } from '@/components/button/AButton';
import { TemplateAuth } from '@/template-auth';
import { Flex, HStack, PinInput, PinInputField, Text } from '@chakra-ui/react';
import { generateGetServerSideProps, WithMerchantPageProps } from 'cookies.util';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
export const getServerSideProps = generateGetServerSideProps('Withdraw');


export default function OtpVerifictaion(props: WithMerchantPageProps) {
  
  const [otp, setOtp] = useState('');
  const [otpInvalid, setOtpInvalid] = useState<boolean>(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    otp: '',
    otp_token: '',
    token: '',
    email: '',
  });

  useEffect(() => {
    setFormData({
      otp: '',
      otp_token: router.query.otp_token as string,
      token: router.query.token as string,
      email: router.query.email as string,
    });
  }, [router.query]);

  const handleComplete = (value: string) => {
    setOtp(value);
    console.log(value);
    console.log(router.query);
  };

  return (
    <TemplateAuth merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex direction={'column'} gap={'12px'}>
        <Text fontSize={'1.9em'} fontWeight={900}>
          Withdraw Balance
        </Text>
        <Flex
          borderRadius={'12px'}
          bg={'#FFF'}
          p={'20px 40px'}
          direction={'column'}
          gap={'18px'}
          w={'100%'}
        >
          <Flex gap={'60px'} direction={'column'} align={'center'}>
            <Flex direction={'column'} align={'center'} gap={'10px'}>
              <Text fontSize="xl" fontWeight="bold" color={'#E70000'}>
                OTP Verification
              </Text>

              <Text textAlign="center" color="gray.600">
                Check your email to verify the OTP to continue with the transfer process
              </Text>
            </Flex>

            <Flex direction={'column'} align={'center'} gap={'10px'}>
              <HStack>
                <PinInput otp onComplete={handleComplete}>
                  <PinInputField />
                  <PinInputField />
                  <PinInputField />
                  <PinInputField />
                  <PinInputField />
                  <PinInputField />
                </PinInput>
              </HStack>

              {otpInvalid && (
                <Text color="red.500" fontSize="sm">
                  *OTP is invalid
                </Text>
              )}

              <Text fontSize="sm">
                Didn't receive an email?{' '}
                <Text color="red.500" onClick={() => console.log("Resend")}>
                  Resend
                </Text>
              </Text>
            </Flex>
            <AButton colorScheme="red" borderRadius={'58px'} px={'40px'} onClick={() => {
              console.log(formData)
            }}>
              Verification
            </AButton>
          </Flex>
        </Flex>
      </Flex>
    </TemplateAuth>
  )
}
