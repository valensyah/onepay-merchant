import { AButton } from '@/components/button/AButton';
import { XForm } from '@/components/form/XForm';
import { TemplateAuth } from '@/template-auth';
import { defaultErrorToastProps } from '@/util';
import { Box, Flex, Image, Link, Text, useToast } from '@chakra-ui/react';
import axios from 'axios';
import { useState } from 'react';
import { generateGetServerSideProps, WithMerchantPageProps } from '../../../../cookies.util';
export const getServerSideProps = generateGetServerSideProps('Daftar Bank');

export namespace BankAccountCreateDTO {
  export interface BankAccountCreateRequestData {
    bank_name: string
    bank_branch: string
    bank_account_number: string
    bank_account_name: string
  }
}

export default function(props: WithMerchantPageProps) {
  const [bank_account, setBankAccount] = useState<BankAccountCreateDTO.BankAccountCreateRequestData>({
    bank_name: '',
    bank_branch: '',
    bank_account_number: '',
    bank_account_name: '',
  });
  const [loading, setLoading] = useState<boolean>(false);
  const toast = useToast();

  async function createBankAccount() {
    setLoading(true);
    try {
      await axios.post(`/bank-account`, bank_account);
      window.location.href = '/main/setting';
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
    <TemplateAuth
      merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex 
        direction={'column'}
        gap={'12px'}>
        <Flex 
          align={'center'}
          gap={'12px'}>
          <Link onClick={() => window.history.back()}>
            <Image 
              src={'/icons/icon-arrow-down-2.svg'}
              w={'40px'}
              h={'40px'}
              p={'8px'}
              transform={'rotate(90deg)'} />
          </Link>
          <Text 
            fontSize={'1.9em'}
            fontWeight={900}>
            Add Bank Account
          </Text>
        </Flex>
        <Flex
          direction={'column'} 
          bg={'#FFF'}
          p={'24px 24px'}
          gap={'8px'}
          borderRadius={12}>
          <XForm gap={'8px'} forms={[{
            label: 'Bank Name',
            key: 'bank_name',
            placeholder: 'Bank Name',
            type: 'text',
            value: bank_account.bank_name,
            onChange(bank_name: string) {
              setBankAccount({
                ...bank_account,
                bank_name
              });
            }
          }, {
            label: 'Bank Branch',
            key: 'bank_branch',
            placeholder: 'Bank Branch',
            type: 'text',
            value: bank_account.bank_branch,
            onChange(bank_branch: string) {
              setBankAccount({
                ...bank_account,
                bank_branch
              });
            }
          }, {
            label: 'Bank Account Name',
            key: 'bank_account_name',
            placeholder: 'Bank Account Name',
            type: 'text',
            value: bank_account.bank_account_name,
            onChange(bank_account_name: string) {
              setBankAccount({
                ...bank_account,
                bank_account_name
              });
            }
          }, {
            label: 'Bank Account Number',
            key: 'bank_account_number',
            placeholder: 'Bank Account Number',
            type: 'text',
            value: bank_account.bank_account_number,
            onChange(bank_account_number: string) {
              setBankAccount({
                ...bank_account,
                bank_account_number
              });
            }
          }]} />
          <Flex mt={'8px'}>
            <AButton
              isLoading={loading}
              onClick={createBankAccount}>
              Simpan
            </AButton>
          </Flex>
        </Flex>
      </Flex>
    </TemplateAuth>
  );
}
