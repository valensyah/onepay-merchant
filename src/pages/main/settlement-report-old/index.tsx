import {AButton} from '@/components/button/AButton';
import {XForm} from '@/components/form/XForm';
import {currencyFormatter} from '@/components/input-number';
import {Pagination} from '@/components/pagination/Pagination';
import {XTable} from '@/components/table/XTable';
import {Disbursement} from '../../../../data-design/src/entity/Disbursement.entity';
import {TemplateAuth} from '@/template-auth';
import {defaultErrorToastProps, IPagination, IPaginationDisbursement, openExcelBuffer} from '@/util';
import {Flex, Image, Skeleton, Text, useToast} from '@chakra-ui/react';
import axios from 'axios';
import moment from 'moment';
import {useEffect, useState} from 'react';
import {generateGetServerSideProps, WithMerchantPageProps} from '../../../../cookies.util';
import {Settlement} from '../../../../data-design/src/entity/Settlement.entity';
import {ViewIcon} from '@chakra-ui/icons';

export const getServerSideProps = generateGetServerSideProps('Settlement');

export default function (props: WithMerchantPageProps) {
  const [loading_settlement_amount, setLoadingSettlementAmount] = useState<boolean>(false);
  const [loading_download, setLoadingDownload] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [settlement_amount, setSettlementAmount] = useState<number>(0);
  const [list_disbursement, setListDisbursement] = useState<IPaginationDisbursement<Disbursement>>({
    total: 0,
    data: [],
    total_amount: 0,
  });
  const [ref_id, setRefId] = useState<number>('' as any);
  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(10);
  const total_page = Math.ceil(list_disbursement.total / limit);
  const toast = useToast();

  interface ExtendedDisbursement extends Disbursement {
    settle_date?: Date;
    settlement_done?: Date;
    total_transaction_fee?: Number;
    additional_fee_final?: Number;
    ammount_Transaction?: Number;
  }


  async function getSettlementAmount() {
    setLoadingSettlementAmount(true);
    try {
      setSettlementAmount((await axios.get('/settlement-amount')).data);
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoadingSettlementAmount(false);
    }
  }

  async function getListDisbursement() {
    setLoading(true);
    try {
      setListDisbursement((await axios.get('/disbursement', {
        params: {
          limit,
          offset: page * limit,
          ref_id
        }
      })).data);

    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
    }
  }

  async function downloadListDisbursement() {
    setLoadingDownload(true);
    try {
      const data = (await axios.get('/disbursement/export',
        {
          params: {
            limit,
            offset: page * limit,
            ref_id
          },
          responseType: 'arraybuffer'
        })).data;
      openExcelBuffer(data, `Settlement Report List ${moment().toISOString()}`);
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoadingDownload(false);
    }
  }

  useEffect(() => {
    getListDisbursement();
    getSettlementAmount();
  }, [page, limit]);

  return (
    <TemplateAuth
      merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex
        direction={'column'}
        gap={'12px'}>
        <Text
          fontSize={'1.9em'}
          fontWeight={900}>
          Settlement Report
        </Text>
        <Flex
          borderRadius={'12px'}
          bg={'#FFF'}
          p={'24px 24px'}
          justify={'space-between'}
          alignItems={'center'}>
          <Flex
            gap={'24px'}>
            <Image
              src={'/icons/image-wallet.svg'}
              opacity={4}/>
            <Flex direction={'column'}>
              <Text fontSize={'.9em'}>
                Total Incoming Amount
              </Text>
              <Skeleton isLoaded={!loading_settlement_amount}>
                <Text
                  fontSize={'24px'}
                  fontWeight={700}>
                  {currencyFormatter.format(list_disbursement.total_amount)}
                </Text>
              </Skeleton>
            </Flex>
          </Flex>
          {/* <Flex gap={'12px'}>
            <AButton
              leftIcon={<Image h={'22px'} objectFit={'contain'} src={'/icons/icon-add.svg'} />}
              p={'12px 36px !important'}>
              Top Up
            </AButton>
            <AButton
              bg={'#272727 !important'}
              color={'#FCFCFC'}
              leftIcon={<Image h={'22px'} objectFit={'contain'} src={'/icons/icon-withdraw.svg'} />}
              p={'12px 36px !important'}>
              Withdrawal
            </AButton>
          </Flex> */}
        </Flex>
        <Flex
          borderRadius={'12px'}
          bg={'#FFF'}
          p={'18px'}
          alignItems={'center'}
          justify={'space-between'}>
          <Flex
            position={'relative'}
            alignItems={'center'}
            minW={'320px'}>
            <Image
              left={'16px'}
              position={'absolute'}
              src={'/icons/icon-search.svg'}/>
            <XForm forms={[{
              type: 'text',
              key: 'search',
              placeholder: 'Search Ref ID',
              value: String(ref_id),
              onChange(val: string) {
                setRefId(!val || isNaN(val as any) ? '' as any : parseInt(val))
              },
              onKeyDown(e) {
                if (e.key === 'Enter') {
                  setPage(0);
                  getListDisbursement();
                  getSettlementAmount();
                }
              },
              style: {
                paddingLeft: 52
              }
            }]}/>
          </Flex>
          <AButton
            borderRadius={10}
            onClick={downloadListDisbursement}
            isLoading={loading_download}
            leftIcon={<Image src={'/icons/icon-export.svg'}/>}
            color={'white'}
            bgColor={'#E70000'}
            _hover={{
              bg: '#0161A5',
            }}>
            Export
          </AButton>
        </Flex>
        <Flex
          borderRadius={'12px'}
          bg={'#FFF'}
          p={'18px'}
          direction={'column'}
          gap={'12px'}>
          <XTable loading={loading} data={{
            header: [{
              label: 'Ref ID',
              key: 'id'
            }, {
              label: 'Settlement Date',
              key: 'created_at',
              renderValue(row: ExtendedDisbursement) {
                return moment(row.settle_date).format('YYYY-MM-DD HH:mm')
              }
            }, {
              label: 'Settlement Done',
              key: 'updated_at',
              renderValue(row: ExtendedDisbursement) {
                // return settlement_done or null when data is not settled
                return row.settlement_done ? moment(row.settlement_done).format('YYYY-MM-DD HH:mm') : 'Processing'
              }
            }, {
              label: 'Receiver Bank',
              key: 'bank_name',
              renderValue(row: Disbursement) {
                return `${row.bank_name || null} `;
              }
            }, {
              label: 'Account Number',
              key: 'bank_account_number',
              renderValue(row: Disbursement) {
                return `${row.bank_account_number || null}`;
              }
            }, {
              label: 'Amount',
              key: 'amount',
              renderValue(row: ExtendedDisbursement) {
                return currencyFormatter.format(Number(row.ammount_Transaction));
              }
            }, {
              label: 'Fee',
              key: 'disbursement_fee_final',
              renderValue(row: ExtendedDisbursement) {
                return `${currencyFormatter.format(Number(row.total_transaction_fee))}`
              }
            }, {
              label: 'Additional Fee',
              key: 'disbursement_fee_final',
              renderValue(row: ExtendedDisbursement) {
                // @ts-ignore
                return `${currencyFormatter.format(row.additional_fee_final)}`
              }
            }, {
              label: 'Bank Transfer Fee',
              key: 'disbursement_fee',
              renderValue(row: Disbursement) {
                return `${currencyFormatter.format(row.disbursement_fee)}`
              }
            }, {
              label: 'Net Amount',
              key: 'net_amount',
              // sisa uang atau total semua fee
              renderValue(row: ExtendedDisbursement) {
                // @ts-ignore
                const netAmount = (Number(row.ammount_Transaction) - (Number(row.total_transaction_fee)+ Number(row.additional_fee_final) + Number(row.disbursement_fee)));
                return `${currencyFormatter.format(netAmount)}`
              }
            }, {
              label: 'Status',
              key: 'status'
            }, {
              label: 'Action',
              key: 'action',
              renderValue(row: Disbursement) {
                return (
                  <ViewIcon
                    boxSize={6}
                    color={'red'}
                    cursor="pointer"
                    onClick={() => {
                      window.open(`/main/settlement-report/${row.id}`, '_self');
                    }}
                  />
                );
              }
            }],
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
    </TemplateAuth>
  );
}
