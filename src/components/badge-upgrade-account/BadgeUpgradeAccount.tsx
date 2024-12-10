import {
  Merchant,
  MerchantStatus,
  MerchantType,
} from 'data-design/src/entity/Merchant.entity';
import { Flex, Text, useToast } from '@chakra-ui/react';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { AButton } from '../button/AButton';
import { defaultErrorToastProps } from '@/util';
import { COLORS } from "@/constant";

const {
    PRIMARY,
    PRIMARY_DARK
} = COLORS;

interface BadgeUpgradeAccountProps {
  merchant: Merchant;
  hasOnboarding: MerchantStatus;
}

export function BadgeUpgradeAccount(props: BadgeUpgradeAccountProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [reason, setReason] = useState<string[]>([]);
  const [status, setStatus] = useState<string>('');
  const [bg, setBg] = useState<string>('');
  const [borderLeft, setBorderLeft] = useState<string>('');
  const [statusLoaded, setStatusLoaded] = useState<boolean>(false);

  const toast = useToast();

  async function getReason() {
    setLoading(true);
    try {
      const reason: string = (await axios.get('/last-reason')).data.reason;
      let temp: any = [];
      try {
        temp = JSON.parse(reason!);
      } catch (error) {}
      if (temp.includes('Others')) {
        temp = temp.filter((e: any) => e !== 'Others');
        temp = temp.map((e: any) => {
          if (e.hasOwnProperty('others')) {
            return e.others;
          } else {
            return e;
          }
        });
      }
      setReason(temp.join(', '));
    } catch (err: any) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  async function upgradeAccount() {
    if (props.merchant.type === MerchantType.PRODUCTION) {
      window.location.href = '/onboarding';
      return;
    }

    setLoading(true);
    try {
      await axios.post('/switch-mode');
      window.location.href = '/onboarding';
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
    switch (props.hasOnboarding) {
      case MerchantStatus.ON_MERCHANT_OPERATION:
        setStatus('Submit');
        setBg('#FFDF9A');
        setBorderLeft('solid 4px #EE6D00');
        setStatusLoaded(true);
        break;
      case MerchantStatus.ON_RISK_APU_PPT:
        setStatus('Submit');
        setBg('#FFDF9A');
        setBorderLeft('solid 4px #EE6D00');
        setStatusLoaded(true);
        break;
      case MerchantStatus.ON_IT:
        setStatus('Submit');
        setBg('#FFDF9A');
        setBorderLeft('solid 4px #EE6D00');
        setStatusLoaded(true);
        break;
      case MerchantStatus.DECLINED_IT:
        setStatus('ReSubmit');
        setBg('#FFE5E5');
        setBorderLeft('solid 4px #CA024F');
        setStatusLoaded(true);
        break;
      case MerchantStatus.DECLINED_MERCHANT_OPERATION:
        setStatus('ReSubmit');
        setBg('#FFE5E5');
        setBorderLeft('solid 4px #CA024F');
        setStatusLoaded(true);
        break;
      case MerchantStatus.DECLINED_RISK_APU_PPT:
        setStatus('ReSubmit');
        setBg('#FFE5E5');
        setBorderLeft('solid 4px #CA024F');
        setStatusLoaded(true);
        break;
      default:
        setStatus('');
        setBg('#FFE3D8');
        setBorderLeft('solid 4px #FE6A32');
        setStatusLoaded(true);
        break;
    }

    if (status === 'ReSubmit') {
      getReason();
    }
  }, []);

  useEffect(() => {
      if (status === 'ReSubmit') {
        getReason();
      }
  }, [status]);

  return (
    <Flex
      bg={bg}
      borderLeft={borderLeft}
      p={'24px'}
      justify={'space-between'}
      align={'center'}
    > { statusLoaded === true &&
      <Flex direction={'column'}>
        <Text fontSize={'20px'} fontWeight={700}>
          {status === 'Submit'
            ? 'Upgrade account under review'
            : status === 'ReSubmit'
            ? 'Unable upgrade account at this time'
            : 'Upgrade Account'}
        </Text>
        <Text fontSize={'.9em'}>
          {status === 'Submit'
            ? 'Your submission is under review. We will notify the result via email and notification on dashboard.'
            : status === 'ReSubmit'
            ? 'Our system has detected that you didn’t meet our requirements for this upgrade.'
            : 'Complete regsitration form to upgrade your account.'}
        </Text>
        <Text fontSize={'.9em'} flexDirection={'row'}>
          {status === 'ReSubmit' && <>Reason of decline : <span style={{fontWeight:'bold'}}>{reason}</span></>}
        </Text>
      </Flex>}
      {status !== 'Submit' && statusLoaded === true && (
        <AButton
          isLoading={loading}
          onClick={upgradeAccount}
          bg={PRIMARY}
          color={'white'}
          _hover={{
            bg: PRIMARY_DARK,
          }}
          borderRadius={'8px'}
        >
          {status === 'ReSubmit'
            ? 'Change Data'
            : status === '' && 'Upgrade Now'}
        </AButton>
      )}
    </Flex>
  );
}
