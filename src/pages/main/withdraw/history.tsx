import { XInputRangeDate } from '@/components/form/input/XInputRangeDate';
import { XInputSelect } from '@/components/form/input/XInputSelect';
import { XInputText } from '@/components/form/input/XInputText';
import { formatRupiah } from '@/components/input-number';
import { Pagination } from '@/components/pagination/Pagination';
import { BackgroundColumn, FontColor } from '@/components/table/interface';
import { XTable } from '@/components/table/XTable';
import { TemplateAuth } from '@/template-auth'
import { defaultErrorToastProps } from '@/util';
import { Flex, Text, useToast } from '@chakra-ui/react'
import axios from 'axios';
import { generateGetServerSideProps, WithMerchantPageProps } from 'cookies.util'
import { Type } from 'data-design/src/entity/AssignPaymentMethod.entity';
import { InquiryHistory } from 'data-design/src/entity/InquiryHistory.entity';
import { PaymentResourceDisbursement } from 'data-design/src/entity/PaymentResourceDisbursement.entity';
import { SendMoneyTransaction, SendMoneyTransactionStatus } from 'data-design/src/entity/SendMoneyTransaction.entity';
import { currencyFormatter } from 'data-design/src/util';
import moment from 'moment';
import { use, useEffect, useState } from 'react'
export const getServerSideProps = generateGetServerSideProps('Withdraw');

export default function HistoryInquery(props: WithMerchantPageProps) {
  const toast = useToast();
  const [q, setQ] = useState<string>('');
  const [inquiryHistory, setInquiryHistory] = useState<InquiryHistory[]>([]);
  const [optionsBank, setOptionsBank] = useState<
    { label: string; value: string }[]
  >([]);
  const [queryBank, setQueryBank] = useState<string>('');
  const [range_date, setRangeDate] = useState<Date[]>([
    moment().startOf('month').toDate(),
    moment().endOf('month').toDate(),
  ]);
  const [loading_download, setLoadingDownload] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(10);
  const total_page = Math.ceil(100 / limit);

  const getHistory = async () => {
    try {
      const start_date = moment(range_date[0]).format('YYYY-MM-DD');
      const end_date = moment(range_date[1]).format('YYYY-MM-DD');
      const response = await axios.get('/inquiry-history',{
        params: {
          limit,
          offset: page * limit,
          start_date: moment(range_date[0]).format('YYYY-MM-DD'),

        }
      });
      console.log(response.data);
      setInquiryHistory(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getBankList = async () => {
    try {
      const response = await axios.get('/finance/transfer-list-bank');
      const listBank = response.data.data as PaymentResourceDisbursement[];
      const options = listBank.map((bank) => ({
        label: bank.assign_payment_method.channel.name,
        value: bank.assign_payment_method.channel.channel_code,
      }));
      setOptionsBank(options);
    } catch (err: any) {
      toast({
        description: err.response?.data?.toString() || 'Error fetching balance',
        ...defaultErrorToastProps,
      });
    }
  }
  useEffect(() => {
    getBankList();
  }, []);
  // load history
  useEffect(() => {
    getHistory();
  }, [queryBank, range_date, page, limit]);


  return (
    <TemplateAuth merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex direction={'column'} gap={'12px'}>
        <Text fontSize={'1.9em'} fontWeight={900}>
          History Inquery
        </Text>
        <Flex direction={'column'} gap={'24px'} bg={'white'} p={'40px 16px'}>
          <Flex direction={'row'} justifyContent={'start'} gap={'16px'}>
            <XInputText placeholder='Search name, reff...' key='search' style={{
              paddingTop: '5px',
              paddingBottom: '5px',
              paddingLeft: '36px',
              width: '250px',
              marginRight: '5px',
            }} />
            <XInputSelect 
              placeholder='All Bank Name' 
              options={optionsBank} 
              type='dropdown' 
              key='bank_name' 
              onChange={(value) => setQueryBank(value)}
              value={queryBank}
            />
            <XInputRangeDate type='range-date' key='date' dates={[new Date(), new Date()]} style={{
              paddingRight: '36px',
              width: '250px',
              marginLeft: '5px',
            }} />
            <XInputSelect placeholder='All Source' options={[]} type='dropdown' key='source' />
          </Flex>
          <Flex
            borderRadius={'12px'}
            bg={'#FFF'}
            direction={'column'}
            gap={'12px'}
          >
            <XTable
              data={{
                header: [
                  {
                    label: 'Created At',
                    key: 'created_at',
                    renderValue(row: InquiryHistory) {
                      return moment(row.created_at).format('DD MMMM YYYY HH:mm');
                    },
                  },
                  {
                    label: 'Transaction ID',
                    key: 'id',
                    renderValue(row: InquiryHistory) {
                      return row.id;
                    },
                  },
                  {
                    label: 'Merchant Reff',
                    key: 'merchant_reff',
                    renderValue(row: InquiryHistory) {
                      return row.reff;
                    },
                  },
                  {
                    label: 'Patner Reff',
                    key: 'partner_reff',
                    renderValue(row: SendMoneyTransaction) {
                      return row.partner_reff;
                    },
                  },
                  {
                    label: 'Type',
                    key: 'type',
                    renderValue: (row: SendMoneyTransaction) => {
                      const type = row.pra_disburse?.assign_payment_method?.type;
                      const channel_code =
                        row.pra_disburse?.assign_payment_method?.channel_code;

                      if (type === Type.TRANSFER_VA) {
                        return 'TRANSFER VA';
                      } else if (
                        type === Type.TRANSFER &&
                        [
                          'OVO',
                          'GOPAY',
                          'GOPAYDRIVER',
                          'SHOPEEPAY',
                          'LINKAJA',
                          'DANA',
                          'KASPRO',
                        ].includes(channel_code)
                      ) {
                        return 'TRANSFER EWALLET';
                      } else {
                        return 'TRANSFER BANK';
                      }
                    },
                  },
                  {
                    label: 'A/N',
                    key: 'atas_nama',
                    renderValue(row: InquiryHistory) {
                      return row.customer_name ? row.customer_name : '-';
                    },
                  },
                  {
                    label: 'Amount Transfer',
                    key: 'nominal_transfer',
                    renderValue(row: InquiryHistory) {
                      return formatRupiah(row.amount);
                    },
                  },
                  {
                    label: 'Service Fee',
                    key: 'service_fee',
                    renderValue(row: InquiryHistory) {
                      return formatRupiah(
                        Number(row.fee_final) + Number(row.aditional_fee_final),
                      );
                    },
                  },
                  {
                    label: 'Balance Out',
                    key: 'balance_out',
                    renderValue(row: InquiryHistory) {
                      const amount = Number(row.amount) || 0;
                      const transferFee =
                        Number(row.fee_final) + Number(row.aditional_fee_final) ||
                        0;
                      const balanceOut = amount + transferFee;

                      const redTextStyle = { color: 'red' };

                      return (
                        <span style={redTextStyle}>
                           {formatRupiah(balanceOut)}
                        </span>
                      );
                    },
                  },

                  {
                    label: 'Status',
                    key: 'status',
                    renderValue(row: SendMoneyTransaction) {
                      return row.status;
                    },
                    backgroundColumnCustom: (row: SendMoneyTransaction) => {
                      return row.status === SendMoneyTransactionStatus.SUCCESS
                        ? BackgroundColumn.ACTIVE
                        : BackgroundColumn.DEFAULT;
                    },
                    fontColorCostum: (row: SendMoneyTransaction) => {
                      return row.status === SendMoneyTransactionStatus.SUCCESS
                        ? FontColor.GREEN
                        : FontColor.DEFAULT;
                    },
                    fontWeightCustom: (row: SendMoneyTransaction) => {
                      return row.status === SendMoneyTransactionStatus.SUCCESS
                        ? '700'
                        : '400';
                    },
                  },
                  {
                    label: 'Destination Bank',
                    key: 'payment_channel',
                    renderValue(row: SendMoneyTransaction) {
                      return (
                        row.pra_disburse?.assign_payment_method?.channel?.name.toUpperCase() ||
                        '-'
                      );
                    },
                  },
                  {
                    label: 'Number Account',
                    key: 'account_number',
                    renderValue(row: SendMoneyTransaction) {
                      return row.account_number;
                    },
                  },
                  {
                    label: 'Description',
                    key: 'remark',
                    renderValue(row: SendMoneyTransaction) {
                      return row.remark;
                    },
                  },
                ],
                data: inquiryHistory,
              }}
            />
            <Pagination
              page={page}
              numberOfPages={total_page}
              limit={limit}
              onLimitChange={setLimit}
              onPageChange={setPage}
            />
          </Flex>
        </Flex>
      </Flex>
    </TemplateAuth>
  )
}
