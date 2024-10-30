import {currencyFormatter} from '@/components/input-number';
import {Pagination} from '@/components/pagination/Pagination';
import {XTable} from '@/components/table/XTable';
import {Disbursement} from '../../../../data-design/src/entity/Disbursement.entity';
import {TemplateAuth} from '@/template-auth';
import {defaultErrorToastProps, IPagination} from '@/util';
import {Flex, Text, useToast} from '@chakra-ui/react';
import axios from 'axios';
import moment from 'moment';
import {useEffect, useState} from 'react';
import {generateGetServerSideProps, WithMerchantPageProps} from '../../../../cookies.util';
import {Back} from "@/components/back/back";
import {useRouter} from "next/router";
import {Transaction} from "../../../../data-design/src/entity/Transaction.entity";

export const getServerSideProps = generateGetServerSideProps('Settlement');

export default function (props: WithMerchantPageProps) {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const [list_disbursement, setListDisbursement] = useState<IPagination<Disbursement>>({
    total: 0,
    data: []
  });
  const {id} = router.query;
  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(10);
  const total_page = Math.ceil(list_disbursement.total / limit);
  const toast = useToast();


  async function getListDisbursement() {
    setLoading(true);
    try {
      setListDisbursement((await axios.get(`/disbursement/${id}`, {
        params: {
          limit,
          offset: page * limit,
        }
      })).data);
      console.log(list_disbursement);
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
      console.log(list_disbursement);
    }
  }

  useEffect(() => {
    getListDisbursement();
  }, [page, limit]);

  return (
    <TemplateAuth
      merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex
        direction={'column'}
        gap={'12px'}>
        <Back href={'/main/settlement-report'}/>
        <Flex
          direction={'column'}
          gap={'20px'}>
          <Text
            fontSize={'1.9em'}
            fontWeight={900}>
            Settlement Detail
          </Text>
          <Flex
            borderRadius={'12px'}
            bg={'#FFF'}
            p={'18px'}
            direction={'column'}
            gap={'12px'}>
            <XTable loading={loading} data={{
              header: [{
                label: 'Transaction Number',
                key: 'id'
              }, {
                label: 'Data Created',
                key: 'created_at',
                renderValue(row: Transaction) {
                  // return settlement_done or null when data is not settled
                  return row.created_at ? moment(row.created_at).format('YYYY-MM-DD HH:mm') : null
                }
              }, {
                label: 'Payment Type',
                key: 'payment_type',
                renderValue(row: Transaction) {
                  let method;

                  if (row.type.available_payment_method.group === 'Virtual Account') {
                    method = `${row.type.available_payment_method.name} - ${row.data_virtual_account[0]?.virtual_account_number ?? 'null'}`
                  } else if (row.type.available_payment_method.group === 'QRIS') {
                    method = row.type.available_payment_method.name
                  }
                  return method
                }
              }, {
                label: 'Fee',
                key: 'fee_final',
                renderValue(row: Transaction) {
                  return currencyFormatter.format(row.fee_final)
                }
              }, {
                label: 'Additional Fee',
                key: 'aditional_fee_final',
                renderValue(row: Transaction) {
                  return currencyFormatter.format(row.aditional_fee_final)
                }
              }, {
                label: 'Amount',
                key: 'amount',
                renderValue(row: Transaction) {
                  return currencyFormatter.format(row.amount)
                }
              },],
              data: list_disbursement.data
            }}/>
            <Pagination
              page={page}
              numberOfPages={total_page}
              limit={limit}
              onLimitChange={setLimit}
              onPageChange={setPage}/>
          </Flex>
        </Flex>
      </Flex>
    </TemplateAuth>
  );
}
