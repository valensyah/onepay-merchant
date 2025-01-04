import { BadgeUpgradeAccount } from '@/components/badge-upgrade-account/BadgeUpgradeAccount';
// import DashboardTransactionCard from '@/components/dashboard-transaction-card/DashboardTransactionCard';
import { TemplateAuth } from '@/template-auth';
import { Box, Button, Flex, Image, Portal, Skeleton, SkeletonText, Text, useDisclosure, useToast } from '@chakra-ui/react';
import axios from 'axios';
import { MerchantStatus, MerchantType } from 'data-design/src/entity/Merchant.entity';
import { useEffect, useState } from 'react';
import { generateGetServerSideProps, WithMerchantPageProps, } from '../../../cookies.util';
import { defaultErrorToastProps } from '@/util';
import { currencyFormatter } from '@/components/input-number';
// import { ModalChoosePaymentMethod } from '@/components/finance/modal-choose-payment-method';
import { MerchantTopup } from 'data-design/src/entity/MerchantTopup.entity';
import TotalReportVolume from '@/components/main/total-report-volume-card';
import { useDateRange } from '@/hooks/useDateRange';
import { XInputRangeDate } from '@/components/form/input/XInputRangeDate';
import { DashboardStatsData } from '@/components/main/interface';
import TrafficVolumeTransaction from '@/components/main/traffic-volume-card';
import TotalReportTransaction from '@/components/main/total-report-transaction';
import moment from 'moment';


export const getServerSideProps = generateGetServerSideProps('Dashboard');

export default function (props: WithMerchantPageProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingDashboard, setLoadingDashboard] = useState<boolean>(false);
  const [dashboardData, setDashboardData] = useState<DashboardStatsData | null>(null);
  const [has_onboarding, setHasOnboarding] = useState<MerchantStatus>(
    MerchantStatus.PENDING,
  );
  const [statusOnbardingLoaded, setStatusOnboarding] = useState<boolean>(false);
  const [merchant_balance_transfer, setMerchantBalanceTransfer] = useState<MerchantTopup>(null as any);
  const [va, setVa] = useState(null);
  const { range_date, setRangeDate } = useDateRange();

  const toast = useToast();

  const bgProps = {
    background: 'url(/balance-bg.png) center/cover no-repeat',
    width: '415px',
    height: '242px',
    textAlign: 'center',
    alignItems: 'flex-start',
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'column',
    rounded: '2xl',
    // borderRadius: '24'
  };


  async function getDashboardStatsData() {
    setLoadingDashboard(true);
    try {
      const dashboradResponse = await axios.get<DashboardStatsData>('/transaction/main', {
        params: {
          start_date: moment(range_date[0]).format('YYYY-MM-DD'),
          end_date: moment(range_date[1]).format('YYYY-MM-DD'),
        },
      });
      setDashboardData(dashboradResponse.data);
    } catch (error: any) {
      toast({
        description: error.response?.data?.message ?? 'Failed to get dashboard data',
        ...defaultErrorToastProps
      });
    } finally {
      setLoadingDashboard(false);
    }
  }


  async function init() {
    setLoading(true);
    setStatusOnboarding(false);
    try {
      setHasOnboarding((await axios.get('/has-onboarding')).data);
    } catch (err: any) {
      console.log(err);
    } finally {
      setLoading(false);
      setStatusOnboarding(true);
    }
  }
  // const sampleData = Array.from({ length: 30 }, (_, i) => ({
  //   date: i + 1,
  //   value_cash_in: Math.floor(Math.random() * 1000000),
  //   value_cash_out: Math.floor(Math.random() * 1000000),
  // }));

  const dailyStats = dashboardData?.dailyTrxResults.map((item) => ({
    date: item.date,
    value_cash_in: item.value_cash_in,
    value_cash_out: item.value_cash_out,
  })); 

  console.log("dailyStats" , dailyStats);

  useEffect(() => {
    init();
    getDashboardStatsData();
  }, []);

  useEffect(()=> {
    getDashboardStatsData();
  }, [range_date]);


  return (
    <TemplateAuth merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex direction={'column'} gap={'36px'}>
        {has_onboarding !== MerchantStatus.VERIFIED &&
          statusOnbardingLoaded === true && (
            <Skeleton isLoaded={!loading}>
              <BadgeUpgradeAccount
                merchant={props.merchant}
                hasOnboarding={has_onboarding}
              />
            </Skeleton>
          )}
        <Flex justifyContent={'space-between'}>
          <Text fontSize={{ base: '1em', md: '1.9em' }} fontWeight={900}>
            Welcome, {props.merchant.name}
          </Text>
          <XInputRangeDate
            dates={range_date}
            key='date-range'
            type='range-date'
            onDateChange={(date) => {
              setRangeDate(date);
            }}
            style={{
              backgroundColor: 'white',
              borderRadius: '16px',
            }}
          />
        </Flex>

        <Flex
          alignItems={'start'}
          gap={'16px'}
          direction={{ base: 'column', md: 'row' }}
          wrap={'wrap'}
        >
          {/* Balance Saldo Only On Production */}
          {props.merchant.type === 'PRODUCTION' && (
            <Box
              w={'auto'}
              borderRadius={10}
              bgColor={'#fff'}
              bgSize={'revert-layer'}
              bgRepeat={'no-repeat'}
              bgPosition={'center'}
              shadow={'lg'}
              position={'relative'}
              minW={{
                base: '100%',
                md: '30%',
              }}
              minH={"155px"}
            >
              <Image
                src="/finance_card_bottom_left_blue.svg"
                position={'absolute'}
                bottom={0}
                left={0}
              />
              <Image
                src="/finance_card_bottom_right_blue.svg"
                position={'absolute'}
                bottom={0}
                right={0}
              />
              <Flex px={'24px'} py={'16px'} direction={'column'} gap={'30px'}>
                <Flex direction={'column'} gap={'10px'}>
                  <Flex alignItems={'center'} gap={'10px'}>
                    <Text
                      size={'17px'}
                      fontWeight={400}
                      textColor={'#7E8587'}
                    >
                      Available Balance
                    </Text>
                    <Image src='/icons/icon-info.svg' w={'16px'} h={'16px'}></Image>
                  </Flex>
                  <SkeletonText
                    fontSize={'26px'}
                    fontWeight={700}
                    color="#2D3748"
                    isLoaded={!loading}
                  >
                    {currencyFormatter.format(dashboardData?.merchant_balance?.balance ?? 0)}
                  </SkeletonText>
                </Flex>
                {/* <Flex direction={'row'} gap={'20px'}>
                  <Image
                    src={`/logos/${merchant_balance_transfer?.assign_payment_method?.channel?.photo_file_name?.toLowerCase()}`}
                    width={'40px'}
                  />
                  <Text
                    color="#555770"
                    fontSize="17px"
                    fontWeight={600}
                  >
                    {merchant_balance_transfer?.virtual_account ?? 'NO VA'}
                  </Text>
                </Flex> */}
              </Flex>
            </Box>
          )}
          <TotalReportVolume stats={dashboardData} />
          <TrafficVolumeTransaction
            startDate={range_date[0]}
            endDate={range_date[1]}
            data={dailyStats ?? []}
          />
          <TotalReportTransaction data={dashboardData} startDate={range_date[0]} endDate={range_date[1]} />
        </Flex>
      </Flex>
    </TemplateAuth>
  );
}