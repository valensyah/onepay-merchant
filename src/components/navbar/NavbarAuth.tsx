import { Merchant, MerchantStatus, MerchantType } from "data-design/src/entity/Merchant.entity";
import { Box, Flex, IconButton, Image, Link, Popover, PopoverArrow, PopoverBody, PopoverCloseButton, PopoverContent, PopoverFooter, PopoverHeader, PopoverTrigger, Portal, Skeleton, Text, css, useToast } from "@chakra-ui/react";
import axios from "axios";
import { useEffect, useState } from "react";
import { XForm } from "../form/XForm";
import { currencyFormatter } from "../input-number";
import { ProfileFloatingCard } from "../profile-floating-card/ProfileFloatingCard";
import { OptionData } from "../form/interface";
import { Notification } from "data-design/src/entity/Notification.entity";
import moment from "moment";
import { defaultErrorToastProps } from "@/util";
import { MerchantUser } from "data-design/src/entity/MerchantUser.entity";
import { MerchantTopup } from "data-design/src/entity/MerchantTopup.entity";

interface NavbarAuthProps {
  merchant: Merchant
  merchantUser?: MerchantUser
}

export function NavbarAuth(props: NavbarAuthProps) {
  const [show_floating_profile, setShowFloatingProfile] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [balanceDetails, setBalanceDetails] = useState<{ balance: number, ammountTransaction: number }>({ balance: 0, ammountTransaction: 0 });
  const [loading_balance, setLoadingBalance] = useState<boolean>(false);
  const [loading_switch, setLoadingSwitch] = useState<boolean>(false);
  const [mode, setMode] = useState<MerchantType>(props.merchant.type);
  const [merchant_balance_transfer, setMerchantBalanceTransfer] = useState<MerchantTopup>(null as any);
  const [option_mode, setOption_mode] = useState<OptionData[]>([{
    label: 'Sandbox',
    value: MerchantType.SANDBOX
  }]);
  const [notification, setNotification] = useState<Notification[]>();

  const toast = useToast();

  let name: string;
  let role: string;

  console.log(props)

  if (props.merchantUser) {
    name = props.merchantUser.name;
    role = props.merchantUser.role;
  } else {
    name = props.merchant.name;
    role = 'Admin';
  }

  async function logout() {
    await axios.post('/logout');
    location.href = '/login';
  }

  async function getNotification() {
    // setLoadingBalance(true);
    try {
      setNotification((await axios.get('/notification', { params: { all: true } })).data);
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      // setLoadingBalance(false);
    }
  }

  async function updateNotification(id: number) {
    try {
      await axios.put(`/notification/${id}`, { isRead: true });
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      getNotification();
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

  // async function getBalance() {
  //   setLoadingBalance(true);
  //   try {
  //     const response = await axios.get('/transaction-disbursement-balance');
  //     // Updated based on the backend response.
  //     let responseData = {
  //       balance: response.data, // when it's sandbox
  //       ammountTransaction: response.data // when it's production
  //     };
  //     setBalanceDetails(responseData);
  //   } catch (err: any) {
  //     toast({
  //       description: err.response.data.toString(),
  //       ...defaultErrorToastProps
  //     });
  //   } finally {
  //     setLoadingBalance(false);
  //   }
  // }

  async function switchMode() {
    setLoadingSwitch(true);
    try {
      await axios.post('/switch-mode');
      location.reload();
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoadingSwitch(false);
    }
  }

  async function init() {
    // setLoading(true);
    try {
      if ((await axios.get('/has-onboarding')).data === MerchantStatus.VERIFIED) {
        setOption_mode([
          ...option_mode,
          {
            label: 'Production',
            value: MerchantType.PRODUCTION
          }
        ])
      } else {
        setMode(MerchantType.SANDBOX);
      }
    } catch (err: any) {
      console.log(err);
    } finally {
      // setLoading(false);
    }
  }

  useEffect(() => {
    getNotification();
    init();
    getMerchantBalanceTransfer();
  }, []);

  useEffect(() => {
    if (mode !== props.merchant.type) {
      switchMode();
    }
  }, [mode]);

  return (
    <Flex
      zIndex={1}
      w={'100%'}
      bg={'#FFF'}
      alignItems={'center'}
      justify={'space-between'}
      p={'12px 48px'}
      boxShadow={'0px 1px 12px rgba(0, 0, 0, .1)'}>
      <Flex
        align={'center'}
        gap={'18px'}>
        <Link href={'/'}>
          <Image
            w={'190px'}
            objectFit={'contain'}
            py={'2px'}
            my={'auto'}
            mx={'auto'}
            src={'/icons/logo.svg'} />
        </Link>
        <XForm forms={[{
          key: 'mode',
          type: 'dropdown',
          placeholder: 'Mode',
          options: option_mode,
          value: mode,
          onChange(value: MerchantType) {
            setMode(value);
          },
        }]} />
      </Flex>
      <Flex
        align={'center'}
        gap={'48px'}
        display={{ base: 'none', md: 'inherit' }}
      >
        {props.merchant.type === "PRODUCTION" &&
          <Flex
            align={'center'}
            gap={'12px'}
          >
            <Image
              h={'24px'}
              objectFit={'contain'}
              src={'/icons/icon-wallet.svg'} />

            <Skeleton isLoaded={!loading_balance}>
              <Text
                fontSize={'.9em'}>
                Available Balance:
                {merchant_balance_transfer === null && currencyFormatter.format(0)}
                {merchant_balance_transfer !== null && currencyFormatter.format(Number(merchant_balance_transfer?.balance))}
              </Text>
            </Skeleton>
          </Flex>
        }
        <Popover>
          <PopoverTrigger>
            <Flex
              align={'center'}
              gap={'12px'}
              cursor={'pointer'}>
              <Flex
                css={'position: relative !important;'}
                py={'2'}>
                <Image
                  h={'24px'}
                  objectFit={'contain'}
                  src={'/icons/icon-notification.svg'} />
                {notification?.filter((value) => {
                  return value.read === false
                }).length! > 0 && <>
                    <Box as={'span'} color={'white'} position={'absolute'} top={'6px'} right={'-2px'}
                      bgColor={'#2394E5'} borderRadius={'100%'} zIndex={9999} p={'1px'} width={'7px'} height={'7px'}>
                    </Box>
                  </>}
              </Flex>
              <Text
                fontSize={'.9em'}
                display={{ base: 'none', md: 'block' }}>
                Notification
              </Text>
              <Image
                h={'18px'}
                objectFit={'contain'}
                display={{ base: 'none', md: 'block' }}
                src={'/icons/icon-arrow-down.svg'} />
            </Flex>
          </PopoverTrigger>
          <Portal>
            <PopoverContent>
              <PopoverArrow />
              <PopoverHeader>
                <Flex justifyContent={'space-between'} my={'0.3em'}>
                  <Text fontWeight={700} fontSize={'16px'}>
                    NOTIFICATION
                  </Text>
                  <Text color={'#ECF6FF'} cursor={'pointer'} fontSize={'14px'} onClick={() => {
                    notification?.map((value) => {
                      updateNotification(value.id);
                    })
                  }}>
                    Mark all read
                  </Text>
                </Flex>
              </PopoverHeader>
              <PopoverBody h={'350px'} overflow={'auto'} m={0} p={0}>
                {notification?.map((value) => {
                  let temp: any = {};
                  try {
                    temp = JSON.parse(value.data);
                  } catch (error) {

                  }
                  return <>
                    <Flex direction={'column'} borderBottom={'1px solid #DBD7D7;'} pb={'0.8em'} py={'0.1em'} cursor={'pointer'} m={0} p={3} bg={value.read ? '' : '#FFE3D8'} onClick={() => {
                      updateNotification(value.id)
                    }} key={value.id}>
                      <Text color={'#A6A0A0'}>{moment(value.created_at).format('YYYY-MM-DD')}</Text>
                      <Text color={'#3D3838'} fontWeight={'600'} fontSize={'1em'}>{temp.header}</Text>
                      <Text color={'#666060'}>{temp.body}</Text>
                    </Flex>
                  </>
                })}
              </PopoverBody>
            </PopoverContent>
          </Portal>
        </Popover>
        <Flex
          align={'center'}
          gap={'12px'}
          cursor={'pointer'}
          position={'relative'}
          onMouseOver={() => setShowFloatingProfile(true)}
          onMouseLeave={() => setShowFloatingProfile(false)}>
          <Flex
            direction={'column'}
            align={'flex-end'}>
            <Text
              fontSize={'.9em'}>
              {name}
            </Text>
            <Text fontWeight={700}>
              {role}
            </Text>
          </Flex>
          <Image
            h={'36px'}
            w={'36px'}
            borderRadius={999}
            bg={'#EEE'}
            objectFit={'cover'}
            src={props.merchant.logo}
            fallbackSrc="/default_merchant_logo.png" />
          <Image
            h={'18px'}
            objectFit={'contain'}
            src={'/icons/icon-arrow-down.svg'} />
          {show_floating_profile && <Flex
            position={'absolute'}
            top={'100%'}
            right={0}
            pt={'12px'}>
            <ProfileFloatingCard onLogout={logout} />
          </Flex>}
        </Flex>
      </Flex>
    </Flex>
  );
}
