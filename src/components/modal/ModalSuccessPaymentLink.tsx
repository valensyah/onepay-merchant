import { copyTextToClipboard } from '@/util';
import { Button, Flex, Image, Link, Text, useToast } from '@chakra-ui/react';
import { PaymentLink } from 'data-design/src/entity/PaymentLink.entity';
import { useState } from 'react';

interface ModalSuccessPaymentLinkProps {
  data?: PaymentLink;
  onClose?(): void;
  onCreateNew?(): void;
}

interface CopyLink {
  text: string;
  color: string;
}

export function ModalSuccessPaymentLink(props: ModalSuccessPaymentLinkProps) {
  const toast = useToast();
  const [textCopy, setTextCopy] = useState<CopyLink>({
    text: 'Copy Link',
    color: '#005BD4',
  });

  return (
    <Flex direction={'column'} align={'center'} gap={'24px'}>
      <Image
        w={'130px'}
        h={'130px'}
        objectFit={'contain'}
        src={'/icons/success-create-payment-link.svg'}
      />
      <Flex direction={'column'} gap={'4px'} align={'center'}>
        <Text fontSize={'1.5em'} fontWeight={700}>
          Payment Link successfully created
        </Text>
        <Text fontSize={'.8em'}>
          Copy Payment Link below and share to your customer to complete payment
        </Text>
      </Flex>
      <Flex
        border={'1px dashed #A0A3BD'}
        bg={'#F7F7FC'}
        gap={'12px'}
        align={'center'}
        justify={'space-between'}
        w={'100%'}
        fontSize={'.8em'}
        fontWeight={600}
        p={'12px 18px'}
      >
        <Flex direction={'column'} flex={1}>
          <Text>Payment Link</Text>
          <Link
            color={'#005BD4'}
            target={'_blank'}
            href={
              process.env.NEXT_PUBLIC_PAYMENT_BASE_URL +
              '?h=' +
              props.data?.hash
            }
          >
            {process.env.NEXT_PUBLIC_PAYMENT_BASE_URL +
              '?h=' +
              props.data?.hash}
          </Link>
        </Flex>
        <Flex>
          <Text
            color={textCopy.color}
            cursor={'pointer'}
            onClick={() => {
              copyTextToClipboard(
                process.env.NEXT_PUBLIC_PAYMENT_BASE_URL +
                  '?h=' +
                  props.data?.hash,
              );
              setTextCopy({
                text: 'Copied!',
                color: '#7A7575',
              });
              toast({
                title: 'Link copied successfully!',
                status: 'success',
                duration: 2000,
                isClosable: true,
                position: 'top',
              });
              setTimeout(() => {
                setTextCopy({
                  text: 'Copy Link',
                  color: '#005BD4',
                });
              }, 1 * 1000);
            }}
          >
            {textCopy.text}
          </Text>
        </Flex>
      </Flex>
      <Flex gap={'12px'} align={'center'} w={'100%'}>
        <Button
          flex={1}
          borderRadius={999}
          border={'solid 1px #E70000'}
          bg={'transparent'}
          color={'#E70000'}
          onClick={props.onClose}
        >
          Close
        </Button>
        <Button
          flex={1}
          borderRadius={999}
          border={'solid 1px #E70000'}
          bg={'#E70000'}
          _hover={{
            bg: '##0161A5',
          }}
          color={'white'}
          onClick={props.onCreateNew}
        >
          Create Another
        </Button>
      </Flex>
    </Flex>
  );
}
