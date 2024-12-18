import { AuthActionType } from "data-design/src/entity/MerchantUserAuth.entity";

interface WithdrawInqeuryRequestData {
    bank_code: string;
    account_number: string;
    amount: number;
}

interface WithdrawTransferRequestData {
    bank_code: string;
    account_number: string;
    amount: number;
    merchant_reff: string;
    token: string;
    otp_token: string;
    otp: string;
    auth_action_type: AuthActionType;
}
enum WithdrawStep {
    ACCOUNT_FORM,
    DETAIL_ACCOUNT,
    OTP_VERIFICATION,
    STATUS,
    DETAIL
}

interface InquiryResponse {
    aditional_fee_final: number;
    reff: string;
    customer_name: string;
    bank_name: string;
    account_number: string;
    fee_final: number;
    token: string;
    auth_token: string;
    amount: number;
}

interface InquiryHistoryResponse {
    id: number;
    reff: string;
    token: string;
    customer_name: string;
    bank_name: string;
    account_number: string;
    amount: number;
    fee_final: number;
    aditional_fee_final: number;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
}

interface WithdrawData {
    bank_name: string;
    account_number: string;
    amount: number;
    fee: number;
}


export { WithdrawStep };
export type { WithdrawInqeuryRequestData, InquiryResponse, WithdrawData, WithdrawTransferRequestData, InquiryHistoryResponse };
