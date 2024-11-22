import {
  VStack,
  Text,
  PinInput,
  PinInputField,
  HStack,
  Link,
  Flex
} from '@chakra-ui/react'
import { useState } from 'react'
import { AButton } from '../button/AButton'

interface OtpVerificationProps {
  onVerify: (otp: string) => void,
  handleResend: () => void,
  otpInvalid: boolean
}

const OtpVerification = ({ onVerify, otpInvalid, handleResend }: OtpVerificationProps) => {
  const [otp, setOtp] = useState('')

  const handleComplete = (value: string) => {
    setOtp(value)
  }

  return (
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
            <Link color="red.500" onClick={() => handleResend()}>
              Resend
            </Link>
          </Text>
        </Flex>
        <AButton colorScheme="red" borderRadius={'58px'} px={'40px'} onClick={() => onVerify(otp)}>
          Verification
        </AButton>
      </Flex>
    </Flex>
  )
}

export default OtpVerification