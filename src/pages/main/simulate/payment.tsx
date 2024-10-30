import { AButton } from '@/components/button/AButton';
import { XForm } from '@/components/form/XForm';
import { Transaction } from 'data-design/src/entity/Transaction.entity';
import { TemplateAuth } from '@/template-auth';
import { Box, Flex, ListItem, Text, UnorderedList, useToast } from '@chakra-ui/react';
import axios from 'axios';
import { useState } from 'react';
import { generateGetServerSideProps, WithMerchantPageProps } from '../../../../cookies.util';
import { defaultErrorToastProps, defaultSuccessToastProps } from '@/util';
export const getServerSideProps = generateGetServerSideProps('Simulate Virtual Account');

export default function(props: WithMerchantPageProps) {
  const [payment_value, setPaymentValue] = useState<string>('');
  const [transaction_result, setTransactionResult] = useState<Transaction>();
  const [loading, setLoading] = useState<boolean>(false);
  const [loading_pay, setLoadingPay] = useState<boolean>(false);
  const toast = useToast();

  async function checkTransaction() {
    setLoading(true);
    try {
      setTransactionResult((await axios.get('/sandbox/inquiry-transaction', { params: { payment_value } })).data);
    } catch (err: any) {
      setTransactionResult(undefined)
      if (Array.isArray(err.response.data)) {
        toast({
          render: () => (
            <Flex>
              <Box color='white' p={3} bg='red.500' borderRadius='md'>
                <Flex fontWeight='bold'>
                  Form Validation Error
                </Flex>
                <UnorderedList p={1}>
                  {
                    err.response.data.map((item: any, i: number) => (
                      <ListItem>{item.message}</ListItem>
                    ))
                  }
                </UnorderedList>
              </Box>
            </Flex>
          ),
          ...defaultErrorToastProps
        });
      } else {
        toast({
          description: err.response.data.toString(),
          ...defaultErrorToastProps
        });
      }
    } finally {
      setLoading(false);
    }
  }

  async function simulatePayTransaction(transaction_id: number) {
    setLoadingPay(true);
    try {
      await axios.post('/sandbox/simulate-payments-transaction', { transaction_id });
      toast({
        description: 'Payment Success',
        ...defaultSuccessToastProps
      });
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoadingPay(false);
    }
  }

  return (
    <TemplateAuth
      merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex 
        direction={'column'}
        gap={'12px'}>
        <Text 
          fontSize={'1.9em'}
          fontWeight={900}>
          Payment Simulator
        </Text>
        <Flex 
          borderRadius={'12px'}
          bg={'#FFF'}
          p={'18px'}
          direction={'column'}
          gap={'12px'}>
          <XForm gap={'8px'} forms={[{
            label: 'Virtual Account Number / Identifier Id / External Id',
            key: 'name',
            placeholder: 'Virtual Account Number / Identifier Id / External Id',
            type: 'text',
            value: payment_value,
            onChange(payment_value: string) {
              setPaymentValue(payment_value);
            },
            onKeyDown(e: any) {
              if (e.key === 'Enter') {
                checkTransaction();
              }
            }
          }]} />
          <Text fontSize={'0.9em'} color={'gray.500'} fontWeight={'bold'}>
            Utilize ID REF for API-based Transactions, and External ID for Payments via our Payment Link
          </Text>
          <Flex>
            <AButton 
              isLoading={loading}
              variant={'outline'}
              color={'black'}
              onClick={checkTransaction}
              p={'12px 48px !important'}>
              Check Transaction
            </AButton>
          </Flex>
        </Flex>
        { (typeof transaction_result !== 'undefined') && <Flex 
          borderRadius={'12px'}
          bg={'#FFF'}
          p={'18px'}
          direction={'column'}
          gap={'12px'}>
          <XForm gap={'8px'} forms={[{
            label: 'Amount',
            key: 'name',
            placeholder: 'Amount',
            type: 'number',
            value: transaction_result.amount,
            disabled: true,
            currency: true
          }]} />
          <Flex>
            <AButton 
              isLoading={loading_pay}
              onClick={ () => {
                  simulatePayTransaction(transaction_result.id)
                }
              }
              color={'white'}
              p={'12px 48px !important'}>
              Pay
            </AButton>
          </Flex>
        </Flex> }
      </Flex>
    </TemplateAuth>
  );
}
