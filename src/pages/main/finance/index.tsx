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
import { currencyFormatter } from '@/components/input-number';
import { useEffect, useState } from 'react';
import { ShadowContainer } from '@/components/shadow-container/ShadowContainer';
import { TabGeneral } from '@/components/tab-general/TabGeneral';
import { TopUpHistoryTable } from '@/components/finance/top-up-history-table';
import { TransferHistoryTable } from '@/components/finance/transfer-history-table';
import { defaultErrorToastProps } from '@/util';
import { MerchantTopup } from 'data-design/src/entity/MerchantTopup.entity';
import axios from 'axios';

export const getServerSideProps = generateGetServerSideProps('Finance');

enum FinanceTabType {
  TOP_UP = 'TOP_UP',
  TRANSFER = 'TRANSFER',
}

export default function (props: WithMerchantPageProps) {
  const [active_tab, setActiveTab] = useState<FinanceTabType>(
    FinanceTabType.TOP_UP,
  );
  const [loading_top_up, setLoadingTopUp] = useState<boolean>(false);
  const [merchant_balance_transfer, setMerchantBalanceTransfer] =
    useState<MerchantTopup>(null as any);
  const [bank_code, setBankCode] = useState(null);
  const [loading, setLoading] = useState<boolean>(false);
  const toast = useToast();

  async function createDedicatedVA() {
    try {
      await axios.post('/finance/create-dedicated-va', {
        channel_code: bank_code,
      });
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps,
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

  useEffect(() => {
    getMerchantBalanceTransfer();
  }, []);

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
          bgColor={'#EC3F3F'}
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
      <Flex gap={'16px'} direction={'row'} my={'35px'}>
        {/* Balance */}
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
            src="/finance_card_top_right.svg"
            position={'absolute'}
            top={0}
            right={0}
          />
          <Flex>
            <Box>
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
                          fontSize={'20px'}
                          fontWeight={700}
                          my={'auto'}
                          textColor={'#E70000'}
                        >
                          {merchant_balance_transfer?.virtual_account}
                        </Text>
                      </Flex>
                    </Flex>
                  ):(
                  <Flex direction={'row'}>
                    <Flex direction={'column'}>
                      <Text
                        fontSize={'20px'}
                        fontWeight={700}
                        my={'auto'}
                        textColor={'#E70000'}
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
      </Flex>
      <ShadowContainer p={0}>
        <Flex direction={'column'} w={'100%'} gap={'12px'}>
          <TabGeneral
            active={active_tab}
            onChange={setActiveTab}
            tabs={[
              {
                label: 'History Topup',
                key: FinanceTabType.TOP_UP,
              },
              {
                label: 'History Transfer',
                key: FinanceTabType.TRANSFER,
              },
            ]}
          />
          {active_tab === FinanceTabType.TOP_UP && <TopUpHistoryTable />}
          {active_tab === FinanceTabType.TRANSFER && <TransferHistoryTable />}
          <br />
        </Flex>
      </ShadowContainer>
    </TemplateAuth>
  );
}
