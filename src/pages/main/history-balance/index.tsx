import { AButton } from '@/components/button/AButton';
import { formatRupiah } from '@/components/input-number';
import { Pagination } from '@/components/pagination/Pagination';
import { XTable } from '@/components/table/XTable';
import { TemplateAuth } from '@/template-auth';
import { TableSearchFilter } from '@/components/table-search-filter/TableSearchFilter';
import {
  defaultErrorToastProps,
  IPagination,
} from '@/util';
import {
  Badge,
  Flex,
  Image,
  Text,
  useToast,
} from '@chakra-ui/react';
import axios from 'axios';
import moment from 'moment';
import { useCallback, useEffect, useState } from 'react';
import {
  generateGetServerSideProps,
  WithMerchantPageProps,
} from '../../../../cookies.util';
import { OnModalReady } from '@/components/modal/ModalInfo';
import { ModalExportLoading } from '@/components/modal/ModalExportLoading';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { HistoryBalance } from 'data-design/src/entity/HistoryBalance.entity';

export const getServerSideProps = generateGetServerSideProps('History Balance');


export default function (props: WithMerchantPageProps) {
  const [loading_download, setLoadingDownload] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [list_balance_history, setListBalanceHistory] = useState<
    IPagination<HistoryBalance>
  >({
    total: 0,
    data: [],
  });
  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(10);
  const [ref_id, setRefId] = useState<string>('');
  const [status_transaction, setStatusTransaction] = useState<string>('all_status');
  const [range_date, setRangeDate] = useState<Date[]>([
    moment().startOf('month').toDate(),
    moment().endOf('month').toDate(),
  ]);
  const [modalExport, setModalExport] = useState<OnModalReady | null>(null);
  const [progressExport, setProgressExport] = useState<number>(0);
  const total_page = Math.ceil(list_balance_history.total / limit);

  const SourceOptions =
    [
      {
        label: 'All Type',
        value: 'all_status',
      },
      {
        label: 'Cash In',
        value: 'CASH_IN',
      },
      {
        label: 'Cash Out',
        value: 'CASH_OUT',
      },
      {
        label: 'Refund',
        value: 'REFUND',
      },
      {
        label: 'Cashback',
        value: 'CASHBACK',
      },
      {
        label: 'Correction',
        value: 'CORRECTION',
      },
    ]

  const toast = useToast();

  const onLimitChangeHandler = (el: number) => {
    setLimit(el);
    setPage(0);
  };

  async function downloadListBalanceHistory() {
    setLoadingDownload(true);

    try {
      const totalData = list_balance_history.total ?? 0;

      if (totalData === 0) {
        toast({
          description: 'No balance history found for export.',
          ...defaultErrorToastProps,
        });
        return;
      }

      modalExport?.open();
      const limitData: number | any = process.env.LIMIT_EXPORT_DATA ?? 25000;
      const totalFile = Math.ceil(totalData / limitData);

      const take = parseInt(limitData);
      let skip = 0;

      const bufferList = [];

      for (let i = 1; i <= totalFile; i++) {
        const data = await axios.get('/balance/history/export', {
          params: {
            search: ref_id,
            status: status_transaction !== 'all_status' ? status_transaction : undefined,
            start_date: moment(range_date[0]).format('DD/MM/YYYY'),
            end_date: moment(range_date[1]).format('DD/MM/YYYY'),
            limit: take,
            offset: skip,
          },
        });
        bufferList.push(data.data.buffer);
        skip = skip + take;
        setProgressExport((i / totalFile) * 100);
      }

      const zip = new JSZip();

      let i = 1;
      bufferList.forEach((file: any) => {
        zip.file(`Balance History Part ${i}.xlsx`, file.data);
        i = i + 1;
      });

      const content = await zip.generateAsync({ type: 'blob' });
      setTimeout(() => {
        saveAs(
          content,
          `Merchant Balance History ${moment().format(
            'DD-MM-YYYY HH-mm-ss',
          )}.zip`,
        );
      }, 1000);
      setLoadingDownload(false);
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
        setLoading(false);
        setProgressExport(0);
        setLoadingDownload(false);
        modalExport?.close();
      }, 1000);
    }
  }

  const getListBalanceHistory = useCallback(async () => {
    setLoading(true);
    try {
      setListBalanceHistory(
        (
          await axios.get('/balance-history', {
            params: {
              search: ref_id,
              status: status_transaction !== 'all_status' ? status_transaction : undefined,
              start_date: moment(range_date[0]).format('DD/MM/YYYY'),
              end_date: moment(range_date[1]).format('DD/MM/YYYY'),
              limit,
              offset: page * limit,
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
      setLoading(false);
    }
  }, [ref_id, status_transaction, range_date, limit, page, toast]);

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
        setListBalanceHistory({ total: 0, data: [] });
        return;
      }
  
      const fetchData = async () => {
        await getListBalanceHistory();
      };
  
      fetchData();
  }, [ref_id, status_transaction, range_date, limit, page]);

  return (
    <TemplateAuth merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex direction={'column'} gap={'12px'}>
        <Flex align={'center'} justify={'space-between'}>
          <Text fontSize={'1.9em'} fontWeight={900}>
            History Balance
          </Text>
        </Flex>

        {/* Search and Filter Section */}
        <Flex
          borderRadius={'12px'}
          bg={'#FFF'}
          p={'18px'}
          direction={'column'}
          gap={'12px'}
        >
          <Flex
            borderRadius={'12px'}
            bg={'#FFF'}
            p={'12px'}
            alignItems={'center'}
            justify={'space-between'}
            boxShadow={'0px 0px 16px rgba(0, 0, 0, 0.04)'}
          >
            <TableSearchFilter
              dates={range_date}
              onDatesChange={(dates) => {
                setRangeDate(dates);
                setPage(0);
              }}
              status={status_transaction}
              onStatusChange={(status) => {
                setStatusTransaction(status);
                setPage(0);
              }}
              query={ref_id}
              enabledStatusFilter
              options={SourceOptions}
              onQueryChange={(value) => {
                setRefId(value);
                setPage(0);
              }}
              placeholder={'Search id, reff..'}
            />

            <AButton
              isLoading={loading_download}
              onClick={downloadListBalanceHistory}
              leftIcon={<Image src={'/icons/icon-export.svg'} />}
              bg={'#2394E5'}
              _hover={{
                bg: '#0161A5',
              }}
              borderRadius={'8px'}
              color={'white'}
            >
              Export
            </AButton>
          </Flex>

          <XTable
            loading={loading}
            data={{
              header: [
                {
                  label: 'Identifier ID',
                  key: 'identifier_id',
                  renderValue(row: HistoryBalance) {
                    return row.identifier_id || '-';
                  },
                },
                {
                  label: 'Merchant Reff',
                  key: 'merchant_reff',
                  renderValue(row: HistoryBalance) {
                    return row.merchant_reff || '-';
                  },
                },
                {
                  label: 'Transaction Time',
                  key: 'transaction_time',
                  renderValue(row: HistoryBalance) {
                    return row.created_at ? moment(row.created_at).format('DD MMM YYYY, HH:mm') : '-';
                  },
                },
                {
                  label: 'Partner Reff',
                  key: 'partner_reff',
                  renderValue(row: HistoryBalance) {
                    return row.partner_reff || '-';
                  },
                },
                {
                  label: 'Type',
                  key: 'type',
                  renderValue: (row: HistoryBalance) => {
                    const getTypeStyle = (type: string) => {
                      switch (type) {
                        case 'CASH_IN':
                          return <Badge colorScheme="green">{type}</Badge>;
                        case 'CASH_OUT':
                          return <Badge colorScheme="red">{type}</Badge>;
                        case 'CORRECTION':
                          return <Badge colorScheme="orange">{type}</Badge>;
                        case 'CASHBACK':
                          return <Badge colorScheme="purple">{type}</Badge>;
                        case 'REFUND':
                          return <Badge colorScheme="gray">{type}</Badge>;
                        default:
                          return <Badge>{type}</Badge>;
                      }
                    };

                    return getTypeStyle(row.source);
                  },
                },
                {
                  label: 'Balance In/Out',
                  key: 'balance_in_out',
                  renderValue(row: HistoryBalance) {
                    let colorScheme = "green";
                    let sign = "+";
                    if (row?.source === "CASH_OUT") {
                      colorScheme = "red";
                      sign = "-";
                    } else if (row?.source === "REFUND") {
                      colorScheme = "grey";
                      sign = "⏎";
                    } else if (row?.identifier_id?.includes("DEBIT")) {
                      colorScheme = "red";
                      sign = "-"
                    }

                    return (
                      <Text color={colorScheme}>
                        {sign}{" "}
                        {formatRupiah(Number(row?.amount_final))}
                      </Text>
                    );
                  },
                },
                {
                  label: 'Last Balance',
                  key: 'last_balance',
                  renderValue(row: HistoryBalance) {
                    return formatRupiah(row.last_balance || 0);
                  },
                },
              ],
              data: list_balance_history.data,
            }}
          />
          <Pagination
            page={page}
            numberOfPages={total_page}
            limit={limit}
            onLimitChange={onLimitChangeHandler}
            onPageChange={setPage}
          />
        </Flex>
        <ModalExportLoading
          setOnModalReady={setModalExport}
          progressExport={progressExport}
        />
      </Flex>
    </TemplateAuth>
  );
}