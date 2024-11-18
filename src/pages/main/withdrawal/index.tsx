import { Flex, Text, useToast } from '@chakra-ui/react';
import { TemplateAuth } from '@/template-auth';
import { generateGetServerSideProps, WithMerchantPageProps } from 'cookies.util';
import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { defaultErrorToastProps } from '@/util';
import { AccountDetails, WithdrawalRequestData, WithdrawStep } from '@/components/withdrawal/interface';
import AccountForm from '@/components/withdrawal/AccountForm';
import DetailAccount from '@/components/withdrawal/DetailAccount';
import OtpVerification from '@/components/withdrawal/OtpVerification';
import WithdrawStatus from '@/components/withdrawal/WithdrawStatus';
import HistoryInquery from '@/components/withdrawal/HistoryInquery';
import DatailInquery from '@/components/withdrawal/DatailInquery';

export const getServerSideProps = generateGetServerSideProps('Withdrawal');


interface BankAccount {
	id: number;
	bank_name: string;
	bank_account_number: string;
}


export default function Withdrawal(props: WithMerchantPageProps) {
  const [currentStep, setCurrentStep] = useState<WithdrawStep>(WithdrawStep.ACCOUNT_FORM);
  const [accountDetails, setAccountDetails] = useState<AccountDetails | null>(null);
  const [tranferStatus, setTransferStatus] = useState<'success' | 'failed' | null>(null);
  const [transferDescription, setTransferDescription] = useState<string | undefined>(undefined);
	const [merchantBankAccount, setMerchantBankAccount] = useState<BankAccount | null>(null);
  const toast = useToast();
  const [formData, setFormData] = useState<WithdrawalRequestData>({
    bank_name: '',
    account_number: '',
    amount: 0,
  });

  const [balance, setBalance] = useState<number>(0);

  const getMerchantBankAccount = useCallback(async () => {
		try {
			const response = await axios.get('/bank-account');
      const firstBankAccount = response.data[0];
			setMerchantBankAccount(firstBankAccount);
      setFormData({
        ...formData,
        bank_name: firstBankAccount?.bank_name || '',
        account_number: firstBankAccount?.bank_account_number || '',
      });
		} catch (err: any) {
			toast({
				description: err.response?.data?.toString() || 'Error fetching balance',
				...defaultErrorToastProps,
			});
		}
	}, []);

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
      // dummy 
      if (formData.amount > 1000) {
        setTransferStatus('success');
      }else {
        setTransferStatus('failed');
        setTransferDescription('Insufficient balance');
      }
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
    getMerchantBankAccount();
  }, []);


  const renderStep = () => {
    switch (currentStep) {
      case WithdrawStep.ACCOUNT_FORM:
        return <AccountForm
          setFormData={setFormData}
          initialFormData={formData}
          merchant={props.merchant}
          balance={balance}
          onCheckAccount={handleCheckAccount}
          onHistoryInquery={() => setCurrentStep(WithdrawStep.HISTORY)}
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
        return <WithdrawStatus 
          detailAccount={accountDetails} 
          status={tranferStatus || 'failed'}
          description={transferDescription}
        />
      case WithdrawStep.HISTORY:
        return <HistoryInquery />
      case WithdrawStep.DETAIL:
        return <DatailInquery 
          data={{
            aditional_fee_final: 0,
            amount: 0,
            customer_name: "",
            fee_final: 0,
            reff: "",
            token: "",
            created_at: new Date(),
            updated_at: new Date(),
            deleted_at: new Date(),
            id: 0,
          }}
          onClose={() => setCurrentStep(WithdrawStep.HISTORY)}
        />
      default:
        return null;
    }
  }

  const renderTitle = () => {
    switch (currentStep){
      case WithdrawStep.HISTORY:
        return "History Inquery"
      default:
        return "Withdraw Balance"
    }
  }

  return (
    <TemplateAuth merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex direction={'column'} gap={'12px'}>
        <Text fontSize={'1.9em'} fontWeight={900}>
          {renderTitle()}
        </Text>
        {renderStep()}
      </Flex>
    </TemplateAuth>
  );
}