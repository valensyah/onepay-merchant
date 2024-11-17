interface WithdrawalRequestData {
    bank_name: string;
    account_number: string;
    amount: number;
}

enum WithdrawStep {
    ACCOUNT_FORM,
    DETAIL_ACCOUNT,
    OTP_VERIFICATION,
    STATUS,
    HISTORY,
    DETAIL
}

interface AccountDetails {
    accountName: string;
    bankName: string;
    accountNumber: string;
    amount: number;
    fee: number;
}

export { WithdrawStep };
export type { WithdrawalRequestData, AccountDetails };
