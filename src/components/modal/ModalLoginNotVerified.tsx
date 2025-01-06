import { defaultErrorToastProps } from '@/util';
import { Flex, Link, Text, useToast } from '@chakra-ui/react';
import axios from 'axios';
import { useState } from 'react';
import { AButton } from '../button/AButton';

interface ModalLoginNotVerifiedProps {
  onClose?(): void;
  onCreateNew?(): void;
  email: string
}

export function ModalLoginNotVerified(props: ModalLoginNotVerifiedProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const toast = useToast();


  const resendEmail = async () => {
    setLoading(true);
    try {
      await axios.post('/resend-verify-email', { email: props.email });
      window.location.href = `/email-register-sent?email=${props.email}`;
      if (props.onClose) props.onClose();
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
    <Flex
      direction={'column'}
      textAlign={'center'}
      justifyContent={'space-between'}
      m={'56px'}
    >
      <Flex direction={'column'} mb={'32px'}>
        <Text fontWeight={800} fontSize={'32px'} lineHeight={'42px'} mb={'8px'}>
          Email not Verified
        </Text>
        <Text fontSize={'14px'}>
          Please verify your email address.If you can't find the email
          verification, please check your spam folder.
        </Text>
      </Flex>
      <Flex
        direction={'column'}
        mb={'32px'}
        fontSize={'14px'}
        alignItems={'center'}
      >
        <Text mb={'8px'}>Didn't receive an email?</Text>
        <AButton w={'50%'} onClick={resendEmail}
          color={'white'}
          bg={'#E70000'}
          _hover={{
            bg: '#0161A5',
          }} isLoading={loading}>
          Resend Email
        </AButton>
      </Flex>
      <Flex fontSize={'14px'} justify={'center'}>
        <Text>
          Need help? <Link color={'#0063F7'}>Contact Us</Link>
        </Text>
      </Flex>
    </Flex>
  );
}
