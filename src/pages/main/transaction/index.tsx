import { AButton } from '@/components/button/AButton';
import { XForm } from '@/components/form/XForm';
import { XFormLabel } from '@/components/form/XFormLabel';
import { XInputText } from '@/components/form/input/XInputText';
import { currencyFormatter, numberFormatter } from '@/components/input-number';
import { Pagination } from '@/components/pagination/Pagination';
import { TableSearchFilter } from '@/components/table-search-filter/TableSearchFilter';
import { XTable } from '@/components/table/XTable';
import { TemplateAuth } from '@/template-auth';
import {
  defaultErrorToastProps,
  defaultSuccessToastProps,
  IPagination,
  openExcelBuffer,
} from '@/util';
import {
  Badge,
  Button,
  Flex,
  FormControl,
  Image,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Popover,
  PopoverBody,
  PopoverContent,
  PopoverTrigger,
  Portal,
  Radio,
  RadioGroup,
  Skeleton,
  Stack,
  Text,
  Tooltip,
  useDisclosure,
  useToast,
} from '@chakra-ui/react';
import axios from 'axios';
import { Transaction } from 'data-design/src/entity/Transaction.entity';
import moment from 'moment';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useCallback, useEffect, useState } from 'react';
import {
  generateGetServerSideProps,
  WithMerchantPageProps,
} from '../../../../cookies.util';
import { saveAs } from 'file-saver';
import JSZip from 'jszip';
import { ModalInfo, OnModalReady } from "@/components/modal/ModalInfo";
import { ModalExportLoading } from '@/components/modal/ModalExportLoading';

export const getServerSideProps = generateGetServerSideProps('Transaction');

export interface dummy {
  total: number;
  voided: any[];
  success: string;
  data: any[];
}

const dummyData: dummy = {
  total: 1,
  voided: [],
  success: 'Success',
  data: [
    {
      type: { name: 'dana' },
      amount: 12000,
    },
  ],
};

export default function (props: WithMerchantPageProps) {
  const [loading_balance, setLoadingBalance] = useState<boolean>(false);
  const [loading_total_transaction, setLoadingTotalTransaction] =
    useState<boolean>(false);
  const [loading_download, setLoadingDownload] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [loading_update_status, setLoadingUpdateStatus] =
    useState<boolean>(false);
  const [callback_url, setCallbackUrl] = useState<string>('');
  const [loading_resend_webhook, setLoadingResendWebhook] =
    useState<boolean>(false);
  const [balance, setBalance] = useState<number>(0);
  const [total_transaction, setTotalTransaction] = useState<number>(0);
  const [list_transaction, setListTransaction] = useState<
    IPagination<Transaction>
  >({
    total: 0,
    data: [],
  });
  const [ref_id, setRefId] = useState<string>('');
  const [status_transaction, setStatusTransaction] =
    useState<string>('all_status');
  const [range_date, setRangeDate] = useState<Date[]>([
    moment().startOf('month').toDate(),
    moment().endOf('month').toDate(),
  ]);
  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(10);
  const total_page = Math.ceil(list_transaction.total / limit);

  const [transaction, setTransaction] = useState<Transaction>({} as any);
  const UpdateVoid = useDisclosure();
  const UpdateRefund = useDisclosure();
  const modalResend = useDisclosure();
  const modalUpdate = useDisclosure();
  const [modalExport, setModalExport] = useState<OnModalReady | null>(null);
  const [progressExport, setProgressExport] = useState<number>(0);

  const router = useRouter();
  const toast = useToast();
  let { filter } = router.query;

  async function getBalance() {
    setLoadingBalance(true);

    try {
      setBalance(
        (
          await axios.get('/balance', {
            params: {
              ref_id,
              status: status_transaction,
              start_date: moment(range_date[0]).format('YYYY-MM-DD'),
              end_date: moment(range_date[1]).format('YYYY-MM-DD'),
              ...(filter && { filter }),
            },
          })
        ).data,
      );
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps,
      });
    } finally {
      setLoadingBalance(false);
    }
  }

  async function getTotalTransaction() {
    setLoadingTotalTransaction(true);

    try {
      setTotalTransaction(
        (
          await axios.get('/total-transaction', {
            params: {
              ref_id,
              status: status_transaction,
              start_date: moment(range_date[0]).format('YYYY-MM-DD'),
              end_date: moment(range_date[1]).format('YYYY-MM-DD'),
              ...(filter && { filter }),
            },
          })
        ).data,
      );
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps,
      });
    } finally {
      setLoadingTotalTransaction(false);
    }
  }

  const getListTransaction = useCallback(async () => {
    setLoading(true);

    try {
      let response;
      response = await axios.get('/transaction', {
        params: {
          limit,
          offset: page * limit,
          ref_id,
          status: status_transaction,
          start_date: moment(range_date[0]).format('YYYY-MM-DD'),
          end_date: moment(range_date[1]).format('YYYY-MM-DD'),
          ...(filter && { filter }),
        },
      });
      setListTransaction(response.data);
      if (response.data.data.length === 0) {
        toast({
          description: 'Data tidak ditemukan atau tidak ada transaksi',
          ...defaultErrorToastProps,
        });
      }
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps,
      });
    } finally {
      setLoading(false);
    }
  }, [filter, limit, page, range_date, ref_id, status_transaction, toast]);

  async function downloadListTransaction() {
    setLoadingDownload(true);

    if (!range_date[0] || !range_date[1]) {
      return;
    }

    if (moment(range_date[1]).diff(range_date[0], 'days') >= 90) {
      toast({
        description: 'Date cannot be over than 3 months',
        ...defaultErrorToastProps,
      });
      return;
    }

    try {
      const totalData = list_transaction.total ?? 0;

      if (totalData === 0) {
        console.log(process.env.LIMIT_EXPORT_DATA ?? 25000);
        toast({
          description: "No transactions found for export.",
          ...defaultErrorToastProps,
        });
        return;
      }

      modalExport?.open()
      const limitData: number | any = process.env.LIMIT_EXPORT_DATA ?? 25000;
      const totalFile = Math.ceil(totalData / limitData);

      const take = parseInt(limitData);
      let skip = 0;

      const bufferList = [];

      for (let i = 1; i <= totalFile; i++) {
        const response = await axios.get('/transaction/export', {
          params: {
            limit: take,
            offset: skip,
            ref_id,
            start_date: moment(range_date[0]).format('YYYY-MM-DD'),
            end_date: moment(range_date[1]).format('YYYY-MM-DD'),
            status: status_transaction,
            ...(filter && { filter }),
          },
        });

        bufferList.push(response.data.buffer)
        skip = skip + take;
        setProgressExport((i / totalFile) *100);
      }

      const zip = new JSZip();

      let i = 1;
      bufferList.forEach((file: any) => {
        zip.file(`Transaction List Part ${i}.xlsx`, file.data);
        i = i + 1;
      });

      const content = await zip.generateAsync({ type: 'blob' });
      setTimeout(() => {
        saveAs(content, `Merchant Transaction List ${moment().format('YYYY-MM-DD HH-mm-ss')}.zip`);
      }, 1000);

    } catch (err: any) {
      let errorDescription = '';
      if (err.response.data instanceof ArrayBuffer) {
        const decodedString = new TextDecoder().decode(
          new Uint8Array(err.response.data),
        );
        errorDescription = decodedString;
      } else {
        errorDescription = err.response.data.toString();
      }
      toast({
        description: errorDescription,
        ...defaultErrorToastProps,
      });
    } finally {
      setTimeout(() => {
        setLoadingDownload(false);
        setProgressExport(0)
        modalExport?.close()
      }, 1000);
    }
  }

  async function submitVoid() {
    setLoading(true);
    try {
      await axios.put(`/void/${transaction.id}`, transaction);
      UpdateVoid.onClose();
      UpdateRefund.onClose();
      getListTransaction();
      getTotalTransaction();
      getBalance();
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps,
      });
    } finally {
      setLoading(false);
    }
  }

  // async function updateStatusTransaction(transaction: Transaction) {
  //   setLoadingUpdateStatus(true);
  //   try {
  //     await axios.put(`/check-status/transaction/${transaction.id}`, {
  //       callback_url: callback_url,
  //     });
  //     toast({
  //       description: 'Update Status Success',
  //       ...defaultSuccessToastProps,
  //     });
  //     modalUpdate.onClose();
  //     getListTransaction();
  //     getTotalTransaction();
  //     getBalance();
  //   } catch (err: any) {
  //     toast({
  //       description: err.response.data.toString(),
  //       ...defaultErrorToastProps,
  //     });
  //   } finally {
  //     setLoadingUpdateStatus(false);
  //   }
  // }

  async function resendWebhookTransaction(transaction: Transaction) {
    setLoadingResendWebhook(true);
    try {
      await axios.put(`/resend-webhook/transaction/${transaction.id}`, {
        callback_url: callback_url,
      });
      toast({
        description: 'Resend Webhook Success',
        ...defaultSuccessToastProps,
      });
      modalResend.onClose();
      getListTransaction();
      getTotalTransaction();
      getBalance();
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps,
      });
    } finally {
      setLoadingResendWebhook(false);
    }
  }

  useEffect(() => {
    if (!range_date[0] || !range_date[1]) {
      return;
    }

    if (moment(range_date[1]).diff(range_date[0], 'days') >= 90) {
      toast({
        description: 'Date cannot be over than 3 months',
        ...defaultErrorToastProps,
      });
      setPage(0);
      setListTransaction({ total: 0, data: [] });
      setTotalTransaction(0);
      setBalance(0);
      return;
    }

    const fetchData = async () => {
      await getListTransaction();
      await getTotalTransaction();
      await getBalance();
    };

    fetchData();
  }, [ref_id, status_transaction, range_date, page, limit, filter]);

  console.log('list', list_transaction);

  return (
    <TemplateAuth merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex direction={'column'} gap={'12px'}>
        <Text fontSize={'1.9em'} fontWeight={900}>
          Transaction
        </Text>
        <Portal>
          {modalRefund(transaction)}
          {modalVoid(transaction)}
          {modalResendWebhook(transaction)}
          {/* {modalUpdateStatus(transaction)} */}
        </Portal>
        <Flex
          borderRadius={'12px'}
          bg={'#FFF'}
          p={'24px 24px'}
          justify={'space-between'}
          alignItems={'center'}
        >
          <Flex gap={'24px'}>
            <Image src={'/icons/transaction-balance.svg'} width={'60px'} />
            <Flex direction={'column'}>
              <Text fontSize={'.9em'}>Total Volume Settled Transaction</Text>
              <Skeleton isLoaded={!loading_balance}>
                <Text fontSize={'24px'} fontWeight={700}>
                  {currencyFormatter.format(balance)}
                </Text>
              </Skeleton>
            </Flex>
          </Flex>
          <Flex direction={'column'}>
            <Text fontSize={'.9em'}>Transaction Count</Text>
            <Skeleton isLoaded={!loading_total_transaction}>
              <Text fontWeight={700} fontSize={'1.2em'} textAlign={'right'}>
                {numberFormatter.format(total_transaction)}
              </Text>
            </Skeleton>
          </Flex>
        </Flex>
        <Flex
          borderRadius={'12px'}
          bg={'#FFF'}
          p={'18px'}
          alignItems={'center'}
          justify={'space-between'}
        >
          <TableSearchFilter
            dates={range_date}
            onDatesChange={setRangeDate}
            status={status_transaction}
            onStatusChange={setStatusTransaction}
            query={ref_id}
            enabledStatusFilter
            onQueryChange={setRefId}
            placeholder={'Partner Reff / Identifier Id'}
          />
          <AButton
            isLoading={loading_download}
            onClick={downloadListTransaction}
            leftIcon={<Image src={'/icons/icon-export.svg'} />}
            color={'white'}
            bg={'#2394E5'}
            _hover={{
              bg: '#AA0000',
            }}
            borderRadius={'8px'}
          >
            Export
          </AButton>
        </Flex>
        <Flex
          borderRadius={'12px'}
          bg={'#FFF'}
          p={'18px'}
          direction={'column'}
          gap={'12px'}
        >
          <XTable
            loading={loading}
            data={{
              header: [
                {
                  label: 'Date and Time',
                  key: 'created_at',
                  renderValue(row: Transaction) {
                    return moment(row.created_at).format('YYYY-MM-DD HH:mm');
                  },
                },
                {
                  label: 'Transaction Number',
                  key: 'id',
                },
                {
                  label: 'Identifier Id',
                  key: 'identifier_id',
                  renderValue(row: Transaction) {
                    return row.identifier_id;
                  },
                },
                {
                  label: 'Partner Reff',
                  key: 'patner_reff',
                  renderValue(row: Transaction) {
                    return row.partner_reff ?? '-';
                    // let dataJsonFormat;

                    // // QRIS
                    // if (row.data_qris.length > 0) {
                    //   dataJsonFormat =
                    //     row.data_qris[0].transaction_id_third_party;
                    // }

                    // // Virtual Account
                    // if (row.data_virtual_account.length > 0) {
                    //   dataJsonFormat =
                    //     row.data_virtual_account[0].transaction_id_third_party;
                    // }

                    // // E-wallet
                    // if (row.data_ewallet.length > 0) {
                    //   dataJsonFormat =
                    //     row.data_ewallet[0].transaction_id_third_party;
                    // }

                    // // OVO
                    // if (row.data_ovo.length > 0) {
                    //   dataJsonFormat =
                    //     row.data_ovo[0].transaction_id_third_party;
                    // }

                    // let parseAfter = dataJsonFormat
                    //   ? JSON.parse(dataJsonFormat)
                    //   : null;
                    // return parseAfter && parseAfter.partner_reff
                    //   ? parseAfter.partner_reff
                    //   : '-';
                  },
                },
                {
                  label : "Reference ID",
                  key : "reference_id",
                  renderValue(row: Transaction) {
                    let dataJsonFormat;

                    if(row.data_qris.length > 0) {
                      dataJsonFormat = row.data_qris[0].reference_id_third_party || "-";
                    } else if(row.data_virtual_account.length > 0) {
                      dataJsonFormat = row.data_virtual_account[0].reference_id_third_party || "-";
                    } else if(row.data_ewallet.length > 0) {
                      dataJsonFormat = row.data_ewallet[0].reference_id_third_party || "-";
                    } else if(row.data_ovo.length > 0) {
                      dataJsonFormat = row.data_ovo[0].reference_id_third_party || "-";
                    } else {
                      dataJsonFormat = '-';
                    }
                    return dataJsonFormat ?? '-';
                  }
                },
                {
                  label: 'Payment Type',
                  key: 'type',
                  renderValue(row: Transaction) {
                    return (
                      <Flex direction={'row'} align={'center'} gap={'8px'}>
                        <Image
                          cursor={'pointer'}
                          width={'25px'}
                          src={`/logos/${row.type?.assign_payment_method?.channel?.photo_file_name?.toLowerCase()}`}
                        />
                        <Text>
                          {row.type?.assign_payment_method?.channel?.name?.toUpperCase()}
                        </Text>
                      </Flex>
                    );

                    /*
                    let method;

                    if (row.type.available_payment_method.group === 'Virtual Account') {
                      method = `${row.type.available_payment_method.name} - ${row.data_virtual_account[0]?.virtual_account_number ?? 'null'}`
                    } else if (row.type.available_payment_method.group === 'QRIS') {
                      method = row.type.available_payment_method.name
                    }

                    return method
                    */
                  },
                },
                {
                  label: 'Fee',
                  key: 'fee',
                  renderValue(row: Transaction) {
                    return currencyFormatter.format(Number(row.fee_final));
                  },
                },
                {
                  label: 'Additional Fee',
                  key: 'additional_fee',
                  renderValue(row: Transaction) {
                    return currencyFormatter.format(
                      Number(row.aditional_fee_final),
                    );
                  },
                },
                {
                  label: 'Total Fee',
                  key: 'fee_final',
                  renderValue(row: Transaction) {
                    return currencyFormatter.format(
                      Number(row.fee_final) + Number(row.aditional_fee_final),
                    );
                  },
                },
                {
                  label: 'Amount',
                  key: 'amount',
                  renderValue(row: Transaction) {
                    return currencyFormatter.format(row.amount);
                  },
                },
                {
                  label: 'Status',
                  key: 'status',
                  renderValue: (row: Transaction) => {
                    const getStatusStyle = (status: string) => {
                      switch (status) {
                        case 'EXPIRED':
                          return <Badge colorScheme="red">EXPIRED</Badge>;
                        case 'SETTLED':
                          return (
                            <Badge colorScheme="green">PAID & SETTLED</Badge>
                          );
                        case 'PAID':
                          return <Badge colorScheme="green">PAID</Badge>;
                        case 'UNPAID':
                          return <Badge>UNPAID</Badge>;
                        case 'FAILED':
                          return <Badge colorScheme="red">FAILED</Badge>;
                        default:
                          return <Badge>UNKNOWN</Badge>;
                      }
                    };

                    const getStatus = (data: any) => {
                      if (
                        moment.utc(moment()).isAfter(row.expiry_date) &&
                        row.success === false &&
                        data[0].status === 'WAITING_FOR_PAYMENT'
                      ) {
                        return 'EXPIRED';
                      } else if (
                        row.success === true &&
                        data[0].status === 'SETTLED'
                      ) {
                        return 'SETTLED';
                      } else if (
                        row.success === false &&
                        data[0].status === 'PAID'
                      ) {
                        return 'PAID';
                      } else if (
                        row.success === false &&
                        data[0].status === 'FAILED'
                      ) {
                        return 'FAILED';
                      } else {
                        return 'UNPAID';
                      }
                    };

                    let status = '';
                    if (row.data_qris.length > 0) {
                      status = getStatus(row.data_qris);
                    } else if (row.data_ewallet.length > 0) {
                      status = getStatus(row.data_ewallet);
                    } else if (row.data_virtual_account.length > 0) {
                      status = getStatus(row.data_virtual_account);
                    } else if (row.data_ovo.length > 0) {
                      status = getStatus(row.data_ovo);
                    }

                    return getStatusStyle(status);
                  },
                },
                {
                  label: 'Action',
                  key: 'id',
                  renderValue(row: Transaction) {
                    // QRIS
                    if (row.data_qris.length > 0) {
                      if (
                        (moment.utc(moment()).isAfter(row.expiry_date) &&
                          row.success !== true &&
                          row.data_qris[0].status === 'WAITING_FOR_PAYMENT') ||
                        row.data_qris[0].status === 'FAILED'
                      ) {
                        return (
                          <Tooltip
                            hasArrow
                            label="Detail Transaction"
                            bg="red.600"
                          >
                            <Image
                              cursor={'pointer'}
                              width={'25px'}
                              src={'/icons/detail-transaction.svg'}
                              onClick={() => {
                                window.location.href = `transaction/${row.id}`;
                              }}
                            />
                          </Tooltip>
                        );
                      } else if (
                        row.data_qris[0].status === 'SETTLED' &&
                        row.success === true
                      ) {
                        return (
                          <Flex direction={'row'} align={'center'} gap={'8px'}>
                            <Tooltip
                              hasArrow
                              label="Resend Webhook"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/resend-status-transaction.svg'}
                                onClick={() => {
                                  setTransaction(row);
                                  setCallbackUrl('');
                                  modalResend.onOpen();
                                }}
                              />
                            </Tooltip>
                            <Tooltip
                              hasArrow
                              label="Detail Transaction"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/detail-transaction.svg'}
                                onClick={() => {
                                  window.location.href = `transaction/${row.id}`;
                                }}
                              />
                            </Tooltip>
                          </Flex>
                        );
                      } else if (row.data_qris[0].status === 'PAID') {
                        return (
                          <Flex direction={'row'} align={'center'} gap={'8px'}>
                            <Tooltip
                              hasArrow
                              label="Resend Webhook"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/resend-status-transaction.svg'}
                                onClick={() => {
                                  setTransaction(row);
                                  setCallbackUrl('');
                                  modalResend.onOpen();
                                }}
                              />
                            </Tooltip>
                            {/* <Tooltip
                              hasArrow
                              label="Update Status"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/update-status-transaction.svg'}
                                onClick={() => {
                                  setTransaction(row);
                                  setCallbackUrl('');
                                  modalUpdate.onOpen();
                                }}
                              />
                            </Tooltip> */}
                            <Tooltip
                              hasArrow
                              label="Detail Transaction"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/detail-transaction.svg'}
                                onClick={() => {
                                  window.location.href = `transaction/${row.id}`;
                                }}
                              />
                            </Tooltip>
                          </Flex>
                        );
                      } else if (
                        row.data_qris[0].status === 'WAITING_FOR_PAYMENT'
                      ) {
                        return (
                          <Flex direction={'row'} align={'center'} gap={'8px'}>
                            {/* <Tooltip
                              hasArrow
                              label="Update Status"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/update-status-transaction.svg'}
                                onClick={() => {
                                  setTransaction(row);
                                  setCallbackUrl('');
                                  modalUpdate.onOpen();
                                }}
                              />
                            </Tooltip> */}
                            <Tooltip
                              hasArrow
                              label="Detail Transaction"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/detail-transaction.svg'}
                                onClick={() => {
                                  window.location.href = `transaction/${row.id}`;
                                }}
                              />
                            </Tooltip>
                          </Flex>
                        );
                      }
                    }

                    // Virtual Account
                    if (row.data_virtual_account.length > 0) {
                      if (
                        (moment.utc(moment()).isAfter(row.expiry_date) &&
                          row.success !== true &&
                          row.data_virtual_account[0].status ===
                          'WAITING_FOR_PAYMENT') ||
                        row.data_virtual_account[0].status === 'FAILED'
                      ) {
                        return (
                          <Tooltip
                            hasArrow
                            label="Detail Transaction"
                            bg="red.600"
                          >
                            <Image
                              cursor={'pointer'}
                              width={'25px'}
                              src={'/icons/detail-transaction.svg'}
                              onClick={() => {
                                window.location.href = `transaction/${row.id}`;
                              }}
                            />
                          </Tooltip>
                        );
                      } else if (
                        row.data_virtual_account[0].status === 'SETTLED' &&
                        row.success === true
                      ) {
                        return (
                          <Flex direction={'row'} align={'center'} gap={'8px'}>
                            <Tooltip
                              hasArrow
                              label="Resend Webhook"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/resend-status-transaction.svg'}
                                onClick={() => {
                                  setTransaction(row);
                                  setCallbackUrl('');
                                  modalResend.onOpen();
                                }}
                              />
                            </Tooltip>
                            <Tooltip
                              hasArrow
                              label="Detail Transaction"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/detail-transaction.svg'}
                                onClick={() => {
                                  window.location.href = `transaction/${row.id}`;
                                }}
                              />
                            </Tooltip>
                          </Flex>
                        );
                      } else if (
                        row.data_virtual_account[0].status === 'PAID'
                      ) {
                        return (
                          <Flex direction={'row'} align={'center'} gap={'8px'}>
                            <Tooltip
                              hasArrow
                              label="Resend Webhook"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/resend-status-transaction.svg'}
                                onClick={() => {
                                  setTransaction(row);
                                  setCallbackUrl('');
                                  modalResend.onOpen();
                                }}
                              />
                            </Tooltip>
                            {/* <Tooltip
                              hasArrow
                              label="Update Status"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/update-status-transaction.svg'}
                                onClick={() => {
                                  setTransaction(row);
                                  setCallbackUrl('');
                                  modalUpdate.onOpen();
                                }}
                              />
                            </Tooltip> */}
                            <Tooltip
                              hasArrow
                              label="Detail Transaction"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/detail-transaction.svg'}
                                onClick={() => {
                                  window.location.href = `transaction/${row.id}`;
                                }}
                              />
                            </Tooltip>
                          </Flex>
                        );
                      } else if (
                        row.data_virtual_account[0].status ===
                        'WAITING_FOR_PAYMENT'
                      ) {
                        return (
                          <Flex direction={'row'} align={'center'} gap={'8px'}>
                            {/* <Tooltip
                              hasArrow
                              label="Update Status"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/update-status-transaction.svg'}
                                onClick={() => {
                                  setTransaction(row);
                                  setCallbackUrl('');
                                  modalUpdate.onOpen();
                                }}
                              />
                            </Tooltip> */}
                            <Tooltip
                              hasArrow
                              label="Detail Transaction"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/detail-transaction.svg'}
                                onClick={() => {
                                  window.location.href = `transaction/${row.id}`;
                                }}
                              />
                            </Tooltip>
                          </Flex>
                        );
                      }
                    }

                    // E-Wallet
                    if (row.data_ewallet.length > 0) {
                      if (
                        (moment.utc(moment()).isAfter(row.expiry_date) &&
                          row.success !== true &&
                          row.data_ewallet[0].status ===
                          'WAITING_FOR_PAYMENT') ||
                        row.data_ewallet[0].status === 'FAILED'
                      ) {
                        return (
                          <Tooltip
                            hasArrow
                            label="Detail Transaction"
                            bg="red.600"
                          >
                            <Image
                              cursor={'pointer'}
                              width={'25px'}
                              src={'/icons/detail-transaction.svg'}
                              onClick={() => {
                                window.location.href = `transaction/${row.id}`;
                              }}
                            />
                          </Tooltip>
                        );
                      } else if (
                        row.data_ewallet[0].status === 'SETTLED' &&
                        row.success === true
                      ) {
                        return (
                          <Flex direction={'row'} align={'center'} gap={'8px'}>
                            <Tooltip
                              hasArrow
                              label="Resend Webhook"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/resend-status-transaction.svg'}
                                onClick={() => {
                                  setTransaction(row);
                                  setCallbackUrl('');
                                  modalResend.onOpen();
                                }}
                              />
                            </Tooltip>
                            <Tooltip
                              hasArrow
                              label="Detail Transaction"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/detail-transaction.svg'}
                                onClick={() => {
                                  window.location.href = `transaction/${row.id}`;
                                }}
                              />
                            </Tooltip>
                          </Flex>
                        );
                      } else if (row.data_ewallet[0].status === 'PAID') {
                        return (
                          <Flex direction={'row'} align={'center'} gap={'8px'}>
                            <Tooltip
                              hasArrow
                              label="Resend Webhook"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/resend-status-transaction.svg'}
                                onClick={() => {
                                  setTransaction(row);
                                  setCallbackUrl('');
                                  modalResend.onOpen();
                                }}
                              />
                            </Tooltip>
                            {/* <Tooltip
                              hasArrow
                              label="Update Status"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/update-status-transaction.svg'}
                                onClick={() => {
                                  setTransaction(row);
                                  setCallbackUrl('');
                                  modalUpdate.onOpen();
                                }}
                              />
                            </Tooltip> */}
                            <Tooltip
                              hasArrow
                              label="Detail Transaction"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/detail-transaction.svg'}
                                onClick={() => {
                                  window.location.href = `transaction/${row.id}`;
                                }}
                              />
                            </Tooltip>
                          </Flex>
                        );
                      } else if (
                        row.data_ewallet[0].status === 'WAITING_FOR_PAYMENT'
                      ) {
                        return (
                          <Flex direction={'row'} align={'center'} gap={'8px'}>
                            {/* <Tooltip
                              hasArrow
                              label="Update Status"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/update-status-transaction.svg'}
                                onClick={() => {
                                  setTransaction(row);
                                  setCallbackUrl('');
                                  modalUpdate.onOpen();
                                }}
                              />
                            </Tooltip> */}
                            <Tooltip
                              hasArrow
                              label="Detail Transaction"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/detail-transaction.svg'}
                                onClick={() => {
                                  window.location.href = `transaction/${row.id}`;
                                }}
                              />
                            </Tooltip>
                          </Flex>
                        );
                      }
                    }

                    // OVO
                    if (row.data_ovo.length > 0) {
                      if (
                        (moment.utc(moment()).isAfter(row.expiry_date) &&
                          row.success !== true &&
                          row.data_ovo[0].status === 'WAITING_FOR_PAYMENT') ||
                        row.data_ovo[0].status === 'FAILED'
                      ) {
                        return (
                          <Tooltip
                            hasArrow
                            label="Detail Transaction"
                            bg="red.600"
                          >
                            <Image
                              cursor={'pointer'}
                              width={'25px'}
                              src={'/icons/detail-transaction.svg'}
                              onClick={() => {
                                window.location.href = `transaction/${row.id}`;
                              }}
                            />
                          </Tooltip>
                        );
                      } else if (
                        row.data_ovo[0].status === 'SETTLED' &&
                        row.success === true
                      ) {
                        return (
                          <Flex direction={'row'} align={'center'} gap={'8px'}>
                            <Tooltip
                              hasArrow
                              label="Resend Webhook"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/resend-status-transaction.svg'}
                                onClick={() => {
                                  setTransaction(row);
                                  setCallbackUrl('');
                                  modalResend.onOpen();
                                }}
                              />
                            </Tooltip>
                            <Tooltip
                              hasArrow
                              label="Detail Transaction"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/detail-transaction.svg'}
                                onClick={() => {
                                  window.location.href = `transaction/${row.id}`;
                                }}
                              />
                            </Tooltip>
                          </Flex>
                        );
                      } else if (row.data_ovo[0].status === 'PAID') {
                        return (
                          <Flex direction={'row'} align={'center'} gap={'8px'}>
                            <Tooltip
                              hasArrow
                              label="Resend Webhook"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/resend-status-transaction.svg'}
                                onClick={() => {
                                  setTransaction(row);
                                  setCallbackUrl('');
                                  modalResend.onOpen();
                                }}
                              />
                            </Tooltip>
                            {/* <Tooltip
                              hasArrow
                              label="Update Status"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/update-status-transaction.svg'}
                                onClick={() => {
                                  setTransaction(row);
                                  setCallbackUrl('');
                                  modalUpdate.onOpen();
                                }}
                              />
                            </Tooltip> */}
                            <Tooltip
                              hasArrow
                              label="Detail Transaction"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/detail-transaction.svg'}
                                onClick={() => {
                                  window.location.href = `transaction/${row.id}`;
                                }}
                              />
                            </Tooltip>
                          </Flex>
                        );
                      } else if (
                        row.data_ovo[0].status === 'WAITING_FOR_PAYMENT'
                      ) {
                        return (
                          <Flex direction={'row'} align={'center'} gap={'8px'}>
                            {/* <Tooltip
                              hasArrow
                              label="Update Status"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/update-status-transaction.svg'}
                                onClick={() => {
                                  setTransaction(row);
                                  setCallbackUrl('');
                                  modalUpdate.onOpen();
                                }}
                              />
                            </Tooltip> */}
                            <Tooltip
                              hasArrow
                              label="Detail Transaction"
                              bg="red.600"
                            >
                              <Image
                                cursor={'pointer'}
                                width={'25px'}
                                src={'/icons/detail-transaction.svg'}
                                onClick={() => {
                                  window.location.href = `transaction/${row.id}`;
                                }}
                              />
                            </Tooltip>
                          </Flex>
                        );
                      }
                    }
                  },
                },
              ],
              data: list_transaction.data,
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
      <ModalExportLoading
        setOnModalReady={setModalExport}
        progressExport={progressExport}
      />
    </TemplateAuth>
  );

  function modalResendWebhook(transaction: Transaction) {
    return (
      <Modal
        isOpen={modalResend.isOpen}
        onClose={modalResend.onClose}
        isCentered
      >
        <ModalOverlay />
        <ModalContent>
          <Flex py={6}>
            <Image
              src={'/icons/icon-popup-url-circle.svg'}
              mr={3}
              width={'80px'}
              pl={6}
            ></Image>
            <Text my={'auto'} fontWeight={'bold'} fontSize={'xl'}>
              Resend Webhook
            </Text>
          </Flex>
          <ModalCloseButton />
          <ModalBody pb={6}>
            <FormControl>
              <XForm
                forms={[
                  {
                    type: 'text',
                    key: 'callback_url',
                    placeholder: 'If you want to change the callback url',
                    label: 'URL Webhook (Optional)',
                    required: false,
                    value: callback_url,
                    onChange(url_webhook: string) {
                      setCallbackUrl(url_webhook);
                    },
                  },
                ]}
              />
            </FormControl>
          </ModalBody>

          <ModalFooter>
            <Button
              onClick={modalResend.onClose}
              color={'white'}
              bgColor={'#2394E5'}
              mr={3}
            >
              Cancel
            </Button>
            <Button
              isLoading={loading_resend_webhook}
              bgColor={'white'}
              color={'#2394E5'}
              border={'solid 1px #2394E5'}
              onClick={() => {
                resendWebhookTransaction(transaction);
              }}
            >
              Send Webhook
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    );
  }

  // function modalUpdateStatus(transaction: Transaction) {
  //   return (
  //     <Modal
  //       isOpen={modalUpdate.isOpen}
  //       onClose={modalUpdate.onClose}
  //       isCentered
  //     >
  //       <ModalOverlay />
  //       <ModalContent>
  //         <Flex py={6}>
  //           <Image
  //             src={'/icons/icon-popup-url-circle.svg'}
  //             mr={3}
  //             width={'80px'}
  //             pl={6}
  //           ></Image>
  //           <Text my={'auto'} fontWeight={'bold'} fontSize={'xl'}>
  //             Update Status
  //           </Text>
  //         </Flex>
  //         <ModalCloseButton />
  //         <ModalBody pb={6}>
  //           <FormControl>
  //             <XForm
  //               forms={[
  //                 {
  //                   type: 'text',
  //                   key: 'callback_url',
  //                   placeholder: 'If you want to change the callback url',
  //                   label: 'URL Webhook (Optional)',
  //                   required: false,
  //                   value: callback_url,
  //                   onChange(url_webhook: string) {
  //                     setCallbackUrl(url_webhook);
  //                   },
  //                 },
  //               ]}
  //             />
  //           </FormControl>
  //         </ModalBody>

  //         <ModalFooter>
  //           <Button
  //             onClick={modalUpdate.onClose}
  //             color={'white'}
  //             bgColor={'#E70000'}
  //             mr={3}
  //           >
  //             Cancel
  //           </Button>
  //           <Button
  //             isLoading={loading_update_status}
  //             bgColor={'white'}
  //             color={'#E70000'}
  //             border={'solid 1px #E70000'}
  //             onClick={() => {
  //               updateStatusTransaction(transaction);
  //             }}
  //           >
  //             Update Status
  //           </Button>
  //         </ModalFooter>
  //       </ModalContent>
  //     </Modal>
  //   );
  // }

  function action(transaction: Transaction) {
    return (
      <Popover variant={'responsive'}>
        <PopoverTrigger>
          <Text ml={1} cursor={'pointer'}>
            ...
          </Text>
        </PopoverTrigger>
        <Portal>
          <PopoverContent>
            <PopoverBody>
              <Flex direction={'column'} gap={3} mr={2}>
                <Flex
                  align={'center'}
                  position={'relative'}
                  cursor={'pointer'}
                // onClick={() => {
                //   // setTransaction(transaction);
                //   // UpdateVoid.onOpen();

                //   route.push({ pathname: `transaction/${transaction.id}` });
                // }}
                >
                  <Link href={`transaction/${transaction.id}`}>
                    <Text ml={2}>Detail</Text>
                  </Link>
                </Flex>
                <Flex align={'center'} position={'relative'} cursor={'pointer'}>
                  {/* settle */}
                  {/* {transaction.settlement.length > 0
                    ? moment().diff(moment(transaction.created_at), 'days') <
                        4 && <Text ml={2} onClick={() => {
                          setTransaction(transaction);
                          UpdateRefund.onOpen();
                        }}>Refund</Text>
                    : ''
                  } */}
                  {/* unpaid */}
                  {/* {
                     (moment().diff(moment(transaction.created_at), 'days') <
                     1 && moment.utc(moment()).isBefore(transaction.expiry_date) && transaction.settlement.length === 0 && transaction.success !== true)
                     &&
                     <Text ml={2} onClick={() => {
                      setTransaction(transaction);
                      UpdateVoid.onOpen();
                     }}>Void</Text>
                  } */}
                  {/* paid */}
                  {/* {
                     (moment().diff(moment(transaction.created_at), 'days') <
                     1 && transaction.settlement.length === 0 && transaction.success === true)
                     &&
                     <Text ml={2} onClick={() => {
                      setTransaction(transaction);
                      UpdateVoid.onOpen();
                     }}>Void</Text>
                  } */}
                </Flex>
              </Flex>
            </PopoverBody>
          </PopoverContent>
        </Portal>
      </Popover>
    );
  }

  function modalRefund(transaction: Transaction) {
    return (
      <Modal
        isOpen={UpdateRefund.isOpen}
        onClose={UpdateRefund.onClose}
        isCentered
      >
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Refund</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Text mb={5}>
              Your about to refund this transaction, are you sure?
            </Text>
            <XFormLabel label="Select Reason" required={true}>
              <RadioGroup defaultValue="2" mt={1} mb={5}>
                <Stack spacing={1} direction="column">
                  <Radio colorScheme="blue" value="1">
                    Wrong Input
                  </Radio>
                  <Radio colorScheme="blue" value="2">
                    Cance Transaction
                  </Radio>
                  <Radio colorScheme="blue" value="3">
                    Other
                  </Radio>
                </Stack>
              </RadioGroup>
            </XFormLabel>
            <XInputText label="Notes" placeholder="Write Note" key="notes" />
          </ModalBody>
          <ModalFooter>
            <Flex flex={1} justify={'space-around'}>
              <AButton
                isLoading={loading}
                variant={'outline'}
                borderColor={'#FF3B3B'}
                color={'#FF3B3B'}
                onClick={UpdateRefund.onClose}
              >
                <Text mx={5}>Cancel</Text>
              </AButton>
              <AButton
                isLoading={loading}
                variant={'confirm'}
                color={'#fff'}
                onClick={submitVoid}
              >
                <Text mx={5}>Confirm</Text>
              </AButton>
            </Flex>
          </ModalFooter>
        </ModalContent>
      </Modal>
    );
  }

  function modalVoid(transaction: Transaction) {
    return (
      <Modal isOpen={UpdateVoid.isOpen} onClose={UpdateVoid.onClose} isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Void</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Text mb={5}>
              Your about to void this transaction, are you sure?
            </Text>
            <XFormLabel label="Select Reason" required={true}>
              <RadioGroup defaultValue="2" mt={1} mb={5}>
                <Stack spacing={1} direction="column">
                  <Radio colorScheme="blue" value="1">
                    Wrong Input
                  </Radio>
                  <Radio colorScheme="blue" value="2">
                    Cance Transaction
                  </Radio>
                  <Radio colorScheme="blue" value="3">
                    Other
                  </Radio>
                </Stack>
              </RadioGroup>
            </XFormLabel>
            <XInputText label="Notes" placeholder="Write Note" key="notes" />
          </ModalBody>
          <ModalFooter>
            <Flex flex={1} justify={'space-around'}>
              <AButton
                isLoading={loading}
                variant={'outline'}
                borderColor={'#FF3B3B'}
                color={'#FF3B3B'}
                onClick={UpdateVoid.onClose}
              >
                <Text mx={5}>Cancel</Text>
              </AButton>
              <AButton
                isLoading={loading}
                variant={'confirm'}
                color={'#fff'}
                onClick={submitVoid}
              >
                <Text mx={5}>Confirm</Text>
              </AButton>
            </Flex>
          </ModalFooter>
        </ModalContent>
      </Modal>
    );
  }
}
