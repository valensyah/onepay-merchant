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
import TotalReportVolume from '@/components/total-report';
import { useDateRange } from '@/hooks/useDateRange';
import { XInputRangeDate } from '@/components/form/input/XInputRangeDate';

interface DashboardResponse {
  merchant_balance: {
    id: number | null;
    virtual_account: string | null;
    balance: number | null;
    channel_code: string | null;
    channel_name: string | null;
    photo_file_name: string | null;
  };
  transaction: {
    total_paid_amount: number | null;
    count_paid_transaction: number | null;
    total_settled_amount: number | null;
    count_settled_transaction: number | null;
    total_failed_amount: number | null;
    count_failed_transaction: number | null;
    total_unpaid_amount: number | null;
    count_unpaid_transaction: number | null;
  };
  send_money: {
    count_send_money_success: number | null;
    count_send_money_failed: number | null;
    count_send_money_on_process: number | null;
  };
}

export const getServerSideProps = generateGetServerSideProps('Dashboard');

export default function (props: WithMerchantPageProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingDashboard, setLoadingDashboard] = useState<boolean>(false);
  const [dashboardData, setDashboardData] = useState<DashboardResponse | null>(null);
  const [has_onboarding, setHasOnboarding] = useState<MerchantStatus>(
    MerchantStatus.PENDING,
  );
  const [loading_top_up, setLoadingTopUp] = useState<boolean>(false);
  const [bank_code, setBankCode] = useState(null);
  const [statusOnbardingLoaded, setStatusOnboarding] = useState<boolean>(false);
  const [balanceDetails, setBalanceDetails] = useState<{ balance: number, ammountTransaction: number }>({ balance: 0, ammountTransaction: 0 });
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

  async function createDedicatedVA() {
    try {
      await axios.post('/finance/create-dedicated-va', {
        channel_code: bank_code
      })
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoadingTopUp(false);
      getMerchantBalanceTransfer();
    }
  }

  async function getDashboardData() {
    setLoadingDashboard(true);
    try {
      const dashboradResponse = await axios.get<DashboardResponse>('/transaction/main');
      setDashboardData(dashboradResponse.data);
    } catch (error: any) {
      toast({
        description: error.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoadingDashboard(false);
    }
  }

  async function getMerchantBalanceTransfer() {
    setLoading(true);

    try {
      setMerchantBalanceTransfer(
        (
          await axios.get('/finance/merchant-balance-transfer')
        ).data,
      );
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
    }
  }

  async function getBalance() {
    setLoading(true);
    try {
      const response = await axios.get('/transaction-disbursement-balance');
      // Updated based on the backend response.
      let responseData = {
        balance: response.data, // when it's sandbox
        ammountTransaction: response.data // when it's production
      };
      setBalanceDetails(responseData);
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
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

  useEffect(() => {
    getBalance()
    init();
    getMerchantBalanceTransfer();
    getDashboardData();
  }, []);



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
          {/* <Portal>
          {
            <ModalChoosePaymentMethod
              modal={modalPaymentMethod}
              generateVA={createDedicatedVA}
              changeBank={setBankCode}
            />
          }
        </Portal> */}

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
                  src="/finance_card_bottom_left_red.svg"
                  position={'absolute'}
                  bottom={0}
                  left={0}
                />
                <Image
                  src="/finance_card_bottom_right_red.svg"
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
                  <Flex direction={'row'} gap={'20px'}>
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
                  </Flex>
                </Flex>
              </Box>
            )}

            {/* Balance Volume Transaction */}
            {props.merchant.type === 'SANDBOX' && (
              <Box
                w={'auto'}
                p={'32px'}
                borderRadius={10}
                bgColor={'#fff'}
                bgSize={'revert-layer'}
                bgRepeat={'no-repeat'}
                bgPosition={'center'}
                shadow={'lg'}
                position={'relative'}
                minWidth={'30%'}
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
                <Flex mb={'40px'}>
                  <Box>
                    <Text
                      size={'52px'}
                      fontWeight={500}
                      my={'auto'}
                      textColor={'#7E8587'}
                    >
                      Total Volume Transaction Sandbox
                    </Text>
                    <SkeletonText
                      fontSize={'30px'}
                      fontWeight={700}
                      isLoaded={!loading}
                    >
                      {currencyFormatter.format(balanceDetails.balance)}
                    </SkeletonText>
                  </Box>
                </Flex>
              </Box>
            )}
            {props.merchant.type === 'PRODUCTION' && (
              <TotalReportVolume />
            )}
          </Flex>

          <Flex flex={1} direction={'column'}>
            {/* <Flex mb={'16px'}>
            <Text fontSize={'24px'} fontWeight={800}>
              Explore One-Pay
            </Text>
          </Flex> */}
            <Flex gap={'24px'}>
              {/* <DashboardCard
              title={'Payment Link'}
              description={
                'Share a link to your customer to accept money from multiple method'
              }
              buttonLabel={'Create Payment Link'}
              logo={'/icons/icon-purple-invoice.svg'}
              bglogo={'#EBECFE'}
              href={'main/payment-link/add'}
            /> */}
              {/* <DashboardCard
              title={'Bulk Payment Link'}
              description={
                'Make efficient invoicing and optimize operation with bulk Payment Link'
              }
              buttonLabel={'Create Bulk Payment Link'}
              logo={'/icons/icon-pink-paper.svg'}
              bglogo={'#FFECFC'}
            /> */}
              {/* <DashboardCard
              title={'Customize Payment Page'}
              description={
                'Customize your Payment Page by changing logo and color'
              }
              buttonLabel={'Customize'}
              logo={'/icons/icon-green-setting.svg'}
              bglogo={'#EAF9DE'}
            /> */}
            </Flex>
          </Flex>
        </Flex>
    </TemplateAuth>
  );
}