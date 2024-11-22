import { Flex, Text, useToast } from '@chakra-ui/react';
import { TemplateAuth } from '@/template-auth';
import { generateGetServerSideProps, WithMerchantPageProps } from 'cookies.util';
import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { defaultErrorToastProps } from '@/util';
import { InquiryResponse, WithdrawInqeuryRequestData, WithdrawStep, WithdrawTransferRequestData } from '@/components/withdraw/interface';
import AccountForm from '@/components/withdraw/AccountForm';
import DetailAccount from '@/components/withdraw/DetailAccount';
import OtpVerification from '@/components/withdraw/OtpVerification';
import WithdrawStatus from '@/components/withdraw/WithdrawStatus';
import DatailInquery from '@/components/withdraw/DatailInquery';
import { AuthActionType } from 'data-design/src/entity/MerchantUserAuth.entity';
import { useRouter } from 'next/router';

export const getServerSideProps = generateGetServerSideProps('Withdraw');


export default function Withdraw(props: WithMerchantPageProps) {
  const [currentStep, setCurrentStep] = useState<WithdrawStep>(WithdrawStep.ACCOUNT_FORM);
  const router = useRouter();
  const [inquiryResponse, setInquiryResponse] = useState<InquiryResponse | null>(null);
  const [otpInvalid, setOtpInvalid] = useState<boolean>(false);
  const [tranferStatus, setTransferStatus] = useState<'success' | 'failed' | null>(null);
  const [transferDescription, setTransferDescription] = useState<string | undefined>(undefined);
  const toast = useToast();
  const [formData, setFormData] = useState<WithdrawInqeuryRequestData>({
    bank_code: '',
    account_number: '',
    amount: 0,
  });

  const [transferForm, setTransferForm] = useState<WithdrawTransferRequestData>({
    bank_code: '',
    account_number: '',
    amount: 0,
    merchant_reff: '',
    token: '',
    otp_token: '',
    otp: '',
    auth_action_type: AuthActionType.WITHDRAW,
  });

  const [balance, setBalance] = useState<number>(0);

  const getMerchantBankAccount = useCallback(async () => {
		try {
			const response = await axios.get('/bank-account');
      // const firstBankAccount = response.data[0];
			// setMerchantBankAccount(firstBankAccount);
      // setFormData({
      //   ...formData,
      //   bank_name: firstBankAccount?.bank_code || '',
      //   account_number: firstBankAccount?.bank_account_number || '',
      // });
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
      if (err.response?.data){
        let error_messages = err.response.data.map((e: any) => e.message).join('\n');
        toast({
          description: error_messages,
          ...defaultErrorToastProps
        });
      }
      toast({
        description: err.response?.data?.toString() || 'Error fetching balance',
        ...defaultErrorToastProps,
      });
    }
  }, [toast]);

  const handleInquery = async () => {
    try {
      const response = await axios.post('/withdraw/inquiry', {
        bank_code: formData.bank_code,
        account_number: formData.account_number,
        amount: Number(formData.amount) || 0,
      })
      const dataInquery = response.data.data as InquiryResponse;
      setInquiryResponse(dataInquery);
      setCurrentStep(WithdrawStep.DETAIL_ACCOUNT);
    } catch (err: any) {
      if (err.response?.data){
        let error_messages = err.response.data.map((e: any) => e.message).join('\n');
        toast({
          description: error_messages,
          ...defaultErrorToastProps
        });
      }
    }
  }

  const handleContinueTransfer = async () => {
    try {
      setTransferForm({
        ...transferForm,
        bank_code: formData.bank_code,
        account_number: inquiryResponse?.account_number || '',
        amount: Number(inquiryResponse?.amount || 0),
        token: inquiryResponse?.token || '',
        otp_token: inquiryResponse?.auth_token || '',
        merchant_reff: `${inquiryResponse?.reff}` || '',
      });
      setCurrentStep(WithdrawStep.OTP_VERIFICATION);
    } catch (err: any) {
      // if status 401, set otp invalid to true
      if (err.response?.status === 401) {
        setOtpInvalid(true);
      }
      if (err.response?.data){
        let error_messages = err.response.data.map((e: any) => e.message).join('\n');
        toast({
          description: error_messages,
          ...defaultErrorToastProps
        });
      }
      setTransferStatus('failed');
      setTransferDescription(err.response?.data?.message || 'Error transferring');
      toast({
        description: err.response?.data?.toString() || 'Error transferring',
        ...defaultErrorToastProps
      });
    }
  }

  const handleResendOtp = async () => {
    try {
      const response = await axios.post('/resend-otp', {
        email: props.merchantUser.email,
        action_type: AuthActionType.WITHDRAW,
        otp_token: inquiryResponse?.auth_token,
      });
      toast({
        description: "OTP has been resent to your email",
        status: 'success',
        duration: 2000,
      });
      console.log(response.data);
    } catch (err: any) {
      if (err.response?.data){
        let error_messages = err.response.data.map((e: any) => e.message).join('\n');
        toast({
          description: error_messages,
          ...defaultErrorToastProps
        });
      }
      toast({
        description: err.response?.data?.toString() || 'Error resending OTP',
        ...defaultErrorToastProps
      });
    }
  }

  const handleTransfer = async (otp: string) => {
    try {
      const response = await axios.post('/withdraw/transfer', {
        ...transferForm,
        otp,
      });
      setTransferStatus('success');
      setOtpInvalid(false);
      setCurrentStep(WithdrawStep.STATUS);
    } catch (err: any) {
      if (err.response?.status === 401) {
        setOtpInvalid(true);
      }
      setTransferStatus('failed');
      setTransferDescription(err.response?.data?.message || 'Error transferring');
      toast({
        description: err.response?.data?.message || 'Error transferring',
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
          onCheckAccount={handleInquery}
          onHistoryInquery={() => router.push('/main/withdraw/history')}
        />
      case WithdrawStep.DETAIL_ACCOUNT:
        return <DetailAccount
          inquiryResponse={inquiryResponse}
          onContinueTransfer={handleContinueTransfer} 
        />
      case WithdrawStep.OTP_VERIFICATION:
        return <OtpVerification
          onVerify={(otp) => handleTransfer(otp)}
          otpInvalid={otpInvalid}
          handleResend={handleResendOtp}
         />
      case WithdrawStep.STATUS:
        return <WithdrawStatus 
          detailAccount={inquiryResponse} 
          status={tranferStatus || 'failed'}
          description={transferDescription}
        />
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
          onClose={() => console.log('close')}
        />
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
        {renderStep()}
      </Flex>
    </TemplateAuth>
  );
}