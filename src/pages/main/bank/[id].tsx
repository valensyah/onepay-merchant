import { AButton } from '@/components/button/AButton';
import { XForm } from '@/components/form/XForm';
import { BankAccount } from 'data-design/src/entity/BankAccount.entity';
import { TemplateAuth } from '@/template-auth';
import { Box, Flex, Image, Link, Text, useToast } from '@chakra-ui/react';
import axios from 'axios';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { generateGetServerSideProps, WithMerchantPageProps } from '../../../../cookies.util';
import { defaultErrorToastProps, defaultSuccessToastProps } from '@/util';
export const getServerSideProps = generateGetServerSideProps('Detail Bank');

export namespace BankAccountUpdateDTO {
  export interface BankAccountUpdateRequestData {
    bank_name: string
    bank_branch: string
    bank_account_number: string
    bank_account_name: string
  }
}

export default function(props: WithMerchantPageProps) {
  const router = useRouter();
  const { id } = router.query;
  const [bank_account, setBankAccount] = useState<BankAccountUpdateDTO.BankAccountUpdateRequestData>({
    bank_name: '',
    bank_branch: '',
    bank_account_number: '',
    bank_account_name: '',
  });
  const [loading, setLoading] = useState<boolean>(false);
  const toast = useToast();

  async function init() {
    setLoading(true);
    try {
      const bank_account: BankAccount = (await axios.get(`/bank-account/${id}`)).data;
      setBankAccount({
        bank_name: bank_account.bank_name,
        bank_branch: bank_account.bank_branch,
        bank_account_number: bank_account.bank_account_number,
        bank_account_name: bank_account.bank_account_name
      });
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
    }
  }

  async function updateBankAccount() {
    setLoading(true);
    try {
      await axios.put(`/bank-account/${id}`, bank_account);
      toast({
        description: 'Berhasil',
        ...defaultSuccessToastProps
      });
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
    init();
  }, []);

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
            Update Bank Account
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
              onClick={updateBankAccount}>
              Simpan
            </AButton>
          </Flex>
        </Flex>
      </Flex>
    </TemplateAuth>
  );
}
