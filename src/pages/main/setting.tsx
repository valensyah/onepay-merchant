import { AButton } from '@/components/button/AButton';
import { XForm } from '@/components/form/XForm';
import { XTable } from '@/components/table/XTable';
import { Bank } from 'data-design/src/entity/Bank.entity';
import { BankAccount } from 'data-design/src/entity/BankAccount.entity';
import { TemplateAuth } from '@/template-auth';
import { Box, Flex, Text, useToast } from '@chakra-ui/react';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { generateGetServerSideProps, WithMerchantPageProps } from '../../../cookies.util';
import { defaultErrorToastProps } from '@/util';
export const getServerSideProps = generateGetServerSideProps('Setting');

export default function(props: WithMerchantPageProps) {
  const [list_bank_account, setListBankAccount] = useState<BankAccount[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const toast = useToast();

  async function init() {
    setLoading(true);
    try {
      setListBankAccount((await axios.get('/bank-account')).data);
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
    }
  }

  async function deleteBankAccount(bank_account: BankAccount) {
    setLoading(true);
    try {
      await axios.delete(`/bank-account/${bank_account.id}`);
      init();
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
        <Text 
          fontSize={'1.9em'}
          fontWeight={900}>
          Setting
        </Text>
        <Flex
          direction={'column'} 
          bg={'#FFF'}
          p={'24px 24px'}
          gap={'8px'}
          borderRadius={12}>
          <Flex 
            mb={'8px'}
            align={'center'}
            justify={'space-between'}>
            <Text 
              fontSize={'1.2em'}
              fontWeight={700}>
              Bank Account
            </Text>
            <AButton onClick={() => window.location.href = '/main/bank'}>
              + Add
            </AButton>
          </Flex>
          <XTable loading={loading} data={{
            header: [{
              label: 'ID',
              key: 'id'
            }, {
              label: 'Bank Name',
              key: 'bank_name'
            }, {
              label: 'Bank Branch',
              key: 'bank_branch'
            }, {
              label: 'Bank Account Number',
              key: 'bank_account_number'
            }, {
              label: 'Bank Account Name',
              key: 'bank_account_name'
            }],
            action: [{
              label: 'Ubah',
              onClick(row: BankAccount) {
                window.location.href = `/main/bank/${row.id}`
              },
            }, {
              label: 'Hapus',
              type: 'danger',
              onClick(row: BankAccount) {
                if (confirm(`Hapus nomor rekening ${row.id}?`)) {
                  deleteBankAccount(row);
                }
              }
            }],
            data: list_bank_account
          }} />
        </Flex>
      </Flex>
    </TemplateAuth>
  );
}
