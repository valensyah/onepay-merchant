import { Flex, Text, useToast, Image } from "@chakra-ui/react";
import { AButton } from "../button/AButton";
import { XInputNumber } from "../form/input/XInputNumber";
import { XForm } from "../form/XForm";
import { currencyFormatter } from "../input-number";
import { Merchant } from "data-design/src/entity/Merchant.entity";
import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { defaultErrorToastProps } from "@/util";
import { WithdrawInqeuryRequestData } from "./interface";
import { MasterChannel } from "data-design/src/entity/MasterChannel.entity";
import { PaymentResourceDisbursement } from "../../../data-design/src/entity/PaymentResourceDisbursement.entity";

interface AccountFormProps {
  setFormData: (data: any) => void;
  initialFormData: WithdrawInqeuryRequestData;
  merchant: Partial<Merchant>;
  balance: number;
  onCheckAccount: () => void;
  onHistoryInquery: () => void;
}

const bankCodeMap: { [key: string]: string } = {
  "bank mandiri": "008",
  "bank bni": "009",
  "bank bri": "002",
  "bank bca": "014",
  "bank cimb niaga": "022",
  "bank permata": "013",
  "bank danamon": "011",
  "bank panin": "019",
  "bank ocbc nisp": "028",
  "bank maybank indonesia": "016",
  "bank uob indonesia": "023",
  "bank dbs indonesia": "046",
  "dbs indonesia": "046",
  "bank mega": "426",
  "bank bukopin": "441",
  "bank btpn": "213",
  "bank bjb": "110",
  "bank jtrust indonesia": "472",
  "jtrust indonesia": "472",
  "bank sinarmas": "153",
  "bank mnc": "405",
  "bank victoria international": "405",
  "bank qnb indonesia": "167",
  "qnb indonesia": "167",
  "bank jago": "426",
  "bank bca syariah": "536",
  "bank syariah indonesia": "451",
  "bank muamalat": "147",
};

function getBankCodeByName(bankName: string): string {
  const normalizedBankName = bankName.trim().toLowerCase();
  return bankCodeMap[normalizedBankName] || "";
}

const bankCodeToNameMap: { [key: string]: string } = {};

Object.entries(bankCodeMap).forEach(([name, code]) => {
  if (code && (!bankCodeToNameMap[code] || name.startsWith("bank "))) {
    bankCodeToNameMap[code] = name;
  }
});

export function getBankNameByCode(bankCode: string | number): string {
  const code = String(bankCode).trim();
  return bankCodeToNameMap[code] || code;
}

interface bankAccount {
  bank_name: string;
  bank_account_number: string;
}

export default function AccountForm({
  setFormData,
  initialFormData,
  merchant,
  onCheckAccount,
  balance,
  onHistoryInquery,
}: AccountFormProps) {
  const [loadingButton, setLoadingButton] = useState<boolean>(false);
  const [list_bank_name, setListBankName] = useState<MasterChannel[]>([]);
  const [bankAccount, setBankAccount] = useState<bankAccount>({
    bank_name: "",
    bank_account_number: "",
  });
  const [account_type, setAccountType] = useState<"merchant" | "other">(
    "merchant",
  );
  const toast = useToast();

  const getListBank = useCallback(async () => {
    try {
      const response = await axios.get("/payment-resource/disbursement");
      const listBank = response.data.data.map(
        (item: any) => item.assign_payment_method.channel,
      ) as MasterChannel[];
      setListBankName(listBank);
    } catch (err: any) {
      toast({
        description:
          err.response?.data?.toString() || "Error fetching list bank",
        ...defaultErrorToastProps,
      });
    }
  }, [toast]);

  const getbankAccount = useCallback(async () => {
    try {
      const response = await axios.get("/profile/bank");
      console.log("bank account", response.data.list_bank_account[0]);
      const bankAccount = response.data.list_bank_account[0];
      console.log("bank name : ", bankAccount.bank_name);
      setBankAccount({
        bank_name: bankAccount.bank_name,
        bank_account_number: bankAccount.bank_account_number,
      });
    } catch (err: any) {
      toast({
        description:
          err.response?.data?.toString() ||
          "Error fetching detail account bank",
        ...defaultErrorToastProps,
      });
    }
  }, [toast]);

  const changeAccountType = (type: "merchant" | "other") => {
    setAccountType(type);
    setFormData({ ...initialFormData, bank_code: "", account_number: "" });
  };

  useEffect(() => {
    // set the bank code and account number if the account type is merchant from api
    if (account_type === "merchant") {
      setFormData((prevFormData: any) => ({
        ...prevFormData,
        bank_code: getBankCodeByName(bankAccount.bank_name),
        account_number: bankAccount.bank_account_number,
      }));
    }
  }, [bankAccount, account_type, setFormData]);

  useEffect(() => {
    getListBank();
    getbankAccount();
  }, []);

  // Properly handle check account with loading state
  const handleCheckAccount = async () => {
    if (loadingButton) return; // Prevent multiple clicks

    try {
      setLoadingButton(true);
      await onCheckAccount();
    } catch (error: any) {
      console.error("Error checking account:", error);
      toast({
        title: "Error",
        description:
          error.response?.data?.message ||
          "Failed to check account. Please try again.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setLoadingButton(false);
    }
  };

  return (
    <Flex
      borderRadius={"12px"}
      bg={"#FFF"}
      p={"20px 40px"}
      direction={"column"}
      gap={"40px"}
      w={"100%"}
    >
      <Flex dir="column" justify={"space-between"}>
        <Flex gap={"15px"}>
          <AButton
            onClick={() => changeAccountType("merchant")}
            variant={"outline"}
            borderColor={account_type === "merchant" ? "#2394E5" : "#FFF"}
            color={account_type === "merchant" ? "#2394E5" : "#000"}
            borderRadius={account_type === "merchant" ? "58px" : "0px"}
            p={account_type === "merchant" ? "18px" : "0px"}
            pl={account_type === "merchant" ? "20px" : "0px"}
            pr={account_type === "merchant" ? "22px" : "0px"}
            transition={"border-radius .3s"}
            fontSize={"14px"}
            _hover={{ backgroundColor: "#FFF" }}
          >
            Merchant Account
          </AButton>
          <AButton
            onClick={() => changeAccountType("other")}
            variant={"outline"}
            borderColor={account_type === "other" ? "#2394E5" : "#FFF"}
            color={account_type === "other" ? "#2394E5" : "#000"}
            borderRadius={"58px"}
            fontSize={"14px"}
            transition={"border-radius .3s"}
            _hover={{ backgroundColor: "#FFF" }}
          >
            Other Account
          </AButton>
        </Flex>
        <AButton
          variant={"outline"}
          color={"#2394E5"}
          bg={"#FEF2F2"}
          borderRadius={"58px"}
          hidden={true} // Hide this button for now
          borderColor={"#2394E5"}
          onClick={() => onHistoryInquery()}
        >
          <Flex align={"center"} justify={"center"}>
            <Image
              my={"auto"}
              mr={"20px"}
              src="/icons/icon-inquiry-history.svg"
              width={"22px"}
            />
            <Text>Inquiry History</Text>
          </Flex>
        </AButton>
      </Flex>

      <Flex direction={"column"} gap={"20px"}>
        {account_type === "merchant" && (
          <>
            <Text color={"#2394E5"} fontSize={"1.2em"} fontWeight={700}>
              {merchant.name || "Merchant Name"}
            </Text>
            <XForm
              direction="row"
              forms={[
                {
                  type: "text",
                  key: "bank_code",
                  placeholder: "Bank Name",
                  label: "Bank",
                  required: true,
                  value: bankAccount.bank_name,
                  disabled: true,
                },
                {
                  type: "text-number-only",
                  key: "account_number",
                  placeholder: "Account Number",
                  label: "Account Number",
                  required: true,
                  value: bankAccount.bank_account_number,
                  disabled: true,
                },
              ]}
            />
          </>
        )}
        {account_type === "other" && (
          <XForm
            direction="row"
            forms={[
              {
                type: "dropdown",
                key: "bank_code",
                placeholder: "Bank Name",
                label: "Bank",
                required: true,
                value: initialFormData.bank_code,
                onChange(bank_code: string) {
                  setFormData({ ...initialFormData, bank_code });
                },
                options: list_bank_name.map((bank) => ({
                  label: bank.name,
                  value: bank.channel_code,
                })),
              },
              {
                type: "text-number-only",
                key: "account_number",
                placeholder: "Account Number",
                label: "Account Number",
                required: true,
                value: initialFormData.account_number,
                onChange(account_number: string) {
                  setFormData({ ...initialFormData, account_number });
                },
              },
            ]}
          />
        )}
        <Flex direction={"column"}>
          <XInputNumber
            label={"Amount"}
            value={initialFormData.amount}
            onChange={(amount: number) =>
              setFormData({ ...initialFormData, amount })
            }
            hint={"Minimum withdrawal amount is 100,000"}
            key="amount"
            placeholder="Type amount..."
            type="number"
            required
          />
          <Text color={"#6E7191"} fontSize={"12px"} fontWeight={400}>
            Current balance:{" "}
            <Text
              as={"span"}
              color={"#2394E5"}
              fontSize={"12px"}
              fontWeight={600}
            >
              {currencyFormatter.format(balance)}
            </Text>
          </Text>
        </Flex>

        <Flex direction={"row"}>
          <AButton
            onClick={handleCheckAccount}
            isLoading={loadingButton}
            borderRadius={"58px"}
            disabled={
              loadingButton ||
              !initialFormData.bank_code ||
              !initialFormData.account_number ||
              !initialFormData.amount
            }
            variant={"primary"}
            fontSize={"17px"}
            p={"16px 24px"}
            w={"256px"}
            h={"48px"}
          >
            Check account
          </AButton>
        </Flex>
      </Flex>
    </Flex>
  );
}
