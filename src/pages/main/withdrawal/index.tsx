import { Box, Button, Flex, Grid, GridItem, Heading, Text, useToast, VStack } from '@chakra-ui/react';
import { XForm } from '@/components/form/XForm';
import { TemplateAuth } from '@/template-auth';
import { generateGetServerSideProps, WithMerchantPageProps } from 'cookies.util';
import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { currencyFormatter, numberFormatter } from '@/components/input-number';
import { XInputNumber } from '@/components/form/input/XInputNumber';
import { AButton } from '@/components/button/AButton';
import { defaultErrorToastProps } from '@/util';
import { AccountDetails, WithdrawalRequestData, WithdrawStep } from '@/components/withdrawal/interface';
import AccountForm from '@/components/withdrawal/AccountForm';
import DetailAccount from '@/components/withdrawal/DetailAccount';
import OtpVerification from '@/components/withdrawal/OtpVerification';
import WithdrawStatus from '@/components/withdrawal/WithdrawStatus';

export const getServerSideProps = generateGetServerSideProps('Withdrawal');



export default function Withdrawal(props: WithMerchantPageProps) {
  const [currentStep, setCurrentStep] = useState<WithdrawStep>(WithdrawStep.ACCOUNT_FORM);
  const [accountDetails, setAccountDetails] = useState<AccountDetails | null>(null);
  const toast = useToast();
  const [formData, setFormData] = useState<WithdrawalRequestData>({
    bank_name: '',
    account_number: '',
    amount: 0,
    account_type: 'merchant'
  });

  const [balance, setBalance] = useState<number>(0);

  const getBalance = useCallback(async () => {
    try {
      const response = await axios.get('/finance/merchant-balance-transfer');
      setBalance(response.data || 0);
    } catch (err: any) {
      toast({
        description: err.response?.data?.toString() || 'Error fetching balance',
        ...defaultErrorToastProps,
      });
    }
  }, [toast]);

  const handleCheckAccount = async () => {
    try {
      // Call api to check account
      setAccountDetails({
        accountName: "Dummy Account",
        bankName: "Bank Central Asia",
        accountNumber: "1234567890",
        amount: formData.amount,
        fee: 2500,
      });
      setCurrentStep(WithdrawStep.DETAIL_ACCOUNT);
    } catch (err: any) {
      toast({
        description: err.response?.data?.toString() || 'Error checking account',
        ...defaultErrorToastProps
      });
    }
  }

  const handleContinueTransfer = async () => {
    try {
      // Call api to continue transfer
      setCurrentStep(WithdrawStep.OTP_VERIFICATION);
    } catch (err: any) {
      toast({
        description: err.response?.data?.toString() || 'Error transferring',
        ...defaultErrorToastProps
      });
    }
  }

  useEffect(() => {
    getBalance();
  }, [getBalance]);


  const renderStep = () => {
    switch (currentStep) {
      case WithdrawStep.ACCOUNT_FORM:
        return <AccountForm
          setFormData={setFormData}
          initialFormData={formData}
          merchant={props.merchant}
          balance={balance}
          onCheckAccount={handleCheckAccount}
        />
      case WithdrawStep.DETAIL_ACCOUNT:
        return <DetailAccount
          accountDetails={accountDetails}
          onContinueTransfer={handleContinueTransfer} 
        />
      case WithdrawStep.OTP_VERIFICATION:
        return <OtpVerification
          onVerify={() => setCurrentStep(WithdrawStep.STATUS)}
         />
      case WithdrawStep.STATUS:
        return <WithdrawStatus data={accountDetails} />
      default:
        return null;
    }
  }

  return (
    <TemplateAuth merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex direction={'column'} gap={'12px'}>
        <Text fontSize={'1.9em'} fontWeight={900}>
          Withdraw Balance
        </Text>
        <Flex
          borderRadius={'12px'}
          bg={'#FFF'}
          p={'20px 40px'}
          direction={'column'}
          gap={'18px'}
          w={'100%'}
        >
          {renderStep()}
        </Flex>
      </Flex>
    </TemplateAuth>
  );
}