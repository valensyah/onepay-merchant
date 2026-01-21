import { TemplateAuth } from '@/template-auth';
import {
  generateGetServerSideProps,
  WithMerchantPageProps,
} from '../../../../cookies.util';
import {
  Box,
  Flex,
  SkeletonText,
  Text,
  Image,
  Button,
  useToast,
} from '@chakra-ui/react';
import { formatRupiah } from '@/components/input-number';
import { useEffect, useState } from 'react';
import { ShadowContainer } from '@/components/shadow-container/ShadowContainer';
import { TabGeneral } from '@/components/tab-general/TabGeneral';
import { TopUpHistoryTable } from '@/components/finance/top-up-history-table';
import { TransferHistoryTable } from '@/components/finance/transfer-history-table';
import { defaultErrorToastProps } from '@/util';
import { MerchantTopup } from 'data-design/src/entity/MerchantTopup.entity';
import axios from 'axios';
import moment from 'moment';
import { DashboardStatsData } from '@/components/main/interface';

export const getServerSideProps = generateGetServerSideProps('Finance');

enum FinanceTabType {
  TOP_UP = 'TOP_UP',
  TRANSFER = 'TRANSFER',
}

export default function (props: WithMerchantPageProps) {
  const [active_tab, setActiveTab] = useState<FinanceTabType>(
    FinanceTabType.TRANSFER,
  );
  const [range_date, setRangeDate] = useState<Date[]>([
    moment().startOf('month').toDate(),
    moment().endOf('month').toDate(),
  ]);    
  const [isLoadingStats, setIsLoadingStats] = useState<boolean>(false);
  const [dashboardData, setDashboardData] = useState<DashboardStatsData | null>(null);
  const [merchant_balance_transfer, setMerchantBalanceTransfer] =
    useState<MerchantTopup>(null as any);
  const [bank_code, setBankCode] = useState(null);
  const [loading, setLoading] = useState<boolean>(false);
  const toast = useToast();

  async function getStatsData() {
    setIsLoadingStats(true);
    try {
      const dashboradResponse = await axios.get<DashboardStatsData>('/transaction/main', {
        params: {
          start_date: moment(range_date[0]).format("YYYY-MM-DD"),
          end_date: moment(range_date[1]).format("YYYY-MM-DD"),
        },
      });
      setDashboardData(dashboradResponse.data);
    } catch (error: any) {
      toast({
        description: error.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setIsLoadingStats(false);
    }
  }
  async function getMerchantBalanceTransfer() {
    setLoading(true);

    try {
      setMerchantBalanceTransfer(
        (await axios.get('/finance/merchant-balance-transfer')).data,
      );
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps,
      });
    } finally {
      setLoading(false);
    }
  }

  function openPostman() {
    window.open(process.env.POSTMAN_DOCUMENTATION, '_blank');
  }

  function handleEmitFilter(range_date: Date[]) {
    setRangeDate(range_date);
  }

  useEffect(() => {
    getMerchantBalanceTransfer();
  }, []);

  useEffect(() => {
    getStatsData();
  }, [range_date]);

  return (
    <TemplateAuth merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex direction={'row'} gap={'12px'}>
        <Text fontSize={'1.9em'} fontWeight={900} flex={1}>
          Send & Top Up Money
        </Text>
        {/* API Documentation Transfer */}
        <Button
          w={'auto'}
          p={'14px'}
          borderRadius={10}
          bgColor={'#2394E5'}
          bgSize={'revert-layer'}
          bgRepeat={'no-repeat'}
          bgPosition={'center'}
          shadow={'lg'}
          _hover={{
            bg: '#AA0000',
          }}
          onClick={openPostman}
        >
          <Flex mx={'auto'}>
            <Box mx={'auto'}>
              <Flex mx={'auto'}>
                <Image
                  my={'auto'}
                  mr={'20px'}
                  src="/finance_api_documentation.svg"
                  width={'22px'}
                />
                <Text
                  size={'12px'}
                  fontWeight={'600'}
                  my={'auto'}
                  textColor={'white'}
                >
                  API Documentation Transfer
                </Text>
              </Flex>
            </Box>
          </Flex>
        </Button>
      </Flex>
      <Flex gap={'26px'} direction={'row'} my={'35px'}>
        {/* Balance */}
        <Box
          w={'auto'}
          borderRadius={10}
          bgColor={'#fff'}
          bgSize={'revert-layer'}
          bgRepeat={'no-repeat'}
          bgPosition={'center'}
          shadow={'lg'}
          position={'relative'}
          minWidth={'413px'}
        >
          <Image
            src="/finance_card_top_right.svg"
            position={'absolute'}
            top={0}
            right={0}
            borderEndRadius={'10px'}
          />
          <Flex px={'24px'} py={'16px'} direction={'column'} gap={'22px'}>
            {/* Title and value */}
            <Flex direction={'column'}>
              <Text
                size={'17px'}
                fontWeight={400}
                textColor={'#7E8587'}
              >
                Balance Saldo
              </Text>
              {/* Amount */}
              <SkeletonText
                fontSize={'26px'}
                fontWeight={700}
                color="#2D3748"
                isLoaded={!loading}
              >
                {merchant_balance_transfer === null
                  ? formatRupiah(0)
                  : `${formatRupiah(Number(merchant_balance_transfer?.balance))}`
                }
              </SkeletonText>
            </Flex>
            <Flex direction={'row'} gap={'20px'} visibility={'hidden'}>
              <Image
                src={`/logos/${merchant_balance_transfer?.assign_payment_method?.channel?.photo_file_name?.toLowerCase()}`}
                width={'40px'}
              />
              <Flex direction={'column'}>
                <Text
                  color="#E53E3E"
                  fontSize="17px"
                  fontWeight={600}
                >
                  {merchant_balance_transfer?.virtual_account ?? 'NO VA'}
                </Text>
                <Text
                  fontSize={'11px'}
                  color="gray.500"
                >
                  Fee admin {merchant_balance_transfer?.topup_fee ?? 'No Fee'}
                </Text>
              </Flex>
            </Flex>
          </Flex>
        </Box>
        {isLoadingStats ? (
          <></>
        ):(
          <Box
          w={'auto'}
          borderRadius={10}
          bgColor={'#fff'}
          bgSize={'revert-layer'}
          bgRepeat={'no-repeat'}
          bgPosition={'center'}
          shadow={'lg'}
          position={'relative'}
          minWidth={'413px'}
          overflow={'hidden'}
        >
          <Image
            src="/finance_card_bottom_right.svg"
            position={'absolute'}
            bottom={0}
            right={0}
            borderRadius={'10px'}
          />
          <Flex px={'16px'} py={'24px'} direction={'column'} gap={'16px'}>
            {/* Title and value */}
            <Flex direction={'column'}>
              <Flex direction={'row'} justifyContent={'space-between'}>
                <Text size={'17px'} fontWeight={400} textColor={'#7E8587'}>
                  Total Volume Success Transfer
                </Text>
                <Box
                  w={'28px'}
                  h={'28px'}
                  bgColor={'#E700000D'}
                  borderRadius={'50%'}
                  display={'flex'}
                  justifyContent={'center'}
                  alignItems={'center'}
                >
                  <Image
                    src="/icons/icon-export-red.svg"
                    w={'18px'}
                    h={'18px'}
                  />
                </Box>
              </Flex>
              <Text
                fontSize={'11px'}
                color="gray.500"
                fontWeight={400}
              >
                 {moment(range_date[0]).format('DD MMM YYYY') ?? "-"} till {moment(range_date[1]).format('DD MMM YYYY') ?? "-"}
              </Text>
            </Flex>
            {/* Amount */}
            <SkeletonText
              fontSize={'26px'}
              fontWeight={700}
              color="#2D3748"
              isLoaded={!loading}
            >
              {!dashboardData?.send_money?.sum_amount_success 
                ? formatRupiah(0)
                : `${formatRupiah(Number(dashboardData?.send_money.sum_amount_success))}`
              }
            </SkeletonText>
          </Flex>
        </Box>
        )}
      </Flex>
      <ShadowContainer p={0}>
        <Flex direction={'column'} w={'100%'} gap={'12px'}>
          <TabGeneral
            active={active_tab}
            onChange={setActiveTab}
            tabs={[
              // {
              //   label: 'History Topup',
              //   key: FinanceTabType.TOP_UP,
              // },
              {
                label: 'History Transfer',
                key: FinanceTabType.TRANSFER,
              },
            ]}
          />
          {active_tab === FinanceTabType.TOP_UP && <TopUpHistoryTable key={'topup'} onFilterChange={handleEmitFilter} />}
          {active_tab === FinanceTabType.TRANSFER && <TransferHistoryTable key={'tranfer'} onFilterChange={handleEmitFilter} />}
          <br />
        </Flex>
      </ShadowContainer>
    </TemplateAuth>
  );
}
