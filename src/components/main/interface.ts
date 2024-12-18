export interface DailyTrx {
  date: Date;
  value_cash_in: number;
  value_cash_out: number;
}

interface DashboardStatsData {
  merchant_balance: {
    id: number | null;
    virtual_account: string | null;
    balance: number | null;
    channel_code: string | null;
    channel_name: string | null;
    photo_file_name: string | null;
  };
  transaction: {
    total_paid_amount: number | null;
    count_paid_transaction: number | null;
    total_settled_amount: number | null;
    count_settled_transaction: number | null;
    total_failed_amount: number | null;
    count_failed_transaction: number | null;
    total_unpaid_amount: number | null;
    count_unpaid_transaction: number | null;
  };
  send_money: {
    count_send_money_success: number | null;
    count_send_money_failed: number | null;
    count_send_money_on_process: number | null;
    sum_amount_success: number | null;
  };
  dailyTrxResults: DailyTrx[];
}

export type {
  DashboardStatsData,
}
