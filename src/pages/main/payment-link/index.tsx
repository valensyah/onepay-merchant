import { AButton } from '@/components/button/AButton';
import { XForm } from '@/components/form/XForm';
import { currencyFormatter } from '@/components/input-number';
import { Pagination } from '@/components/pagination/Pagination';
import { XTable } from '@/components/table/XTable';
import { TemplateAuth } from '@/template-auth';
import {
  copyTextToClipboard,
  defaultErrorToastProps,
  defaultSuccessToastProps,
  IPagination,
} from '@/util';
import {
  Badge,
  Box,
  Button,
  Flex,
  Image,
  Link,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  useDisclosure,
  useToast,
} from '@chakra-ui/react';
import axios from 'axios';
import moment from 'moment';
import { useCallback, useEffect, useState } from 'react';
import {
  generateGetServerSideProps,
  WithMerchantPageProps,
} from '../../../../cookies.util';
import { PaymentLink } from 'data-design/src/entity/PaymentLink.entity';
import { PaymentLinkSummaryKV } from '@/components/PaymentLinkSummaryKV';
import { debounce } from 'lodash';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { OnModalReady } from '@/components/modal/ModalInfo';
import { ModalExportLoading } from '@/components/modal/ModalExportLoading';

export const getServerSideProps = generateGetServerSideProps('Payment Link');

interface ItemPaymentLinkRequestData {
  name: string;
  price: number;
  qty: number;
}

interface ContactData {
  fullname: '';
  phone_number: '';
  email: '';
  deleted_at: '';
}

interface PaymentLinkRequestData {
  external_id: string;
  description?: string;
  contact: ContactData;
  expiry_date?: string;
  list_item: ItemPaymentLinkRequestData[];
  total_price?: any;
}

export default function (props: WithMerchantPageProps) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [loading_download, setLoadingDownload] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [list_payment_link, setListPaymentLink] = useState<
    IPagination<PaymentLink>
  >({
    total: 0,
    data: [],
  });
  const [payment_link_by_id, setPaymentLinkById] =
    useState<PaymentLinkRequestData>({
      external_id: '',
      description: '',
      contact: {
        fullname: '',
        phone_number: '',
        email: '',
        deleted_at: '',
      },
      expiry_date: '',
      list_item: [
        {
          name: '',
          price: '' as any,
          qty: '' as any,
        },
      ],
      total_price: '' as any,
    });
  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(10);
  const [external_id, setExternalId] = useState<string>('' as any);
  const [modalExport, setModalExport] = useState<OnModalReady | null>(null);
  const [progressExport, setProgressExport] = useState<number>(0);
  const total_page = Math.ceil(list_payment_link.total / limit);

  const toast = useToast();

  const onLimitChangeHandler = (el: number) => {
    setLimit(el);
    setPage(0);
  }

  async function getPaymentLinkbyId(id: number) {
    setLoading(true);
    try {
      setPaymentLinkById((await axios.get('/payment-link/' + id)).data);
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps,
      });
    } finally {
      setLoading(false);
      onOpen();
    }
  }

  async function downloadListPaymentLink() {
    setLoadingDownload(true);

    try {
      const totalData = list_payment_link.total ?? 0;

      if (totalData === 0) {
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
        const data = await axios.get('/payment-link/export', {
          params: {
            external_id: external_id,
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
        zip.file(`Payment Link List Part ${i}.xlsx`, file.data);
        i = i + 1;
      });

      const content = await zip.generateAsync({ type: 'blob' });
      setTimeout(() => {
        saveAs(
          content,
          `Merchant Payment Link List ${moment().format(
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
        modalExport?.close();
      }, 1000);
    }
  }

  const getListPaymentlink = useCallback(async () => {
    setLoading(true);
    try {
      setListPaymentLink(
        (
          await axios.get('/payment-link', {
            params: {
              external_id: external_id,
              limit,
              offset: page * limit,
            },
          })
        ).data,
      );
      console;
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps,
      });
    } finally {
      setLoading(false);
    }
  }, [external_id, limit, page, toast]);

  const debouncedGetListPaymentLink = useCallback(
    debounce(getListPaymentlink, 900), // Adjust the debounce delay as needed
    [external_id, limit, page, toast],
  );
  useEffect(() => {
    debouncedGetListPaymentLink();
    return () => {
      debouncedGetListPaymentLink.cancel();
    };
  }, [debouncedGetListPaymentLink]);

  return (
    <TemplateAuth merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex direction={'column'} gap={'12px'}>
        <Flex align={'center'} justify={'space-between'}>
          <Text fontSize={'1.9em'} fontWeight={900}>
            Payment Link
          </Text>
          <Link href={'payment-link/add'}>
            <AButton
              color={'white'}
              bg={'#2394E5'}
              _hover={{
                bg: '#0161A5',
              }}
              borderRadius={'8px'}
            >
              + Create New Payment Link
            </AButton>
          </Link>
        </Flex>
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
            <Flex position={'relative'} alignItems={'center'}>
              <Image
                left={'16px'}
                w={'20px'}
                h={'20px'}
                objectFit={'contain'}
                position={'absolute'}
                src={'/icons/icon-search.svg'}
              />
              <XForm
                forms={[
                  {
                    type: 'text',
                    key: 'search',
                    placeholder: 'Search External ID',
                    value: String(external_id),
                    onChange(val: string) {
                      setExternalId(val);
                      setPage(0);
                      debouncedGetListPaymentLink();
                    },
                    onKeyDown(e) {
                      if (e.key === 'Enter') {
                        setPage(0);
                        debouncedGetListPaymentLink();
                      }
                    },
                    style: {
                      paddingLeft: 52,
                    },
                  },
                ]}
              />
            </Flex>
            <AButton
              isLoading={loading_download}
              onClick={downloadListPaymentLink}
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
                  label: 'Date Created',
                  key: 'date',
                  renderValue(row: PaymentLink) {
                    return moment(row.created_at).format('YYYY-MM-DD HH:mm');
                  },
                },
                {
                  label: 'External ID',
                  key: 'external_id',
                },
                {
                  label: 'Customer Name',
                  key: 'customer_name',
                  renderValue(row: PaymentLink) {
                    if (row.contact?.deleted_at) {
                      return row.contact?.fullname + ' [Customer Deleted]';
                    }
                    return row.contact?.fullname;
                  },
                },
                {
                  label: 'Amount',
                  key: 'amount',
                  renderValue(row: any) {
                    return currencyFormatter.format(row.total_price || 0);
                  },
                },
                {
                  label: 'Status',
                  key: 'status',
                  renderValue: (row: PaymentLink) => {
                    const getStatusStyle = (status: string) => {
                      switch (status) {
                        case 'EXPIRED':
                          return <Badge colorScheme="red">EXPIRED</Badge>;
                        case 'SETTLED':
                          return <Badge colorScheme="green">SETTLED</Badge>;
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

                    let status;
                    if (
                      moment.utc(moment()).isAfter(row.expiry_date) &&
                      row.status !== 'PAID'
                    ) {
                      status = 'EXPIRED';
                    } else {
                      status = row.status;
                    }

                    return getStatusStyle(status);
                  },
                },
                {
                  label: 'Action',
                  key: 'action',
                  renderValue(row: PaymentLink) {
                    return (
                      <Flex gap={'8px'} align={'center'}>
                        {moment.utc(moment()).isAfter(row.expiry_date) ||
                        row.status === 'PAID' ||
                        row.status === 'FAILED' ||
                        row.contact?.deleted_at ? (
                          <Button
                            color={'#e70000'}
                            borderRadius={'8px'}
                            border={'solid 1px #e70000'}
                            bg={'transparent'}
                            fontWeight={400}
                            h={'32px'}
                            fontSize={'.95em'}
                            isDisabled={true}
                            onClick={(e) => {
                              copyTextToClipboard(
                                process.env.NEXT_PUBLIC_PAYMENT_BASE_URL +
                                  '?h=' +
                                  row.hash,
                              );
                              toast({
                                description: 'Link Copied!',
                                ...defaultSuccessToastProps,
                              });
                            }}
                          >
                            Copy Link
                          </Button>
                        ) : (
                          <Button
                            color={'#e70000'} // Changed color to red
                            borderRadius={'8px'}
                            border={'solid 1px #e70000'} // Changed border color to red
                            bg={'transparent'}
                            fontWeight={400}
                            h={'32px'}
                            fontSize={'.95em'}
                            onClick={(e) => {
                              copyTextToClipboard(
                                process.env.NEXT_PUBLIC_PAYMENT_BASE_URL +
                                  '?h=' +
                                  row.hash,
                              );
                              toast({
                                description: 'Link Copied!',
                                ...defaultSuccessToastProps,
                              });
                            }}
                          >
                            Copy Link
                          </Button>
                        )}
                        <Button
                          fontWeight={400}
                          h={'32px'}
                          fontSize={'.95em'}
                          bg={'#2394E5'}
                          _hover={{
                            bg: '#0161A5',
                          }}
                          borderRadius={'8px'}
                          color={'white'}
                          onClick={() => {
                            getPaymentLinkbyId(row.id);
                          }}
                        >
                          Details
                        </Button>
                      </Flex>
                    );
                  },
                },
              ],
              data: list_payment_link.data,
            }}
          />
          <Modal isOpen={isOpen} onClose={onClose}>
            <ModalOverlay />
            <ModalContent>
              <ModalHeader>Payment Link Detail</ModalHeader>
              <ModalCloseButton />
              <ModalBody>
                <Flex flex={3} direction={'column'}>
                  <Flex
                    borderRadius={'12px'}
                    bg={'#FFF'}
                    p={'2px'}
                    direction={'column'}
                    gap={'12px'}
                  >
                    <Flex direction={'column'} gap={'5px'}>
                      <Text
                        fontSize={'.9em'}
                        fontWeight={600}
                        color={'#6E7191'}
                      >
                        Order Detail
                      </Text>
                      <PaymentLinkSummaryKV label={'External ID'}>
                        <Text fontWeight={700}>
                          {payment_link_by_id.external_id}
                        </Text>
                      </PaymentLinkSummaryKV>
                      {payment_link_by_id.list_item.map(
                        (item: ItemPaymentLinkRequestData, i: number) => (
                          <PaymentLinkSummaryKV
                            key={i}
                            label={`${item.name} (${
                              item.qty
                            } x ${currencyFormatter.format(item.price)})`}
                          >
                            <Text fontWeight={700}>
                              {currencyFormatter.format(
                                +item.qty * +item.price,
                              )}
                            </Text>
                          </PaymentLinkSummaryKV>
                        ),
                      )}
                      <PaymentLinkSummaryKV label={'Description'}>
                        <Text fontWeight={700}>
                          {payment_link_by_id.description
                            ? payment_link_by_id.description
                            : '-'}
                        </Text>
                      </PaymentLinkSummaryKV>
                    </Flex>
                    <Box w={'100%'} h={'1px'} bg={'#D9DBE9'} my={'8px'} />
                    <Flex direction={'column'} gap={'5px'}>
                      <Text
                        fontSize={'.9em'}
                        fontWeight={600}
                        color={'#6E7191'}
                      >
                        {payment_link_by_id.contact.deleted_at
                          ? 'Customer Detail [Customer Deleted]'
                          : 'Customer Detail'}
                      </Text>
                      <PaymentLinkSummaryKV label={'Name'}>
                        <Text>{payment_link_by_id.contact.fullname}</Text>
                      </PaymentLinkSummaryKV>
                      <PaymentLinkSummaryKV label={'Email'}>
                        <Text>{payment_link_by_id.contact.email}</Text>
                      </PaymentLinkSummaryKV>
                      <PaymentLinkSummaryKV label={'Phone Number'}>
                        <Text>{payment_link_by_id.contact.phone_number}</Text>
                      </PaymentLinkSummaryKV>
                    </Flex>
                    <Box w={'100%'} h={'1px'} bg={'#D9DBE9'} my={'8px'} />
                    <Flex direction={'column'} gap={'5px'}>
                      <PaymentLinkSummaryKV label={'Payment Due'}>
                        <Text>
                          {moment(payment_link_by_id.expiry_date).format(
                            'DD MMMM YYYY HH:mm',
                          )}
                        </Text>
                      </PaymentLinkSummaryKV>
                      <PaymentLinkSummaryKV label={'Subtotal'}>
                        <Text>
                          {currencyFormatter.format(
                            payment_link_by_id.total_price,
                          )}
                        </Text>
                      </PaymentLinkSummaryKV>
                      <PaymentLinkSummaryKV label={'Total Amount'}>
                        <Text fontWeight={700} fontSize={'1.1em'}>
                          {currencyFormatter.format(
                            payment_link_by_id?.total_price,
                          )}
                        </Text>
                      </PaymentLinkSummaryKV>
                    </Flex>
                  </Flex>
                </Flex>
              </ModalBody>

              <ModalFooter>
                <Button
                  color={'white'}
                  borderRadius={'8px'}
                  onClick={onClose}
                  bg={'#E70000'}
                  _hover={{
                    bg: '#0161A5',
                  }}
                >
                  Close
                </Button>
              </ModalFooter>
            </ModalContent>
          </Modal>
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
