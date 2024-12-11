import { Pagination } from '@/components/pagination/Pagination';
import { XTable } from '@/components/table/XTable';
import {
  Contact,
  ContactType,
} from 'data-design/src/entity/Contact.entity';
import { TemplateAuth } from '@/template-auth';
import { defaultErrorToastProps, IPagination } from '@/util';
import {
  Flex,
  Text,
  Image,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverBody,
  Box,
  Portal,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Center,
  Link,
  useToast,
  ListItem,
  UnorderedList,
  Badge,
} from '@chakra-ui/react';
import axios from 'axios';
import { useCallback, useEffect, useState } from 'react';
import {
  generateGetServerSideProps,
  WithMerchantPageProps,
} from '../../../cookies.util';
import { XForm } from '@/components/form/XForm';
import { AButton } from '@/components/button/AButton';
import { TableSearchFilter } from '@/components/table-search-filter/TableSearchFilter';
import moment from 'moment';
import 'moment/locale/id';
import { debounce } from 'lodash';
import { COLORS } from "@/constant";

const {
    PRIMARY,
    PRIMARY_DARK
} = COLORS;

export const getServerSideProps = generateGetServerSideProps('Customer');

export default function (props: WithMerchantPageProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [list_customer, setListCustomer] = useState<IPagination<Contact>>({
    total: 0,
    data: [],
  });
  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(10);
  const [ref_id, setRefId] = useState<string>('');
  const [range_date, setRangeDate] = useState<Date[]>([
    moment().startOf('year').toDate(),
    moment().endOf('month').toDate(),
  ]);
  const AddModal = useDisclosure();
  const DetailModal = useDisclosure();
  const EditModal = useDisclosure();
  const DeleteModal = useDisclosure();
  const ActivateModal = useDisclosure();
  const [customer, setCustomer] = useState<Contact>({} as any);

  const total_page = Math.ceil(list_customer.total / limit);

  const toast = useToast();

  const initCustomer = useCallback(async () => {
    if (!range_date[0] || !range_date[1]) {
      return;
    }

    const end_date = moment(range_date[1]);
    end_date.set({ h: 23, m: 59, s: 59 });

    setListCustomer(  
      (
        await axios.get('/customer', {
          params: {
            limit,
            offset: page * limit,
            start_date: range_date[0],
            end_date: end_date.toDate(),
            ref_id: ref_id || undefined,
            with_delete: true,
          },
        })
      ).data,
    );
  }, [limit, page])

  const getListCustomer = useCallback( async () => {
    // this function will check if tbe start date and date is available, if not then return default value
     if (!range_date[0] || !range_date[1]) {
       return;
     }

    setLoading(true);
    try {  
      const end_date = moment(range_date[1]);
      end_date.set({ h: 23, m: 59, s: 59 });
  
      setListCustomer(  
        (
          await axios.get('/customer', {
            params: {
              limit,
              offset: page * limit,
              start_date: range_date[0],
              end_date: end_date.toDate(),
              ref_id: ref_id || undefined,
              with_delete: true,
            },
          })
        ).data,
      );
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps,
      });
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps,
      });
    } finally {
      setLoading(false);
    }
  }, [range_date, ref_id]);

  function capitalize(string: string): string {
    if (string) {
      return string.charAt(0).toUpperCase() + string.toLowerCase().slice(1);
    }
    return '';
  }

  async function editCustomer(row: Contact) {
    setLoading(true);
    try {
       if (customer.fullname.length < 5 || customer.fullname.length > 20) {
         toast({
           description: 'Customer name must be at least 5 characters long and maximum 20 characters long',
           ...defaultErrorToastProps,
         });
         setLoading(false);
         return;
       }
      const pl: Contact = (await axios.put(`/customer/${row.id}`, customer))
        .data;
      EditModal.onClose();
      getListCustomer();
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
    }
  }

  async function submit() {
    setLoading(true);
    try {
        if (customer.fullname.length < 5 || customer.fullname.length > 20) {
          toast({
            description: 'Customer name must be at least 5 characters long and maximum 20 characters long',
            ...defaultErrorToastProps,
          });
          setLoading(false);
          return;
        }
      const pl: Contact = (await axios.post('/customer', customer)).data;
      AddModal.onClose();
      getListCustomer();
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
    }
  }

  async function deleteCustomer(row: Contact) {
    setLoading(true);
    try {
      await axios.delete(`/customer/${row.id}`);
      DeleteModal.onClose();
      getListCustomer();
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps,
      });
    } finally {
      setLoading(false);
    }
  }

  async function activateCustomer(row: Contact) {
    setLoading(true);
    try {
      await axios.patch(`/customer/${row.id}`);
      ActivateModal.onClose();
      DetailModal.onClose();
      getListCustomer();
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps,
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getListCustomer();
  } ,[getListCustomer]);

  useEffect(() => {
    initCustomer();
  }, [initCustomer]);

  useEffect(() => {
    console.log('=====totalpage=====')
    console.log(total_page, page)
    if (page >= 1) {
      console.log('test')
      setPage(0)
    }
  }, [total_page])
  console.log(list_customer)


  // const debouncedGetListCustomer = useCallback(
  //   debounce(() => {
  //     getListCustomer();
  //   }, 300), // Adjust the debounce delay as needed
  //   [getListCustomer],
  // ); 

  // useEffect(() => {
  //   debouncedGetListCustomer();
  //   return () => {
  //     debouncedGetListCustomer.cancel();
  //   };
  // }, [debouncedGetListCustomer]);

  return (
    <TemplateAuth merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex direction={'column'} gap={'12px'}>
        <Text fontSize={'1.9em'} fontWeight={900}>
          Customers
        </Text>
        <Portal>
          {modalAdd(customer)}
          {modalDetail(customer)}
          {modalEdit(customer)}
          {modalDelete(customer)}
          {modalActivate(customer)}
        </Portal>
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
            query={ref_id}
            onQueryChange={setRefId}
            placeholder={'Search ID, Full Name, or Email'}
          />
          <AButton
            onClick={() => {
              setCustomer({} as any);
              AddModal.onOpen();
            }}
            color={'white'}
            borderRadius={'8px'}
            bg={'#2394E5'}
            _hover={{
              bg: '#AA0000',
            }}
          >
            + New Customer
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
                  label: 'Customer ID',
                  key: 'id',
                },
                {
                  label: 'Name',
                  key: 'fullname',
                },
                {
                  label: 'Email',
                  key: 'email',
                },
                {
                  label: 'Phone Number',
                  key: 'phone_number',
                },
                {
                  label: 'Date Created',
                  key: 'created_at',
                  renderValue(row: Contact) {
                    return moment(row.created_at).format('YYYY-MM-DD HH:mm');
                  },
                },
                {
                  label: 'Status',
                  key: 'status_customer',
                  renderValue(row: Contact) {
                    if (row.deleted_at) {
                      return <Badge colorScheme="red">INACTIVE</Badge>;
                    } else {
                      return <Badge colorScheme="green">ACTIVE</Badge>;
                    }
                  },
                },
                {
                  label: 'Action',
                  key: 'id',
                  renderValue(row: Contact) {
                    return action(row);
                  },
                },
              ],
              data: list_customer.data,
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
    </TemplateAuth>
  );

  function action(customer: Contact) {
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
                  onClick={() => {
                    setCustomer(customer);
                    DetailModal.onOpen();
                  }}
                >
                  <Box position={'absolute'} zIndex={99}>
                    <Image
                      ml={1}
                      w={'20px'}
                      h={'20px'}
                      objectFit={'contain'}
                      src={'/icons/icon-user.svg'}
                    />
                  </Box>
                  <Text ml={8}>View Detail</Text>
                </Flex>
                {customer.deleted_at && customer.updated_at !== new Date() && (
                  <Flex>
                    <Flex
                      align={'center'}
                      position={'relative'}
                      cursor={'pointer'}
                      onClick={() => {
                        setCustomer(customer);
                        ActivateModal.onOpen();
                      }}
                    >
                      <Box position={'absolute'} zIndex={99}>
                        <Image
                          ml={1}
                          w={'20px'}
                          h={'20px'}
                          objectFit={'contain'}
                          src={'/icons/activate.svg'}
                        />
                      </Box>
                      <Text ml={8}>Activate</Text>
                    </Flex>
                  </Flex>
                )}
                {!customer.deleted_at && (
                  <Flex
                    align={'center'}
                    position={'relative'}
                    cursor={'pointer'}
                  >
                    <Link
                      href={'payment-link/add?customer=' + String(customer.id)}
                    >
                      <Box position={'absolute'} zIndex={99}>
                        <Image
                          ml={1}
                          w={'20px'}
                          h={'20px'}
                          objectFit={'contain'}
                          src={'/icons/icon-link-action.svg'}
                        />
                      </Box>
                      <Text ml={8}>Create Payment Link</Text>
                    </Link>
                  </Flex>
                )}
                {!customer.deleted_at && (
                  <Flex
                    align={'center'}
                    position={'relative'}
                    cursor={'pointer'}
                    onClick={() => {
                      setCustomer(customer);
                      DeleteModal.onOpen();
                    }}
                  >
                    <Box position={'absolute'} zIndex={99}>
                      <Image
                        ml={1}
                        w={'20px'}
                        h={'20px'}
                        objectFit={'contain'}
                        src={'/icons/icon-delete-action.svg'}
                      />
                    </Box>
                    <Text ml={8}>Delete</Text>
                  </Flex>
                )}
              </Flex>
            </PopoverBody>
          </PopoverContent>
        </Portal>
      </Popover>
    );
  }

  function modalAdd(customer: Contact) {
    return (
      <Modal isOpen={AddModal.isOpen} onClose={AddModal.onClose} isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Add Customer</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <XForm
              forms={[
                {
                  type: 'text',
                  key: 'name',
                  placeholder: 'Name',
                  label: 'Name',
                  required: true,
                  value: customer.fullname,
                  onChange(fullname: string) {
                    setCustomer({
                      ...customer,
                      fullname,
                    });
                  },
                },
                {
                  type: 'text',
                  key: 'email',
                  placeholder: 'Email Address',
                  label: 'Email Address',
                  required: true,
                  value: customer.email,
                  onChange(email: string) {
                    setCustomer({
                      ...customer,
                      email,
                    });
                  },
                },
                {
                  type: 'text',
                  key: 'phone',
                  placeholder: 'Mobile Number',
                  label: 'Mobile Number',
                  required: true,
                  value: customer.phone_number,
                  onChange(phone_number: string) {
                    setCustomer({
                      ...customer,
                      phone_number,
                    });
                  },
                },
                {
                  type: 'dropdown',
                  key: 'type',
                  placeholder: 'Customer Type',
                  label: 'Customer Type',
                  required: true,
                  options: Object.values(ContactType).map(
                    (value: ContactType) => ({
                      label: capitalize(value),
                      value: value,
                    }),
                  ),
                  value: customer.type,
                  onChange(type: ContactType) {
                    setCustomer({
                      ...customer,
                      type,
                    });
                  },
                },
              ]}
            />
          </ModalBody>
          <ModalFooter>
            <Flex flex={1} justify={'center'}>
              <AButton
                isLoading={loading}
                onClick={submit}
                borderRadius={'8px'}
                color={'white'}
                bg={PRIMARY}
                _hover={{
                  bg: PRIMARY_DARK,
                }}
              >
                Add
              </AButton>
            </Flex>
          </ModalFooter>
        </ModalContent>
      </Modal>
    );
  }

  function modalEdit(customer: Contact) {
    return (
      <Modal isOpen={EditModal.isOpen} onClose={EditModal.onClose} isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Edit Customer</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <XForm
              forms={[
                {
                  type: 'text',
                  key: 'name',
                  placeholder: 'Name',
                  label: 'Name',
                  required: true,
                  value: customer.fullname,
                  onChange(fullname: string) {
                    setCustomer({
                      ...customer,
                      fullname,
                    });
                  },
                },
                {
                  type: 'text',
                  key: 'email',
                  placeholder: 'Email Address',
                  label: 'Email Address',
                  required: true,
                  value: customer.email,
                  onChange(email: string) {
                    setCustomer({
                      ...customer,
                      email,
                    });
                  },
                },
                {
                  type: 'text',
                  key: 'phone',
                  placeholder: 'Mobile Number',
                  label: 'Mobile Number',
                  required: true,
                  value: customer.phone_number,
                  onChange(phone_number: string) {
                    setCustomer({
                      ...customer,
                      phone_number,
                    });
                  },
                },
                {
                  type: 'dropdown',
                  key: 'type',
                  placeholder: 'Customer Type',
                  label: 'Customer Type',
                  required: true,
                  options: Object.values(ContactType).map(
                    (value: ContactType) => ({
                      label: capitalize(value),
                      value: value,
                    }),
                  ),
                  value: customer.type,
                  onChange(type: ContactType) {
                    setCustomer({
                      ...customer,
                      type,
                    });
                  },
                },
              ]}
            />
          </ModalBody>
          <ModalFooter>
            <Flex flex={1} justify={'center'} gap={4}>
              <AButton
                onClick={EditModal.onClose}
                width={40}
                borderRadius={'8px'}
                color={'white'}
                _hover={{
                  bg: '#C70606',
                }}
              >
                Cancel
              </AButton>
              <AButton
                width={40}
                isLoading={loading}
                onClick={() => {
                  editCustomer(customer);
                }}
                color={'white'}
                _hover={{
                  bg: '#C70606',
                }}
              >
                Save Change
              </AButton>
            </Flex>
          </ModalFooter>
        </ModalContent>
      </Modal>
    );
  }

  function modalDetail(customer: Contact) {
    return (
      <Modal
        isOpen={DetailModal.isOpen}
        onClose={DetailModal.onClose}
        isCentered
        size={'4xl'}
      >
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <Flex alignItems={'center'} justify={'space-between'}>
              <Flex>
                <AButton
                  variant={'outline'}
                  leftItem={
                    <Image
                      w={'20px'}
                      h={'20px'}
                      objectFit={'contain'}
                      src={'/icons/icon-arrow-left.svg'}
                    />
                  }
                  onClick={DetailModal.onClose}
                >
                  Back
                </AButton>
              </Flex>
              {
                customer.deleted_at && (
                  <Flex gap={1}>
                    <AButton
                      onClick={() => {
                        ActivateModal.onOpen();
                      }}
                      color={'white'}
                      _hover={{
                        bg: '#C70606',
                      }}
                    >
                      Activate Customer
                    </AButton>
                  </Flex>
                )
              }
              {!customer.deleted_at && (
                <Flex gap={1}>
                  <AButton
                    leftItem={
                      <Image
                        w={'20px'}
                        h={'20px'}
                        objectFit={'contain'}
                        src={'/icons/icon-edit.svg'}
                      />
                    }
                    onClick={() => {
                      DetailModal.onClose();
                      EditModal.onOpen();
                    }}
                    color={'white'}
                    _hover={{
                      bg: '#C70606',
                    }}
                  >
                    Edit
                  </AButton>
                  <AButton
                    variant={'outline'}
                    style={{ borderColor: 'grey' }}
                    leftItem={
                      <Image
                        w={'20px'}
                        h={'20px'}
                        objectFit={'contain'}
                        src={'/icons/icon-delete.svg  '}
                      />
                    }
                    onClick={() => {
                      DetailModal.onClose();
                      DeleteModal.onOpen();
                    }}
                    color={'grey'}
                  >
                    Delete
                  </AButton>
                </Flex>
              )}
            </Flex>
          </ModalHeader>
          <ModalBody>
            <Text color={'#6E7191'} fontSize={'20px'} py={2}>
              Contact Information
            </Text>
            <Flex direction={'column'} gap={1}>
              <Flex
                direction={'row'}
                borderBottomColor={'#FCFCFC'}
                borderBottomStyle={'solid'}
                borderBottomWidth={'2px'}
                py={2}
              >
                <Text flex={1}>Name</Text>
                <Text flex={1}>{customer.fullname}</Text>
              </Flex>
              <Flex
                direction={'row'}
                borderBottomColor={'#FCFCFC'}
                borderBottomStyle={'solid'}
                borderBottomWidth={'2px'}
                py={2}
              >
                <Text flex={1}>Email</Text>
                <Text flex={1}>{customer.email}</Text>
              </Flex>
              <Flex
                direction={'row'}
                borderBottomColor={'#FCFCFC'}
                borderBottomStyle={'solid'}
                borderBottomWidth={'2px'}
                py={2}
              >
                <Text flex={1}>Phone Number</Text>
                <Text flex={1}>{customer.phone_number}</Text>
              </Flex>
            </Flex>
            <br />
            <Text color={'#6E7191'} fontSize={'20px'} py={2}>
              Basic Information
            </Text>
            <Flex direction={'column'} gap={1}>
              <Flex
                direction={'row'}
                borderBottomColor={'#FCFCFC'}
                borderBottomStyle={'solid'}
                borderBottomWidth={'2px'}
                py={2}
              >
                <Text flex={1}>Customer ID</Text>
                <Text flex={1}>{customer.id}</Text>
              </Flex>
              <Flex
                direction={'row'}
                borderBottomColor={'#FCFCFC'}
                borderBottomStyle={'solid'}
                borderBottomWidth={'2px'}
                py={2}
              >
                <Text flex={1}>Type</Text>
                <Text flex={1}>{capitalize(customer.type)}</Text>
              </Flex>
              <Flex
                direction={'row'}
                borderBottomColor={'#FCFCFC'}
                borderBottomStyle={'solid'}
                borderBottomWidth={'2px'}
                py={2}
              >
                <Text flex={1}>Date Created</Text>
                <Text flex={1}>
                  {moment(customer.created_at)
                    .locale('id')
                    .format('Do MMMM YYYY, HH:mm:ss')}
                </Text>
              </Flex>
            </Flex>
            <br />
          </ModalBody>
          <ModalFooter>
            {!customer.deleted_at && (
              <Flex flex={1} justify={'center'}>
                <Link href={'payment-link/add?customer=' + String(customer.id)}>
                  <AButton
                    leftItem={
                      <Image
                        w={'20px'}
                        h={'20px'}
                        objectFit={'contain'}
                        src={'/icons/icon-link.svg'}
                      />
                    }
                    color={'white'}
                    _hover={{
                      bg: '#C70606',
                    }}
                  >
                    Create Payment Link
                  </AButton>
                </Link>
              </Flex>
            )}
          </ModalFooter>
        </ModalContent>
      </Modal>
    );
  }

  function modalDelete(customer: Contact) {
    return (
      <Modal
        isOpen={DeleteModal.isOpen}
        onClose={DeleteModal.onClose}
        isCentered
        size={'md'}
      >
        <ModalOverlay />
        <ModalContent>
          <ModalBody>
            <Center flexDirection={'column'}>
              <Text fontSize={'32px'} fontWeight={'800'} mb={5} mt={30}>
                Delete
              </Text>
              <Text mb={5}>Are you sure want do delete this customer?</Text>
            </Center>
          </ModalBody>
          <ModalFooter>
            <Flex flex={1} justify={'center'} gap={6}>
              <AButton
                onClick={DeleteModal.onClose}
                width={40}
                variant={'outline'}
                style={{ borderColor: '#2198D6' }}
                color={'#2198D6'}
              >
                Cancel
              </AButton>
              <AButton
                width={40}
                style={{ backgroundColor: '#CA024F', color: '#fff' }}
                onClick={() => deleteCustomer(customer)}
              >
                Delete
              </AButton>
            </Flex>
          </ModalFooter>
        </ModalContent>
      </Modal>
    );
  }

  function modalActivate(customer: Contact) {
    return (
      <Modal
        isOpen={ActivateModal.isOpen}
        onClose={ActivateModal.onClose}
        isCentered
        size={'md'}
      >
        <ModalOverlay />
        <ModalContent>
          <ModalBody>
            <Center flexDirection={'column'}>
              <Text fontSize={'32px'} fontWeight={'800'} mb={5} mt={30}>
                Activate
              </Text>
              <Text mb={5}>Are you sure want do Activate this customer?</Text>
            </Center>
          </ModalBody>
          <ModalFooter>
            <Flex flex={1} justify={'center'} gap={6}>
              <AButton
                onClick={ActivateModal.onClose}
                width={40}
                variant={'outline'}
                style={{ borderColor: '#2198D6' }}
                color={'#2198D6'}
              >
                Cancel
              </AButton>
              <AButton
                width={40}
                style={{ backgroundColor: '#CA024F', color: '#fff' }}
                onClick={() => activateCustomer(customer)}
              >
                Activate
              </AButton>
            </Flex>
          </ModalFooter>
        </ModalContent>
      </Modal>
    );
  }
}
