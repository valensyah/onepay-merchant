import { Flex, Image, Text, useToast } from '@chakra-ui/react';
import { XTable } from '../table/XTable';
import moment from 'moment';
import { currencyFormatter, formatRupiah } from '../input-number';
import { BackgroundColumn, FontColor } from '../table/interface';
import { Pagination } from '../pagination/Pagination';
import { useCallback, useEffect, useRef, useState } from 'react';
import { defaultErrorToastProps, IPagination } from '@/util';
import { AButton } from '../button/AButton';
import { XInputRangeDate } from '../form/input/XInputRangeDate';
import axios from 'axios';
import {
  TopupTransaction,
  TopupTransactionStatus,
} from 'data-design/src/entity/TopupTransaction.entity';
import { XInputText } from '../form/input/XInputText';
import { debounce } from 'lodash';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { OnModalReady } from '@/components/modal/ModalInfo';
import { ModalExportLoading } from '@/components/modal/ModalExportLoading';
import { useDateRange } from '@/hooks/useDateRange';

type Props = {
  onFilterChange: (range_date: Date[]) => void;
};

export function TopUpHistoryTable({ onFilterChange }: Props) {
  const isFirstOpen = useRef(true);

  const toast = useToast();

  const [q, setQ] = useState<string>('');
  const [optionsBank, setOptionsBank] = useState<
    { label: string; value: string }[]
  >([]);
  const [queryBank, setQueryBank] = useState<string>('');
  const { range_date, setRangeDate } = useDateRange();
  const [loading_download, setLoadingDownload] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(10);
  const [list_top_up, setListTopUp] = useState<IPagination<TopupTransaction>>({
    total: 0,
    data: [],
  });
  const [modalExport, setModalExport] = useState<OnModalReady | null>(null);
  const [progressExport, setProgressExport] = useState<number>(0);

  const total_page = Math.ceil(list_top_up.total / limit);

  const getListTopUp = useCallback(async () => {
    setLoading(true);

    if (!range_date[0] || !range_date[1]) return;
    if (moment(range_date[1]).diff(range_date[0], 'days') >= 90) {
      toast({
        description: 'Date cannot be over than 3 months',
        ...defaultErrorToastProps,
      });
      return;
    }

    const start_date = moment(range_date[0]).format('YYYY-MM-DD');
    const end_date = moment(range_date[1]).format('YYYY-MM-DD');
    try {
      const response = await axios.get('/finance/top-up-history', {
        params: {
          limit,
          offset: page * limit,
          start_date: start_date,
          end_date: end_date,
          search: q,
          bank_name: queryBank,
        },
      });

      setListTopUp(response.data);
      if (!isFirstOpen.current) {
        onFilterChange(range_date);
      }

      if (response.data.data.length === 0) {
        toast({
          description: 'Data not found or empty',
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
  }, [q, range_date, page, limit, toast]);

  const debouncedGetListTopUp = useCallback(debounce(getListTopUp, 300), [
    getListTopUp,
  ]);

  useEffect(() => {
    debouncedGetListTopUp();
    return () => {
      debouncedGetListTopUp.cancel();
    };
  }, [debouncedGetListTopUp]);

  // Reset page to 0 when filters change
  useEffect(() => {
    setPage(0);
  }, [q, queryBank, range_date]);

  useEffect(() => {
    setOptionsBank(
      Array.from(
        new Set(
          list_top_up.data.map(
            (trx: TopupTransaction) => trx.pra_topup?.topup_method?.name,
          ),
        ),
      )
        .filter((bankName) => bankName) // Hapus nilai null atau undefined
        .map((bankName) => ({
          label: bankName.toUpperCase(),
          value: bankName.toUpperCase(),
        })),
    );
  }, [list_top_up.data]);

  const downloadListTopup = async () => {
    setLoadingDownload(true);

    if (!range_date[0] || !range_date[1]) return;
    if (moment(range_date[1]).diff(range_date[0], 'days') >= 90) {
      toast({
        description: 'Date cannot be over than 3 months',
        ...defaultErrorToastProps,
      });
      return;
    }

    const start_date = moment(range_date[0]).format('YYYY-MM-DD');
    const end_date = moment(range_date[1]).format('YYYY-MM-DD');

    try {
      const totalData = list_top_up.total ?? 0;

      if (totalData === 0) {
        console.log(process.env.LIMIT_EXPORT_DATA ?? 25000);
        toast({
          description: 'No transactions found for export.',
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
        const excel = await axios.get('/finance/topup-export', {
          params: {
            limit: take,
            offset: skip,
            start_date: start_date,
            end_date: end_date,
            search: q,
            bank_name: queryBank,
          },
        });

        bufferList.push(excel.data.buffer);
        skip = skip + take;
        setProgressExport((i / totalFile) * 100);
      }
      const zip = new JSZip();

      let i = 1;
      bufferList.forEach((file: any) => {
        zip.file(`TopUp List Part ${i}.xlsx`, file.data);
        i = i + 1;
      });

      const content = await zip.generateAsync({ type: 'blob' });
      setTimeout(() => {
        saveAs(
          content,
          `Topup List ${moment().format('DD-MM-YYYY HH-mm-ss')}.zip`,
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
        modalExport?.close();
      }, 1000);
    }
  };

  useEffect(() => {
    if (isFirstOpen.current) {
      isFirstOpen.current = false;
    }
  }, []);

  return (
    <Flex direction={'column'}>
      <Flex
        borderRadius={'12px'}
        bg={'#FFF'}
        p={'18px'}
        alignItems={'center'}
        justify={'space-between'}
      >
        <Flex alignItems={'center'} gap={'5px'}>
          <XInputText
            leftItem={
              <Image
                ml={'12px'}
                w={'20px'}
                h={'20px'}
                objectFit={'contain'}
                src={'/icons/icon-search.svg'}
              />
            }
            key={''}
            value={q}
            onChange={(value: string) => setQ(value)}
            placeholder={'Search patner reff'}
            style={{
              paddingTop: '5px',
              paddingBottom: '5px',
              paddingLeft: '36px',
              width: '250px',
              marginRight: '5px',
            }}
          />

          <XInputRangeDate
            rightItem={
              <Image
                mr={'12px'}
                w={'20px'}
                h={'20px'}
                objectFit={'contain'}
                src={'/icons/icon-calendar.svg'}
              />
            }
            type={'range-date'}
            dates={range_date}
            onDateChange={setRangeDate}
            key={''}
            style={{
              paddingRight: '36px',
              width: '250px',
              marginLeft: '5px',
            }}
          />
        </Flex>
        <Flex>
          <AButton
            isLoading={loading_download}
            onClick={downloadListTopup}
            leftIcon={<Image src={'/icons/icon-export.svg'} />}
            color={'white'}
            bg={'#2394E5'}
            _hover={{
              bg: '#0161A5',
            }}
            borderRadius={'8px'}
          >
            Export
          </AButton>
        </Flex>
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
                label: 'Created At',
                key: 'created_at',
                renderValue(row: TopupTransaction) {
                  return moment(row.created_at).format('DD MMMM YYYY HH:mm');
                },
              },
              {
                label: 'Transaction ID',
                key: 'id',
                renderValue(row: TopupTransaction) {
                  return row.id;
                },
              },
              {
                label: 'Patner Reff',
                key: 'partner_reff',
                renderValue(row: TopupTransaction) {
                  return row.partner_reff;
                },
              },
              {
                label: 'Amount Top Up',
                key: 'nominal_topup',
                renderValue(row: TopupTransaction) {
                  return formatRupiah(row.amount);
                },
              },
              {
                label: 'Service Fee',
                key: 'service_fee',
                renderValue(row: TopupTransaction) {
                  return formatRupiah(
                    Number(row.fee_final) + Number(row.aditional_fee_final),
                  );
                },
              },
              {
                label: 'Status',
                key: 'status',
                renderValue(row: TopupTransaction) {
                  return row.status;
                },
                backgroundColumnCustom: (row: TopupTransaction) => {
                  return row.status === TopupTransactionStatus.SUCCESS
                    ? BackgroundColumn.ACTIVE
                    : BackgroundColumn.DEFAULT;
                },
                fontColorCostum: (row: TopupTransaction) => {
                  return row.status === TopupTransactionStatus.SUCCESS
                    ? FontColor.GREEN
                    : FontColor.DEFAULT;
                },
                fontWeightCustom: (row: TopupTransaction) => {
                  return row.status === TopupTransactionStatus.SUCCESS
                    ? '700'
                    : '400';
                },
              },
              {
                label: 'Payment Channel',
                key: 'payment_channel',
                renderValue(row: TopupTransaction) {
                  return (
                    <Flex direction={'row'} align={'center'} gap={'8px'}>
                      <Image
                        cursor={'pointer'}
                        width={'25px'}
                        src={`/logos/${row.pra_topup?.assign_payment_method?.channel?.photo_file_name?.toLowerCase()}`}
                      />
                      <Text>{row.virtual_account}</Text>
                    </Flex>
                  );
                },
              },
            ],
            data: list_top_up.data,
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
      <ModalExportLoading
        setOnModalReady={setModalExport}
        progressExport={progressExport}
      />
    </Flex>
  );
}
