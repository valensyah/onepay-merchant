import { Flex, useToast } from '@chakra-ui/react'
import React, { useState } from 'react'
import { XInputText } from '../form/input/XInputText'
import { XInputSelect } from '../form/input/XInputSelect'
import { XInputRangeDate } from '../form/input/XInputRangeDate'
import { XTable } from '../table/XTable'
import { SendMoneyTransaction, SendMoneyTransactionStatus } from 'data-design/src/entity/SendMoneyTransaction.entity'
import { currencyFormatter } from '../input-number'
import { BackgroundColumn, FontColor } from '../table/interface'
import moment from 'moment'
import { Type } from 'data-design/src/entity/AssignPaymentMethod.entity'
import { Pagination } from '../pagination/Pagination'

export default function HistoryInquery() {
  const toast = useToast();

  const [q, setQ] = useState<string>('');
  const [optionsBank, setOptionsBank] = useState<
    { label: string; value: string }[]
  >([]);
  const [queryBank, setQueryBank] = useState<string>('');
  const [range_date, setRangeDate] = useState<Date[]>([
    moment().startOf('month').toDate(),
    moment().endOf('month').toDate(),
  ]);
  const [loading_download, setLoadingDownload] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(10);
  const total_page = Math.ceil(100 / limit);
  return (
    <Flex direction={'column'} gap={'24px'} bg={'white'} p={'40px 16px'}>
      <Flex direction={'row'} justifyContent={'start'} gap={'16px'}>
        <XInputText placeholder='Search name, reff...' key='search' style={{
          paddingTop: '5px',
          paddingBottom: '5px',
          paddingLeft: '36px',
          width: '250px',
          marginRight: '5px',
        }} />
        <XInputSelect placeholder='All Bank Name' options={[]} type='dropdown' key='bank_name' />
        <XInputRangeDate type='range-date' key='date' dates={[new Date(), new Date()]} style={{
          paddingRight: '36px',
          width: '250px',
          marginLeft: '5px',
        }} />
        <XInputSelect placeholder='All Source' options={[]} type='dropdown' key='source'/>
      </Flex>
      <Flex
        borderRadius={'12px'}
        bg={'#FFF'}
        direction={'column'}
        gap={'12px'}
      >
        <XTable
          data={{
            header: [
              {
                label: 'Created At',
                key: 'created_at',
                renderValue(row: SendMoneyTransaction) {
                  return moment(row.created_at).format('DD MMMM YYYY HH:mm');
                },
              },
              {
                label: 'Transaction ID',
                key: 'id',
                renderValue(row: SendMoneyTransaction) {
                  return row.id;
                },
              },
              {
                label: 'Merchant Reff',
                key: 'merchant_reff',
                renderValue(row: SendMoneyTransaction) {
                  return row.merchant_reff;
                },
              },
              {
                label: 'Patner Reff',
                key: 'partner_reff',
                renderValue(row: SendMoneyTransaction) {
                  return row.partner_reff;
                },
              },
              {
                label: 'Type',
                key: 'type',
                renderValue: (row: SendMoneyTransaction) => {
                  const type = row.pra_disburse?.assign_payment_method?.type;
                  const channel_code =
                    row.pra_disburse?.assign_payment_method?.channel_code;

                  if (type === Type.TRANSFER_VA) {
                    return 'TRANSFER VA';
                  } else if (
                    type === Type.TRANSFER &&
                    [
                      'OVO',
                      'GOPAY',
                      'GOPAYDRIVER',
                      'SHOPEEPAY',
                      'LINKAJA',
                      'DANA',
                      'KASPRO',
                    ].includes(channel_code)
                  ) {
                    return 'TRANSFER EWALLET';
                  } else {
                    return 'TRANSFER BANK';
                  }
                },
              },
              {
                label: 'A/N',
                key: 'atas_nama',
                renderValue(row: SendMoneyTransaction) {
                  return row.account_name ? row.account_name : '-';
                },
              },
              {
                label: 'Amount Transfer',
                key: 'nominal_transfer',
                renderValue(row: SendMoneyTransaction) {
                  return currencyFormatter.format(row.amount);
                },
              },
              {
                label: 'Service Fee',
                key: 'service_fee',
                renderValue(row: SendMoneyTransaction) {
                  return currencyFormatter.format(
                    Number(row.fee_final) + Number(row.aditional_fee_final),
                  );
                },
              },
              {
                label: 'Balance Out',
                key: 'balance_out',
                renderValue(row: SendMoneyTransaction) {
                  const amount = Number(row.amount) || 0;
                  const transferFee =
                    Number(row.fee_final) + Number(row.aditional_fee_final) ||
                    0;
                  const balanceOut = amount + transferFee;

                  const redTextStyle = { color: 'red' };

                  return (
                    <span style={redTextStyle}>
                      {row.status === SendMoneyTransactionStatus.SUCCESS
                        ? currencyFormatter.format(balanceOut)
                        : '-'}
                    </span>
                  );
                },
              },

              {
                label: 'Status',
                key: 'status',
                renderValue(row: SendMoneyTransaction) {
                  return row.status;
                },
                backgroundColumnCustom: (row: SendMoneyTransaction) => {
                  return row.status === SendMoneyTransactionStatus.SUCCESS
                    ? BackgroundColumn.ACTIVE
                    : BackgroundColumn.DEFAULT;
                },
                fontColorCostum: (row: SendMoneyTransaction) => {
                  return row.status === SendMoneyTransactionStatus.SUCCESS
                    ? FontColor.GREEN
                    : FontColor.DEFAULT;
                },
                fontWeightCustom: (row: SendMoneyTransaction) => {
                  return row.status === SendMoneyTransactionStatus.SUCCESS
                    ? '700'
                    : '400';
                },
              },
              {
                label: 'Destination Bank',
                key: 'payment_channel',
                renderValue(row: SendMoneyTransaction) {
                  return (
                    row.pra_disburse?.assign_payment_method?.channel?.name.toUpperCase() ||
                    '-'
                  );
                },
              },
              {
                label: 'Number Account',
                key: 'account_number',
                renderValue(row: SendMoneyTransaction) {
                  return row.account_number;
                },
              },
              {
                label: 'Description',
                key: 'remark',
                renderValue(row: SendMoneyTransaction) {
                  return row.remark;
                },
              },
            ],
            data: [],
          }}
        />
        <Pagination
          page={page}
          numberOfPages={total_page}
          limit={limit}
          onLimitChange={setLimit}
          onPageChange={setPage}
        />
      </Flex>
    </Flex>
  )
}
