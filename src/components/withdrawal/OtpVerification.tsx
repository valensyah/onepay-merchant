import {
    Button,
    VStack,
    Text,
    PinInput,
    PinInputField,
    HStack,
    Link
  } from '@chakra-ui/react'
  import { useState } from 'react'
  
  interface OtpVerificationProps {
    onVerify: (otp: string) => void
  }
  
  const OtpVerification = ({ onVerify }: OtpVerificationProps) => {
    const [otp, setOtp] = useState('')
  
    const handleComplete = (value: string) => {
      setOtp(value)
      onVerify(value)
    }
  
    return (
      <VStack spacing={6}>
        <Text fontSize="xl" fontWeight="bold">
          OTP Verification
        </Text>
        
        <Text textAlign="center" color="gray.600">
          Check your email to verify the OTP to continue with the transfer process
        </Text>
  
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
  
        <Text fontSize="sm">
          Didn't receive an email?{' '}
          <Link color="red.500" onClick={() => console.log('Resend OTP')}>
            Resend
          </Link>
        </Text>
      </VStack>
    )
  }
  
  export default OtpVerification