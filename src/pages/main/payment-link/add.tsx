import { AButton } from '@/components/button/AButton';
import { XForm } from '@/components/form/XForm';
import { currencyFormatter, formatRupiah } from '@/components/input-number';
import { Pagination } from '@/components/pagination/Pagination';
import { XTable } from '@/components/table/XTable';
import { Disbursement } from 'data-design/src/entity/Disbursement.entity';
import { TemplateAuth } from '@/template-auth';
import {
  copyTextToClipboard,
  defaultErrorToastProps,
  IPagination,
  openExcelBuffer,
} from '@/util';
import {
  Box,
  Button,
  Flex,
  Image,
  ListItem,
  Radio,
  RadioGroup,
  Skeleton,
  Stack,
  Text,
  UnorderedList,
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
import { ItemPaymentLink } from 'data-design/src/entity/ItemPaymentLink.entity';
import { getEnv } from 'data-design/src/getenv';
import { useRouter } from 'next/router';
import { PaymentLinkSummaryKV } from '@/components/PaymentLinkSummaryKV';
import { Contact } from 'data-design/src/entity/Contact.entity';
import { ModalInfo, OnModalReady } from '@/components/modal/ModalInfo';
import { ModalSuccessPaymentLink } from '@/components/modal/ModalSuccessPaymentLink';
import NotFoundPage from '../../404';
import { debounce } from 'lodash';

export const getServerSideProps = generateGetServerSideProps('Payment Link');

interface ItemPaymentLinkRequestData {
  name: string;
  price: number;
  qty: number;
}

interface PaymentLinkRequestData {
  external_id: string;
  description?: string;
  customer_name?: string;
  customer_email?: string;
  customer_phone_number?: string;
  expiry_time?: string;
  list_item: ItemPaymentLinkRequestData[];
}

export default function (props: WithMerchantPageProps) {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingButton, setLoadingButton] = useState<boolean>(false);
  const [modal, setModal] = useState<OnModalReady>();
  const [list_customer, setListCustomer] = useState<Contact[]>([]);
  const [list_payment_link, setListPaymentLink] = useState<
    IPagination<PaymentLink>
  >({
    total: 0,
    data: [],
  });
  const [data, setData] = useState<PaymentLinkRequestData>(() => ({
    external_id: '',
    expiry_time: '', // Set empty initially for SSR
    list_item: [
      {
        name: '',
        price: '' as any,
        qty: '' as any,
      },
    ],
  }));
  const [customer_type, setCustomerType] = useState<'choose' | 'add'>('choose');
  const [selected_customer, setSelectedCustomer] = useState<any>();
  const [created_pl, setCreatedPL] = useState<PaymentLink>();
  const [date_optional, setDateOptional] = useState<Date>(() => {
    if (typeof window === 'undefined') return new Date(); // SSR fallback
    return moment().add(2, 'hours').toDate();
  });
  const [time_optional, setTimeOptional] = useState<Date>(() => {
    if (typeof window === 'undefined') return new Date(); // SSR fallback
    return moment().add(2, 'hours').toDate();
  });
  const total = data.list_item.reduce(
    (acc: number, item: ItemPaymentLinkRequestData) =>
      acc + +item.price * +item.qty,
    0,
  );
  const toast = useToast();

  let { customer } = router.query;
  if (Array.isArray(customer)) {
    return NotFoundPage();
  }

  useEffect(() => {
    if (!data.expiry_time) {
      setData((prevData) => ({
        ...prevData,
        expiry_time: moment().add(2, 'hours').toISOString(),
      }));
    }
  }, [data.expiry_time]);

  function updateDate(date: Date) {
    let time = moment(time_optional, 'HH:mm:ss');
    let datetime = moment(date).set({
      hour: time.get('hour'),
      minute: time.get('minute'),
      second: time.get('second'),
    });

    if (datetime.isBefore(moment())) {
      toast({
        description: 'Expired date must in the future',
        ...defaultErrorToastProps,
      });
      datetime = moment().set({
        hour: time.get('hour'),
        minute: time.get('minute'),
        second: time.get('second'),
      });
      setDateOptional(datetime.toDate());
    }

    setData({
      ...data,
      expiry_time: datetime.toISOString(),
    });
  }

  function updateTime(timex: Date) {
    let time = moment(timex, 'HH:mm:ss');
    let datetime = moment(date_optional).set({
      hour: time.get('hour'),
      minute: time.get('minute'),
      second: time.get('second'),
    });

    if (datetime.isBefore(moment())) {
      toast({
        description: 'Expired date must in the future',
        ...defaultErrorToastProps,
      });
      datetime = moment().add(2, 'hours');
      setTimeOptional(datetime.toDate());
    }

    setData({
      ...data,
      expiry_time: datetime.toISOString(),
    });
  }

  function updateItemData(index: number, kvs: { [key: string]: any }) {
    if (kvs.qty && kvs.qty < 0) {
      toast({
        description: 'Negative value is prohibited',
        ...defaultErrorToastProps,
      });
      kvs.qty = 0;
    }
    if (kvs.price && kvs.price < 0) {
      toast({
        description: 'Negative value is prohibited',
        ...defaultErrorToastProps,
      });
      kvs.price = 0;
    }
    setData({
      ...data,
      list_item: [
        ...data.list_item.slice(0, index),
        {
          ...data.list_item[index],
          ...kvs,
        },
        ...data.list_item.slice(index + 1),
      ],
    });
  }

  function deleteItemData(index: number) {
    setData({
      ...data,
      list_item: [
        ...data.list_item.slice(0, index),
        ...data.list_item.slice(index + 1),
      ],
    });
  }

  function addItemData() {
    setData({
      ...data,
      list_item: [
        ...data.list_item,
        {
          name: '',
          price: '' as any,
          qty: '' as any,
        },
      ],
    });
  }

  const getListCustomer = useCallback(async () => {
    setLoading(true);
    try {
      // Use the lightweight dropdown endpoint instead of fetching all customer data
      const response = await axios.get('/customer/dropdown');
      setListCustomer(response.data.data);

      if (customer) {
        setSelectedCustomer(customer);
        // Find customer from the already fetched dropdown list
        const customer_data = response.data.data.find(
          (c: Contact) => c.id === Number(customer)
        );
        if (customer_data) {
          setData({
            ...data,
            customer_name: customer_data.fullname,
            customer_email: customer_data.email,
            customer_phone_number: customer_data.phone_number,
          });
        }
      }
    } catch (err: any) {
      toast({
        description: err.response?.data?.toString() || 'Failed to load customers',
        ...defaultErrorToastProps,
      });
    } finally {
      setLoading(false);
    }
  }, [customer, toast]);

  async function submit() {
    setLoading(true);
    setLoadingButton(true);
    try {
      // Check for duplicate customer email and phone number
       if (customer_type === 'add') {
        if ((data.customer_name?.length ?? 0) < 5 || (data.customer_name?.length ?? 0) > 20){
          toast({
            description: 'Customer name must be at least 5 characters long and maximum 20 characters long.',
            ...defaultErrorToastProps,
          });
          setLoading(false);
          return;
        }
     const isDuplicateEmail = list_customer.some(
       (customer) => customer.email === data.customer_email,
     );
     const isDuplicatePhoneNumber = list_customer.some(
       (customer) => customer.phone_number === data.customer_phone_number,
     );

     if (isDuplicateEmail) {
       toast({
         description: 'Customer email must be unique.',
         ...defaultErrorToastProps,
       });
       setLoading(false);
       return;
     }

     if (isDuplicatePhoneNumber) {
       toast({
         description: 'Customer phone number must be unique.',
         ...defaultErrorToastProps,
       });
       setLoading(false);
       return;
     }
    }
      const pl: PaymentLink = (await axios.post('/payment-link', data)).data;
      setCreatedPL(pl);
      modal?.open();
    } catch (err: any) {
      if (Array.isArray(err.response.data)) {
        toast({
          render: () => (
            <Flex>
              <Box color="white" p={3} bg="red.500" borderRadius="md">
                <Flex fontWeight="bold">Form Validation Error</Flex>
                <UnorderedList p={1}>
                  {err.response.data.map((item: any, i: number) => (
                    <ListItem>{item.message}</ListItem>
                  ))}
                </UnorderedList>
              </Box>
            </Flex>
          ),
          ...defaultErrorToastProps,
        });
      } else {
        toast({
          description: err.response.data.toString(),
          ...defaultErrorToastProps,
        });
      }
    } finally {
      setLoading(false);
      setLoadingButton(false);
    }
  }

  const debouncedGetListCustomer = useCallback(
    debounce(getListCustomer, 300), // Adjust the debounce delay as needed
    [getListCustomer],
  );

  // Ensure to call the debounced function
  useEffect(() => {
    debouncedGetListCustomer();
  }, [debouncedGetListCustomer]);

  return (
    <TemplateAuth merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex direction={'column'} gap={'12px'}>
        <Flex>
          <Button
            leftIcon={
              <Image
                src={'/icons/icon-arrow-left.svg'}
                w={'20px'}
                h={'20px'}
                objectFit={'contain'}
              />
            }
            onClick={() => router.back()}
            bg={'#FCFCFC'}
            variant={'outline'}
            fontWeight={300}
            borderRadius={999}
            borderColor={'#D9DBE9'}
            fontSize={'.8em'}
            h={'36px'}
          >
            Back to Merchant's site
          </Button>
        </Flex>
        <Text fontSize={'1.9em'} fontWeight={900}>
          Create Payment Link
        </Text>
        <Flex gap={'20px'}>
          <Flex gap={'15px'} direction={'column'} flex={4}>
            <Flex
              borderRadius={'12px'}
              bg={'#FFF'}
              p={'18px'}
              direction={'column'}
              gap={'18px'}
            >
              <Text fontSize={'1.2em'} fontWeight={700} color={'#6E7191'}>
                Order Detail
              </Text>
              <XForm
                forms={[
                  {
                    type: 'text',
                    key: 'external_id',
                    placeholder: 'External ID',
                    label: 'External ID',
                    required: true,
                    value: data.external_id,
                    onChange(external_id: string) {
                      setData({
                        ...data,
                        external_id,
                      });
                    },
                  },
                ]}
              />
              <Flex direction={'column'} gap={'8px'}>
                {data.list_item.map(
                  (item: ItemPaymentLinkRequestData, i: number) => (
                    <Flex key={i}>
                      <Flex flex={1} align={'center'} gap={'15px'}>
                        <XForm
                          direction={'row'}
                          gap={'12px'}
                          forms={[
                            {
                              type: 'text',
                              key: 'item_name',
                              placeholder: 'Item Name',
                              label: 'Item Name',
                              required: true,
                              value: item.name,
                              onChange(name: string) {
                                updateItemData(i, { name });
                              },
                            },
                            {
                              type: 'number',
                              key: 'qty',
                              placeholder: 'Qty',
                              label: 'Qty',
                              required: true,
                              value: item.qty,
                              onChange(qty: number) {
                                updateItemData(i, { qty });
                              },
                            },
                            {
                              type: 'number',
                              key: 'unit_price',
                              placeholder: 'Unit Price',
                              label: 'Unit Price',
                              required: true,
                              value: item.price,
                              onChange(price: number) {
                                updateItemData(i, { price });
                              },
                            },
                          ]}
                        />
                        {data.list_item.length > 1 && (
                          <Flex
                            h={'30px'}
                            w={'30px'}
                            cursor={'pointer'}
                            align={'center'}
                            justify={'center'}
                            borderRadius={999}
                            mt={'24px'}
                            onClick={() => deleteItemData(i)}
                            border={'solid 1px #CA024F'}
                          >
                            <Image
                              src={'/icons/icon-delete.svg'}
                              h={'17px'}
                              w={'17px'}
                            />
                          </Flex>
                        )}
                      </Flex>
                    </Flex>
                  ),
                )}
                <Flex>
                  <Flex
                    gap={'8px'}
                    cursor={'pointer'}
                    align={'center'}
                    onClick={addItemData}
                  >
                    <Image
                      src={'/icons/icon-plus.svg'}
                      w={'.8em'}
                      h={'.8em'}
                      objectFit={'contain'}
                    />
                    <Text color={'#005BD4'}>Add Item</Text>
                  </Flex>
                </Flex>
              </Flex>
              <XForm
                forms={[
                  {
                    type: 'textarea',
                    key: 'description',
                    placeholder: 'Description',
                    label: 'Description (Optional)',
                    value: data.description,
                    onChange(description: string) {
                      setData({
                        ...data,
                        description,
                      });
                    },
                  },
                ]}
              />
            </Flex>
            <Flex
              borderRadius={'12px'}
              bg={'#FFF'}
              p={'18px'}
              direction={'column'}
              gap={'18px'}
            >
              <Flex align={'center'} gap={'7px'}>
                <Text fontSize={'1.2em'} fontWeight={700} color={'#6E7191'}>
                  Customer Detail
                </Text>
                <Text fontSize={'.9em'} fontWeight={400} color={'#6E7191'}>
                  Optional
                </Text>
              </Flex>
              <RadioGroup
                onChange={(val: any) => {
                  setCustomerType(val);
                  if (val === 'add') {
                    setData({
                      ...data,
                      customer_name: '',
                      customer_email: '',
                      customer_phone_number: '',
                    });
                  }
                  if (val === 'choose' && selected_customer) {
                    const customer = list_customer.find(
                      (c: Contact) => c.id === selected_customer,
                    );
                    setData({
                      ...data,
                      customer_name: customer?.fullname,
                      customer_email: customer?.email,
                      customer_phone_number: customer?.phone_number,
                    });
                  }
                }}
                value={customer_type}
              >
                <Stack fontWeight={600} direction="row">
                  <Radio value="choose">Select Customer</Radio>
                  <Radio value="add">Add New Customer</Radio>
                </Stack>
              </RadioGroup>
              {customer_type === 'choose' && (
                <XForm
                  direction={'row'}
                  gap={'12px'}
                  forms={[
                    {
                      type: 'dropdown',
                      key: 'customer-list',
                      placeholder: 'Customer List',
                      label: 'Customer List',
                      required: true,
                      options: list_customer.map((value: Contact) => ({
                        label: `${value.fullname} (${value.email} / ${value.phone_number})`,
                        value: value.id,
                      })),
                      value: selected_customer,
                      onChange(id: number) {
                        const customer = list_customer.find(
                          (c: Contact) => c.id === id,
                        );
                        setSelectedCustomer(id);
                        setData({
                          ...data,
                          customer_name: customer?.fullname,
                          customer_email: customer?.email,
                          customer_phone_number: customer?.phone_number,
                        });
                      },
                    },
                  ]}
                />
              )}
              <XForm
                gap={'12px'}
                forms={[
                  {
                    type: 'text',
                    key: 'name',
                    placeholder: 'Name',
                    label: 'Name',
                    required: true,
                    disabled: customer_type === 'choose',
                    value: data.customer_name,
                    onChange(customer_name: string) {
                      setData({
                        ...data,
                        customer_name,
                      });
                    },
                  },
                  {
                    type: 'text',
                    key: 'email',
                    placeholder: 'Email Address',
                    label: 'Email Address',
                    required: true,
                    disabled: customer_type === 'choose',
                    value: data.customer_email,
                    onChange(customer_email: string) {
                      setData({
                        ...data,
                        customer_email,
                      });
                    },
                  },
                  {
                    type: 'text',
                    key: 'phone',
                    placeholder: 'Mobile Number',
                    label: 'Mobile Number',
                    required: true,
                    disabled: customer_type === 'choose',
                    value: data.customer_phone_number,
                    onChange(customer_phone_number: string) {
                      setData({
                        ...data,
                        customer_phone_number,
                      });
                    },
                  },
                ]}
              />
            </Flex>
            <Flex
              borderRadius={'12px'}
              bg={'#FFF'}
              p={'18px'}
              direction={'column'}
              gap={'18px'}
            >
              <Flex direction={'column'}>
                <Flex align={'center'} gap={'7px'} mb={2}>
                  <Text fontSize={'1.2em'} fontWeight={700} color={'#6E7191'}>
                    Advance Setting
                  </Text>
                  <Text fontSize={'.9em'} fontWeight={400} color={'#6E7191'}>
                    Optional
                  </Text>
                </Flex>
                <Text fontSize={'.9em'} fontWeight={300} color={'#6E7191'}>
                  Payment Due Date Time
                </Text>
                <Flex gap={4}>
                  <XForm
                    gap={'12px'}
                    forms={[
                      {
                        type: 'date',
                        key: 'date',
                        placeholder: 'Date',
                        label: 'Date',
                        required: false,
                        value: date_optional,
                        onChange(date_optional: Date) {
                          setDateOptional(date_optional);
                          updateDate(date_optional);
                        },
                      },
                    ]}
                  />
                  <XForm
                    gap={'12px'}
                    forms={[
                      {
                        type: 'time',
                        key: 'time',
                        placeholder: 'Time',
                        label: 'Time',
                        required: false,
                        value: time_optional,
                        onChange(time_optional: Date) {
                          setTimeOptional(time_optional);
                          updateTime(time_optional);
                        },
                      },
                    ]}
                  />
                </Flex>
              </Flex>
            </Flex>
          </Flex>
          <Flex flex={3} direction={'column'}>
            <Flex
              borderRadius={'12px'}
              bg={'#FFF'}
              p={'18px'}
              direction={'column'}
              gap={'12px'}
            >
              <Text fontSize={'1.2em'} fontWeight={700} color={'#6E7191'}>
                Payment Summary
              </Text>
              <Flex direction={'column'} gap={'5px'}>
                <Text fontSize={'.9em'} fontWeight={600} color={'#6E7191'}>
                  Order Detail
                </Text>
                <PaymentLinkSummaryKV label={'External ID'}>
                  <Text fontWeight={700}>{data.external_id}</Text>
                </PaymentLinkSummaryKV>
                {data.list_item.map(
                  (item: ItemPaymentLinkRequestData, i: number) => (
                    <PaymentLinkSummaryKV
                      key={i}
                      label={`${item.name} (${
                        item.qty
                      } x ${formatRupiah(item.price)})`}
                    >
                      <Text fontWeight={700}>
                        {formatRupiah(+item.qty * +item.price)}
                      </Text>
                    </PaymentLinkSummaryKV>
                  ),
                )}
                <PaymentLinkSummaryKV label={'Description'}>
                  <Text fontWeight={700}>
                    {data.description ? data.description : '-'}
                  </Text>
                </PaymentLinkSummaryKV>
              </Flex>
              <Box w={'100%'} h={'1px'} bg={'#D9DBE9'} my={'8px'} />
              <Flex direction={'column'} gap={'5px'}>
                <Text fontSize={'.9em'} fontWeight={600} color={'#6E7191'}>
                  Customer Detail
                </Text>
                <PaymentLinkSummaryKV label={'Name'}>
                  <Text>{data.customer_name ? data.customer_name : '-'}</Text>
                </PaymentLinkSummaryKV>
                <PaymentLinkSummaryKV label={'Email'}>
                  <Text>{data.customer_email ? data.customer_email : '-'}</Text>
                </PaymentLinkSummaryKV>
                <PaymentLinkSummaryKV label={'Phone Number'}>
                  <Text>
                    {data.customer_phone_number
                      ? data.customer_phone_number
                      : '-'}
                  </Text>
                </PaymentLinkSummaryKV>
              </Flex>
              <Box w={'100%'} h={'1px'} bg={'#D9DBE9'} my={'8px'} />
              <Flex direction={'column'} gap={'5px'}>
                <PaymentLinkSummaryKV label={'Payment Due'}>
                  <Text>
                    {moment(data.expiry_time).format('DD MMMM YYYY HH:mm')}
                  </Text>
                </PaymentLinkSummaryKV>
                <PaymentLinkSummaryKV label={'Subtotal'}>
                  <Text>{formatRupiah(total)}</Text>
                </PaymentLinkSummaryKV>
                <PaymentLinkSummaryKV label={'Total Amount'}>
                  <Text fontWeight={700} fontSize={'1.1em'}>
                    {formatRupiah(total)}
                  </Text>
                </PaymentLinkSummaryKV>
              </Flex>
              <Button
                mt={'12px'}
                borderRadius={'8px'}
                color={'white'}
                bg={'#2394e5'}
                _hover={{
                  bg: '#0085e4',
                }}
                isLoading={loadingButton}
                onClick={submit}
              >
                Continue
              </Button>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
      <ModalInfo title={''} setOnModalReady={setModal} mdWidth={550}>
        <ModalSuccessPaymentLink
          data={created_pl}
          onClose={() => (window.location.href = '/main/payment-link')}
          onCreateNew={() => (window.location.href = 'add')}
        />
      </ModalInfo>
    </TemplateAuth>
  );
}
