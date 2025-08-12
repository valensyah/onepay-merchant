import { Flex, Text, useToast } from "@chakra-ui/react";
import { TemplateAuth } from "@/template-auth";
import {
  generateGetServerSideProps,
  WithMerchantPageProps,
} from "cookies.util";
import { use, useCallback, useEffect, useState } from "react";
import axios from "axios";
import { defaultErrorToastProps } from "@/util";
import {
  InquiryResponse,
  WithdrawInqeuryRequestData,
  WithdrawStep,
  WithdrawTransferRequestData,
} from "@/components/withdraw/interface";
import AccountForm from "@/components/withdraw/AccountForm";
import DetailAccount from "@/components/withdraw/DetailAccount";
import OtpVerification from "@/components/withdraw/OtpVerification";
import WithdrawStatus from "@/components/withdraw/WithdrawStatus";
import { AuthActionType } from "data-design/src/entity/MerchantUserAuth.entity";
import router, { useRouter } from "next/router";
import { MerchantTopup } from "data-design/src/entity/MerchantTopup.entity";

export const getServerSideProps = generateGetServerSideProps("Withdraw");

export default function Withdraw(props: WithMerchantPageProps) {
  const [currentStep, setCurrentStep] = useState<WithdrawStep>(
    WithdrawStep.ACCOUNT_FORM,
  );
  const router = useRouter();
  const [inquiryResponse, setInquiryResponse] =
    useState<InquiryResponse | null>(null);
  const [otpInvalid, setOtpInvalid] = useState<boolean>(false);
  const [tranferStatus, setTransferStatus] = useState<
    "success" | "failed" | null
  >(null);
  const [transferDescription, setTransferDescription] = useState<
    string | undefined
  >(undefined);
  const toast = useToast();
  const [formData, setFormData] = useState<WithdrawInqeuryRequestData>({
    bank_code: "",
    account_number: "",
    amount: 0,
  });
  const [otpResendAttempts, setOtpResendAttempts] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const [transferForm, setTransferForm] = useState<WithdrawTransferRequestData>(
    {
      bank_code: "",
      account_number: "",
      amount: 0,
      merchant_reff: "",
      token: "",
      otp_token: "",
      otp: "",
      auth_action_type: AuthActionType.WITHDRAW,
    },
  );

  const [balance, setBalance] = useState<MerchantTopup>(null as any);

  const getBalance = useCallback(async () => {
    try {
      const response = await axios.get("/finance/merchant-balance-transfer");
      setBalance(response.data);
    } catch (err: any) {
      if (err.response?.data) {
        let error_messages = err.response.data
          .map((e: any) => e.message)
          .join("\n");
        toast({
          description: error_messages,
          ...defaultErrorToastProps,
        });
      }
      toast({
        description: err.response?.data?.toString() || "Error fetching balance",
        ...defaultErrorToastProps,
      });
    }
  }, [toast]);

  const handleInquery = async () => {
    console.log("handleInquery", formData);
    if (!formData.bank_code || !formData.account_number) {
      toast({
        description: "Please fill bank code and account number",
        ...defaultErrorToastProps,
      });
      return;
    }
    if (Number(formData.amount) < 10000) {
      toast({
        description: "Amount must be greater than 0",
        ...defaultErrorToastProps,
      });
      return;
    }
    if (Number(formData.amount) > balance?.balance) {
      toast({
        description: "Insufficient balance.",
        ...defaultErrorToastProps,
      });
      return;
    }
    try {
      setLoading(true);
      const response = await axios.post("/withdraw/inquiry", {
        bank_code: formData.bank_code,
        account_number: formData.account_number,
        amount: Number(formData.amount) || 0,
      });
      const dataInquery = response.data.data as InquiryResponse;
      setInquiryResponse(dataInquery);
      localStorage.setItem(
        "inquiryResponse",
        JSON.stringify({
          ...dataInquery,
          timer: new Date().getTime() + 1000 * 60 * 5,
        }),
      );
      setCurrentStep(WithdrawStep.DETAIL_ACCOUNT);
      setLoading(false);
    } catch (err: any) {
      localStorage.removeItem("otpToken");
      localStorage.removeItem("inquiryResponse");
      let error_messages = "";
      if (err.response?.data) {
        if (Array.isArray(err.response.data)) {
          error_messages = err.response.data
            .map((e: any) => e.message)
            .join("\n");
        } else if (typeof err.response.data === "object") {
          error_messages = err.response.data.message || "An error occurred";
        } else {
          error_messages = err.response.data?.toString() || "An error occurred";
        }
      } else {
        error_messages = "Network error or server is unreachable";
      }

      toast({
        description: error_messages,
        ...defaultErrorToastProps,
      });
    }
  };

  const clearWithdrawStorage = useCallback(() => {
    try {
      console.log("Storage before clear:", {
        inquiryResponse: localStorage.getItem("inquiryResponse"),
        otpToken: localStorage.getItem("otpToken"),
      });

      localStorage.removeItem("inquiryResponse");
      localStorage.removeItem("otpToken");

      console.log("Storage cleared successfully");
    } catch (error) {
      console.error("Error clearing storage:", error);
    }
  }, []);

  const handleContinueTransfer = async () => {
    setTransferForm({
      ...transferForm,
      bank_code: formData.bank_code,
      account_number: inquiryResponse?.account_number || "",
      amount: Number(inquiryResponse?.amount || 0),
      token: inquiryResponse?.token || "",
      otp_token: inquiryResponse?.auth_token || "",
      merchant_reff: `${inquiryResponse?.reff}` || "",
    });
    setCurrentStep(WithdrawStep.OTP_VERIFICATION);
  };

  const handleResetToAccountForm = () => {
    setInquiryResponse(null);
    localStorage.removeItem("inquiryResponse");
    setCurrentStep(WithdrawStep.ACCOUNT_FORM);
  };

  const handleResendOtp = async () => {
    try {
      if (otpResendAttempts >= 3) {
        localStorage.removeItem("otpToken");
        localStorage.removeItem("inquiryResponse");
        toast({
          description: "Too many OTP resend attempts. Refreshing the page...",
          status: "error",
          duration: 2000,
          position: "top",
        });
        setTimeout(() => {
          window.location.reload();
        }, 2000);
        return;
      }
      if (otpResendAttempts === 0) {
        const response = await axios.post("/resend-otp", {
          email: props.merchantUser.email,
          action_type: AuthActionType.WITHDRAW,
          otp_token: inquiryResponse?.auth_token,
        });

        setOtpResendAttempts(otpResendAttempts + 1);
        console.log("First Resend Response:", response);

        if (response.status === 200) {
          localStorage.setItem("otpToken", response.data);
          toast({
            description: "OTP has been resent to your email.",
            status: "success",
            duration: 2000,
            position: "top",
          });
        } else {
          throw new Error(`Unexpected response status: ${response.status}`);
        }
      } else if (
        otpResendAttempts > 0 &&
        localStorage.getItem("otpToken") !== null
      ) {
        const response = await axios.post("/resend-otp", {
          email: props.merchantUser.email,
          action_type: AuthActionType.WITHDRAW,
          otp_token: localStorage.getItem("otpToken"),
        });

        setOtpResendAttempts(otpResendAttempts + 1);
        console.log(`Resend Attempt ${otpResendAttempts + 1}:`, response);

        if (response.status === 200) {
          localStorage.setItem("otpToken", response.data);
          toast({
            description: "OTP has been resent to your email.",
            status: "success",
            duration: 2000,
            position: "top",
          });
        } else {
          throw new Error(`Unexpected response status: ${response.status}`);
        }
      }
    } catch (err: any) {
      console.error("Error occurred:", err);
      localStorage.removeItem("otpToken");
      localStorage.removeItem("inquiryResponse");
      let error_messages = "";
      if (err.response?.data) {
        if (Array.isArray(err.response.data)) {
          error_messages = err.response.data
            .map((e: any) => e.message)
            .join("\n");
        } else if (typeof err.response.data === "object") {
          error_messages = err.response.data.message || "An error occurred";
        } else {
          error_messages =
            err.response.data?.toString() || "An unknown error occurred";
        }
      } else {
        error_messages = "Network error or server is unreachable";
      }

      toast({
        description: error_messages,
        ...defaultErrorToastProps,
      });
    }
  };

  const handleTransfer = async (otp: string) => {
    try {
      const response = await axios.post("/withdraw/transfer", {
        ...transferForm,
        otp,
      });
      if (response.status === 200) {
        setTransferStatus("success");
        setTransferDescription("Transfer success");
        setOtpInvalid(false);
        setCurrentStep(WithdrawStep.STATUS);
      } else {
        throw new Error(`Unexpected response status: ${response.status}`);
      }
    } catch (err: any) {
      console.log("Error response data:", err.response?.data);

      localStorage.removeItem("otpToken");
      localStorage.removeItem("inquiryResponse");

      if (err.response?.status === 401) {
        setOtpInvalid(true);
      }

      setTransferStatus("failed");
      setTransferDescription(
        err.response?.data?.message || "Error transferring",
      );

      let error_messages = "";

      // Handle the specific validation error format from your backend
      if (err.response?.data?.errors) {
        // Extract all error messages from the nested arrays
        error_messages = err.response.data.errors
          .map((errorObj: any) => {
            // Check if errors is an array and extract all messages
            if (Array.isArray(errorObj.errors)) {
              return `${errorObj.field}: ${errorObj.errors.join(", ")}`;
            } else {
              return `${errorObj.field}: ${errorObj.errors || "Invalid value"}`;
            }
          })
          .join("\n");
      } else if (err.response?.data) {
        if (Array.isArray(err.response.data)) {
          error_messages = err.response.data
            .map((e: any) => e.message)
            .join("\n");
        } else if (typeof err.response.data === "object") {
          error_messages = err.response.data.message || "An error occurred";
        } else {
          error_messages =
            err.response.data?.toString() || "An unknown error occurred";
        }
      } else {
        error_messages = "Network error or server is unreachable";
      }

      toast({
        description: error_messages,
        ...defaultErrorToastProps,
      });
    }
  };

  useEffect(() => {
    // Function to handle storage cleanup
    const checkAndClearStorage = () => {
      const currentPath = window.location.pathname;
      if (!currentPath.includes("/main/withdraw")) {
        clearWithdrawStorage();
      }
      if (currentStep === WithdrawStep.STATUS) {
        clearWithdrawStorage();
      }
    };

    // 1. Handle browser navigation and refresh
    window.addEventListener("beforeunload", checkAndClearStorage);

    // 2. Handle router events for any client-side navigation
    router.events.on("routeChangeStart", checkAndClearStorage);

    // 3. Cleanup function for component unmount
    return () => {
      window.removeEventListener("beforeunload", checkAndClearStorage);
      router.events.off("routeChangeStart", checkAndClearStorage);
      checkAndClearStorage();
    };
  }, [router, clearWithdrawStorage, currentStep]);

  useEffect(() => {
    const savedInquiryResponse = localStorage.getItem("inquiryResponse");
    if (savedInquiryResponse) {
      const parsedResponse = JSON.parse(savedInquiryResponse);
      if (new Date().getTime() > parsedResponse.timer) {
        localStorage.removeItem("inquiryResponse");
        setCurrentStep(WithdrawStep.ACCOUNT_FORM);
        return;
      }
      if (router.pathname === "/main/withdraw") {
        setInquiryResponse(parsedResponse);
        setCurrentStep(WithdrawStep.DETAIL_ACCOUNT);
      }
    }
    getBalance();
  }, [getBalance, router.pathname, clearWithdrawStorage]);

  const renderStep = () => {
    switch (currentStep) {
      case WithdrawStep.ACCOUNT_FORM:
        return (
          <AccountForm
            setFormData={setFormData}
            initialFormData={formData}
            merchant={props.merchant}
            balance={balance ? balance?.balance : 0}
            onCheckAccount={handleInquery}
            onHistoryInquery={() => router.push("/main/withdraw/history")}
          />
        );
      case WithdrawStep.DETAIL_ACCOUNT:
        return (
          <DetailAccount
            inquiryResponse={inquiryResponse}
            onContinueTransfer={handleContinueTransfer}
            onBack={handleResetToAccountForm}
          />
        );
      case WithdrawStep.OTP_VERIFICATION:
        return (
          <OtpVerification
            onVerify={(otp) => handleTransfer(otp)}
            otpInvalid={otpInvalid}
            handleResend={handleResendOtp}
          />
        );
      case WithdrawStep.STATUS:
        return (
          <WithdrawStatus
            detailAccount={inquiryResponse}
            status={tranferStatus || "failed"}
            description={transferDescription}
          />
        );
      default:
        return null;
    }
  };

  return (
    <TemplateAuth merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex direction={"column"} gap={"12px"}>
        <Text fontSize={"1.9em"} fontWeight={900}>
          Withdraw Balance
        </Text>
        {renderStep()}
      </Flex>
    </TemplateAuth>
  );
}
