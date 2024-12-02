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

export const getServerSideProps = generateGetServerSideProps('Dashboard');

export default function (props: WithMerchantPageProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [has_onboarding, setHasOnboarding] = useState<MerchantStatus>(
    MerchantStatus.PENDING,
  );
  const [loading_top_up, setLoadingTopUp] = useState<boolean>(false);
  const [bank_code, setBankCode] = useState(null);
  const [statusOnbardingLoaded, setStatusOnboarding] = useState<boolean>(false);
  const [balanceDetails, setBalanceDetails] = useState<{ balance: number, ammountTransaction: number }>({ balance: 0, ammountTransaction: 0 });
  const [merchant_balance_transfer, setMerchantBalanceTransfer] = useState<MerchantTopup>(null as any);
  const [va, setVa] = useState(null);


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
        <Text fontSize={{ base: '1em', md: '1.9em' }} fontWeight={900}>
          Welcome, {props.merchant.name}
        </Text>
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
        >
          {/* Balance Saldo Only On Production */}
          {props.merchant.type === 'PRODUCTION' && (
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
              flex={1}
              width={'100%'}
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
              <Flex>
                <Box minWidth={'300px'}>
                  <Flex>
                    <Text
                      size={'52px'}
                      fontWeight={500}
                      my={'auto'}
                      textColor={'#7E8587'}
                    >
                      Available Balance
                    </Text>
                  </Flex>
                  <SkeletonText
                    fontSize={'30px'}
                    fontWeight={700}
                    isLoaded={!loading}
                  >
                    {merchant_balance_transfer === null &&
                      currencyFormatter.format(0)}
                    {merchant_balance_transfer !== null &&
                      currencyFormatter.format(
                        Number(merchant_balance_transfer?.balance),
                      )}
                  </SkeletonText>
                  {/* Generate Virtual Account
                  {merchant_balance_transfer === null && (
                    <Button
                      w={'auto'}
                      p={'14px'}
                      mt={'24px'}
                      borderRadius={8}
                      bgColor={'#EC3F3F'}
                      bgSize={'revert-layer'}
                      bgRepeat={'no-repeat'}
                      bgPosition={'center'}
                      shadow={'lg'}
                      _hover={{
                        bg: '#AA0000',
                      }}
                    >
                      <Flex mx={'auto'}>
                        <Box mx={'auto'}>
                          <Flex mx={'auto'}>
                            <Image
                              my={'auto'}
                              mr={'20px'}
                              src="/finance_generate_va.svg"
                              width={'22px'}
                            />
                            <Text
                              size={'12px'}
                              fontWeight={600}
                              my={'auto'}
                              textColor={'white'}
                            >
                              Generate Virtual Account
                            </Text>
                          </Flex>
                        </Box>
                      </Flex>
                    </Button>
                  )} */}
                  {merchant_balance_transfer !== null && (
                    <Flex mt={'24px'} direction={'column'}>
                      {!props.merchant.blocked ? (
                        <Flex direction={'row'}>
                          <Image
                            my={'auto'}
                            mr={'20px'}
                            src={`/logos/${merchant_balance_transfer?.assign_payment_method.channel.photo_file_name}`}
                            width={'52px'}
                          />
                          <Flex direction={'column'}>
                            <Text
                              fontSize={{ base: '14px', md: '20px' }}
                              fontWeight={700}
                              my={'auto'}
                              textColor={'#2394E5'}
                            >
                              {merchant_balance_transfer?.virtual_account}
                            </Text>
                          </Flex>
                        </Flex>
                      ) : (
                        <Flex direction={'row'}>
                          <Flex direction={'column'}>
                            <Text
                              fontSize={{ base: '14px', md: '20px' }}
                              fontWeight={700}
                              my={'auto'}
                              textColor={'#2394E5'}
                            >
                              Merchant Blocked
                            </Text>
                          </Flex>
                        </Flex>
                      )}
                    </Flex>
                  )}
                </Box>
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
              <Flex mb={'64px'}>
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
              flex={1}
              width={'100%'}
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
              <Flex mb={'64px'}>
                <Box>
                  <Text
                    size={'52px'}
                    fontWeight={500}
                    my={'auto'}
                    textColor={'#7E8587'}
                  >
                    Total Volume Transaction settled this Month
                  </Text>
                  <SkeletonText
                    fontSize={'30px'}
                    fontWeight={700}
                    isLoaded={!loading}
                  >
                    {currencyFormatter.format(
                      balanceDetails.ammountTransaction,
                    )}
                  </SkeletonText>
                </Box>
              </Flex>
            </Box>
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
