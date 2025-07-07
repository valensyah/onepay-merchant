import { TemplateAuth } from "@/template-auth";
import {
  Box,
  Flex,
  Text,
  Image,
  Button,
  Divider,
  Heading,
  RadioGroup,
  Stack,
  Radio,
  SimpleGrid,
  Link,
  StackDivider,
  ListItem,
  UnorderedList,
  Center,
  Card,
  CardBody,
  Portal,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Spacer,
  Badge,
  Popover,
  PopoverBody,
  PopoverContent,
  PopoverTrigger,
  Code,
  useToast,
} from "@chakra-ui/react";
import {
  MerchantUser,
  MerchantUserRole,
} from "../../../../data-design/src/entity/MerchantUser.entity";
import { LegalEntityPICDataType } from "../../../../data-design/src/entity/LegalEntityPIC.entity";
import { useCallback, useEffect, useState } from "react";
import {
  generateGetServerSideProps,
  WithMerchantPageProps,
} from "../../../../cookies.util";
import { AButton } from "@/components/button/AButton";
import { XForm } from "@/components/form/XForm";
import { XTable } from "@/components/table/XTable";
import axios from "axios";
import {
  defaultErrorToastProps,
  defaultSuccessToastProps,
  IPagination,
} from "@/util";
import moment from "moment";
import { get } from "http";
import { MerchantUserStatus } from "data-design/src/entity/MerchantUserStatus.enum";
export const getServerSideProps = generateGetServerSideProps(
  "Setting-User-Management"
);

interface IPaginationMerchantUser<T> {
  total: number;
  data: T[];
  code: string | undefined;
}

let i = 0;

export default function (props: WithMerchantPageProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [list_merchant_user, setListMerchantUser] = useState<
    IPaginationMerchantUser<MerchantUser>
  >({
    total: 0,
    data: [],
    code: "",
  });
  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(10);
  const [ref_id, setRefId] = useState<string>("");
  const [range_date, setRangeDate] = useState<Date[]>([
    moment().startOf("year").toDate(),
    moment().endOf("month").toDate(),
  ]);
  const AddModal = useDisclosure();
  const DeleteModal = useDisclosure();
  const EditModal = useDisclosure();
  const StatusModal = useDisclosure();
  const toast = useToast();

  const [merchantUser, setMerchantUser] = useState<MerchantUser>({} as any);

  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  async function resendEmail(row: MerchantUser) {
    console.log(row);
    setLoading(true);
    try {
      await axios.post(`/merchant-user/resend-email`, {
        id: row.id,
        email: row.email,
        name: row.name,
      });
      toast({
        description: "Resend email success",
        ...defaultSuccessToastProps,
      });
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps,
      });
    } finally {
      setLoading(false);
    }
  }

  const getListMerchantUser = useCallback(async () => {
    setLoading(true);
    try {
      setListMerchantUser(
        (
          await axios.get("/merchant-user", {
            params: {
              limit,
              offset: page * limit,
              start_date: range_date[0],
              end_date: range_date[1],
            },
          })
        ).data
      );
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps,
      });
    } finally {
      setLoading(false);
    }
  }, [page, limit, ref_id, range_date]);

  async function deleteMerchantUser(row: MerchantUser) {
    console.log(row);
    setLoading(true);
    try {
      await axios.delete(`/merchant-user/${row.id}`);
      DeleteModal.onClose();
      getListMerchantUser();
    } catch (err: any) {
      if (err.response && err.response.status === 401) {
        window.location.href = "/login";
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
      const pl: MerchantUser = (
        await axios.post("/merchant-user", merchantUser)
      ).data;
      AddModal.onClose();
      getListMerchantUser();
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
        if (err.response && err.response.status === 401) {
          window.location.href = "/login";
        } else {
          toast({
            description: err.response.data.toString(),
            ...defaultErrorToastProps,
          });
        }
      }
    } finally {
      setLoading(false);
    }
  }

  async function updateMerchantUser(row: MerchantUser) {
    setLoading(true);
    try {
      const pl: MerchantUser = (
        await axios.put(`/merchant-user/${row.id}`, merchantUser)
      ).data;
      EditModal.onClose();
      getListMerchantUser();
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
        if (err.response && err.response.status === 401) {
          window.location.href = "/login";
        } else {
          toast({
            description: err.response.data.toString(),
            ...defaultErrorToastProps,
          });
        }
      }
    } finally {
      setLoading(false);
    }
  }

  async function updateStatusMerchantUser(row: MerchantUser) {
    setLoading(true);
    try {
      const pl: MerchantUser = (
        await axios.put(`/merchant-user/${row.id}`, {
          ...merchantUser,
          status: row.status === "ACTIVE" ? "INACTIVE" : "ACTIVE",
        })
      ).data;
      StatusModal.onClose();
      getListMerchantUser();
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
        if (err.response && err.response.status === 401) {
          window.location.href = "/login";
        } else {
          toast({
            description: err.response.data.toString(),
            ...defaultErrorToastProps,
          });
        }
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getListMerchantUser();
  }, [getListMerchantUser]);

  return (
    <TemplateAuth merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex align={"center"} justify={"space-between"} mb={3}>
        <Text fontSize={"1.9em"} fontWeight={900}>
          User Management
        </Text>
        {/* <Link href={'payment-link/add'}>
                    <AButton>
                        + Add New User
                    </AButton>
                </Link> */}
        <Portal>
          {modalAdd(merchantUser)}
          {modalDelete(merchantUser)}
          {modalEdit(merchantUser)}
          {modalStatus(merchantUser)}
        </Portal>
        <AButton
          onClick={() => {
            setMerchantUser({} as any);
            AddModal.onOpen();
          }}
          color={"white"}
          bg={"#2394E5"}
          _hover={{
            bg: "#0161A5",
          }}
        >
          + Add New User
        </AButton>
      </Flex>
      <Text fontSize={"1.0em"} fontWeight={300} mb={3}>
        Merchant Code: {list_merchant_user.code}
      </Text>
      <Flex
        borderRadius={"12px"}
        bg={"#FFF"}
        p={"18px"}
        direction={"column"}
        gap={"12px"}
      >
        <XTable
          loading={loading}
          data={{
            header: [
              {
                label: "No",
                key: "id",
              },
              {
                label: "Name",
                key: "name",
              },
              {
                label: "Email",
                key: "email",
              },
              {
                label: "Phone Number",
                key: "phone",
              },
              {
                label: "Role",
                key: "role",
              },
              {
                label: "Joined",
                key: "created_at",
                renderValue(row: MerchantUser) {
                  return moment(row.created_at).format("YYYY-MM-DD HH:mm");
                },
              },
              {
                label: "Status",
                key: "status",
                renderValue(row: MerchantUser) {
                  switch (row.status) {
                    case "PENDING":
                      return <Badge colorScheme="orange">{row.status}</Badge>;
                      break;

                    case "INVITATION_SEND":
                      return (
                        <Flex direction={"row"} align={"center"} gap={"8px"}>
                          <Badge colorScheme="purple">{row.status}</Badge>
                          <AButton
                            color={"#2198D6"}
                            variant={"outline"}
                            fontSize={".95em"}
                            border={"solid 1px #2198D6"}
                            h={"32px"}
                            px={"6px"}
                            py={"5px"}
                            onClick={() => {
                              resendEmail(row);
                            }}
                          >
                            Resend
                          </AButton>
                        </Flex>
                      );
                      break;

                    case "ACTIVE":
                      return <Badge colorScheme="green">{row.status}</Badge>;
                      break;

                    case "INACTIVE":
                      return <Badge colorScheme="red">{row.status}</Badge>;
                      break;

                    default:
                      return "";
                      break;
                  }
                },
              },
              {
                label: "Action",
                key: "id",
                renderValue(row: MerchantUser) {
                  if (!row.deleted_at) {
                    return action(row);
                  }
                },
              },
            ],
            data: list_merchant_user.data,
          }}
        />
      </Flex>
    </TemplateAuth>
  );

  function action(merchantUser: MerchantUser) {
    return (
      <Popover variant={"responsive"}>
        <PopoverTrigger>
          <Text ml={1} cursor={"pointer"}>
            ...
          </Text>
        </PopoverTrigger>
        <Portal>
          <PopoverContent>
            <PopoverBody>
              <Flex direction={"column"} gap={3} mr={2}>
                <Flex
                  align={"center"}
                  position={"relative"}
                  cursor={"pointer"}
                  onClick={() => {
                    setMerchantUser(merchantUser);
                    EditModal.onOpen();
                  }}
                >
                  <Box position={"absolute"} zIndex={99}>
                    <Image
                      ml={1}
                      w={"20px"}
                      h={"20px"}
                      objectFit={"contain"}
                      src={"/icons/icon-edit-action.svg"}
                    />
                  </Box>
                  <Text ml={8}>Edit</Text>
                </Flex>
                {/* {
                  merchantUser.role !== 'ADMIN' && !merchantUser.deleted_at &&
                  <Flex
                    align={'center'}
                    position={'relative'}
                    cursor={'pointer'}
                    onClick={() => {
                      setMerchantUser(merchantUser);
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
                } */}
                {merchantUser.status !== "INVITATION_SEND" && (
                  <Flex
                    align={"center"}
                    position={"relative"}
                    cursor={"pointer"}
                    onClick={() => {
                      setMerchantUser(merchantUser);
                      StatusModal.onOpen();
                    }}
                  >
                    <Box position={"absolute"} zIndex={99}>
                      <Image
                        ml={1}
                        w={"20px"}
                        h={"20px"}
                        objectFit={"contain"}
                        src={"/icons/icon-edit-action.svg"}
                      />
                    </Box>
                    (
                    <Text ml={8}>
                      {merchantUser.status === "ACTIVE"
                        ? "Deactivate"
                        : "Activate"}
                    </Text>
                    )
                  </Flex>
                )}
              </Flex>
            </PopoverBody>
          </PopoverContent>
        </Portal>
      </Popover>
    );
  }

  function modalAdd(merchantUser: MerchantUser) {
    return (
      <Modal
        isOpen={AddModal.isOpen}
        size="3000px"
        onClose={AddModal.onClose}
        isCentered
      >
        <ModalOverlay />
        <ModalContent w="1000px">
          <ModalHeader>Add New User</ModalHeader>
          <ModalCloseButton />
          <ModalBody w="1000px">
            <Flex direction={"column"} gap={"12px"} flex={1}>
              <SimpleGrid columns={2} spacing={10}>
                <XForm
                  forms={[
                    {
                      type: "text",
                      key: "name",
                      placeholder: "Name",
                      label: "Name",
                      required: true,
                      value: merchantUser.name,
                      onChange(name: string) {
                        setMerchantUser({
                          ...merchantUser,
                          name,
                        });
                      },
                    },
                    {
                      type: "text",
                      key: "phone",
                      placeholder: "Mobile Number",
                      label: "Mobile Number",
                      required: true,
                      value: merchantUser.phone,
                      onChange(phone: string) {
                        const cleanedPhone = phone.replace(
                          /[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~a-zA-Z]/g,
                          ""
                        );
                        setMerchantUser({
                          ...merchantUser,
                          phone: cleanedPhone,
                        });
                      },
                    },
                    {
                      type: "text",
                      key: "email",
                      placeholder: "Email",
                      label: "Email",
                      required: true,
                      value: merchantUser.email,
                      onChange(email: string) {
                        setMerchantUser({
                          ...merchantUser,
                          email,
                        });
                      },
                    },
                  ]}
                />
                <RadioGroup
                  name="role"
                  onChange={(role: MerchantUserRole) => {
                    setMerchantUser({
                      ...merchantUser,
                      role,
                    });
                  }}
                >
                  <Flex>
                    <Text
                      fontSize={"14px"}
                      fontWeight={700}
                      color={"#7A7575"}
                      mb="1.5"
                      mr="1"
                    >
                      Choose Role
                    </Text>
                    <Text
                      fontSize={"14px"}
                      fontWeight={700}
                      color={"#FF3B3B"}
                      mb="1.5"
                    >
                      *
                    </Text>
                  </Flex>
                  <Card>
                    <CardBody>
                      <Stack divider={<StackDivider />} spacing="4">
                        <Box>
                          <Text
                            fontSize={"16px"}
                            fontWeight={700}
                            color={"#6E7191"}
                          >
                            Finance
                          </Text>
                          <Flex>
                            <UnorderedList>
                              <ListItem>View and Export Transaction</ListItem>
                              <ListItem>View and Export Send Money</ListItem>
                              <ListItem>View Fee Schema</ListItem>
                            </UnorderedList>
                            <Spacer />
                            <Radio
                              size="lg"
                              value={MerchantUserRole.FINANCE}
                            ></Radio>
                          </Flex>
                        </Box>
                        <Box>
                          <Text
                            fontSize={"16px"}
                            fontWeight={700}
                            color={"#6E7191"}
                          >
                            Technical
                          </Text>
                          <Flex>
                            <UnorderedList>
                              <ListItem>Integrations</ListItem>
                              <ListItem>Activity Log</ListItem>
                            </UnorderedList>
                            <Spacer />
                            <Radio
                              size="lg"
                              value={MerchantUserRole.TECHNICAL}
                            ></Radio>
                          </Flex>
                        </Box>
                        <Box>
                          <Text
                            fontSize={"16px"}
                            fontWeight={700}
                            color={"#6E7191"}
                          >
                            Bussiness
                          </Text>
                          <Flex>
                            <UnorderedList>
                              <ListItem>View and Export Transaction</ListItem>
                              <ListItem>View and Export Send Money</ListItem>
                              <ListItem>Payment Link</ListItem>
                              <ListItem>Customer</ListItem>
                              <ListItem>View Fee Schema</ListItem>
                            </UnorderedList>
                            <Spacer />
                            <Radio
                              size="lg"
                              value={MerchantUserRole.BUSINESS}
                            ></Radio>
                          </Flex>
                        </Box>
                      </Stack>
                    </CardBody>
                  </Card>
                </RadioGroup>
              </SimpleGrid>
            </Flex>
          </ModalBody>
          <ModalFooter>
            <Flex flex={1} justify={"center"}>
              <Button
                isLoading={loading}
                mr="3"
                onClick={AddModal.onClose}
                borderRadius={"8px"}
              >
                Cancel
              </Button>
              <Button
                isLoading={loading}
                colorScheme="blue"
                borderRadius={"8px"}
                onClick={submit}
                bg={"#2394E5"}
                _hover={{
                  bg: "#0161A5",
                }}
              >
                Save & Send Invitation
              </Button>
            </Flex>
          </ModalFooter>
        </ModalContent>
      </Modal>
    );
  }

  function modalEdit(merchantUser: MerchantUser) {
    return (
      <Modal
        isOpen={EditModal.isOpen}
        size="3000px"
        onClose={EditModal.onClose}
        isCentered
      >
        <ModalOverlay />
        <ModalContent w="1000px">
          <ModalHeader>Edit User</ModalHeader>
          <ModalCloseButton />
          <ModalBody w="1000px">
            <Flex direction={"column"} gap={"12px"} flex={1}>
              <SimpleGrid columns={2} spacing={10}>
                <XForm
                  forms={[
                    {
                      type: "text",
                      key: "name",
                      placeholder: "Name",
                      label: "Name",
                      required: true,
                      value: merchantUser.name,
                      onChange(name: string) {
                        setMerchantUser({
                          ...merchantUser,
                          name,
                        });
                      },
                    },
                    {
                      type: "text",
                      key: "phone",
                      placeholder: "Mobile Number",
                      label: "Mobile Number",
                      required: true,
                      value: merchantUser.phone,
                      onChange(phone: string) {
                        const cleanedPhone = phone.replace(
                          /[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~a-zA-Z]/g,
                          ""
                        );
                        setMerchantUser({
                          ...merchantUser,
                          phone: cleanedPhone,
                        });
                      },
                    },
                    {
                      type: "text",
                      key: "email",
                      placeholder: "Email",
                      label: "Email",
                      required: true,
                      disabled: merchantUser.status === "ACTIVE" ? true : false,
                      value: merchantUser.email,
                      onChange(email: string) {
                        setMerchantUser({
                          ...merchantUser,
                          email,
                        });
                      },
                    },
                  ]}
                />
                {merchantUser.role !== "ADMIN" && (
                  <RadioGroup
                    name="role"
                    value={merchantUser.role}
                    onChange={(role: MerchantUserRole) => {
                      setMerchantUser({
                        ...merchantUser,
                        role,
                      });
                    }}
                  >
                    <Flex>
                      <Text
                        fontSize={"14px"}
                        fontWeight={700}
                        color={"#7A7575"}
                        mb="1.5"
                        mr="1"
                      >
                        Choose Role
                      </Text>
                      <Text
                        fontSize={"14px"}
                        fontWeight={700}
                        color={"#FF3B3B"}
                        mb="1.5"
                      >
                        *
                      </Text>
                    </Flex>
                    <Card>
                      <CardBody>
                        <Stack divider={<StackDivider />} spacing="4">
                          <Box>
                            <Text
                              fontSize={"16px"}
                              fontWeight={700}
                              color={"#6E7191"}
                            >
                              Finance
                            </Text>
                            <Flex>
                              <UnorderedList>
                                <ListItem>View and Export Transaction</ListItem>
                                <ListItem>View and Export Send Money</ListItem>
                                <ListItem>View Fee Schema</ListItem>
                              </UnorderedList>
                              <Spacer />
                              <Radio
                                size="lg"
                                value={MerchantUserRole.FINANCE}
                              ></Radio>
                            </Flex>
                          </Box>
                          <Box>
                            <Text
                              fontSize={"16px"}
                              fontWeight={700}
                              color={"#6E7191"}
                            >
                              Technical
                            </Text>
                            <Flex>
                              <UnorderedList>
                                <ListItem>Integrations</ListItem>
                                <ListItem>Activity Log</ListItem>
                              </UnorderedList>
                              <Spacer />
                              <Radio
                                size="lg"
                                value={MerchantUserRole.TECHNICAL}
                              ></Radio>
                            </Flex>
                          </Box>
                          <Box>
                            <Text
                              fontSize={"16px"}
                              fontWeight={700}
                              color={"#6E7191"}
                            >
                              Bussiness
                            </Text>
                            <Flex>
                              <UnorderedList>
                                <ListItem>View and Export Transaction</ListItem>
                                <ListItem>View and Export Send Money</ListItem>
                                <ListItem>Payment Link</ListItem>
                                <ListItem>Customer</ListItem>
                                <ListItem>View Fee Schema</ListItem>
                              </UnorderedList>
                              <Spacer />
                              <Radio
                                size="lg"
                                value={MerchantUserRole.BUSINESS}
                              ></Radio>
                            </Flex>
                          </Box>
                        </Stack>
                      </CardBody>
                    </Card>
                  </RadioGroup>
                )}
              </SimpleGrid>
            </Flex>
          </ModalBody>
          <ModalFooter>
            <Flex flex={1} justify={"center"}>
              <Button
                isLoading={loading}
                mr="3"
                onClick={EditModal.onClose}
                borderRadius={"8px"}
              >
                Cancel
              </Button>
              <Button
                isLoading={loading}
                colorScheme="blue"
                borderRadius={"8px"}
                bg={"#2394E5"}
                _hover={{
                  bg: "#0161A5",
                }}
                onClick={() => updateMerchantUser(merchantUser)}
              >
                Save
              </Button>
            </Flex>
          </ModalFooter>
        </ModalContent>
      </Modal>
    );
  }

  function modalDelete(merchantUser: MerchantUser) {
    return (
      <Modal
        isOpen={DeleteModal.isOpen}
        onClose={DeleteModal.onClose}
        isCentered
        size={"md"}
      >
        <ModalOverlay />
        <ModalContent>
          <ModalBody>
            <Center flexDirection={"column"}>
              <Text fontSize={"32px"} fontWeight={"800"} mb={5} mt={30}>
                Delete
              </Text>
              <Text mb={5}>Are you sure want do delete this user?</Text>
            </Center>
          </ModalBody>
          <ModalFooter>
            <Flex flex={1} justify={"center"} gap={6}>
              <AButton
                onClick={DeleteModal.onClose}
                width={40}
                variant={"outline"}
                color={"#2198D6"}
                borderColor={"#2198D6"}
              >
                Cancel
              </AButton>
              <AButton
                width={40}
                style={{ backgroundColor: "#FF3B3B", color: "#fff" }}
                onClick={() => deleteMerchantUser(merchantUser)}
              >
                Delete
              </AButton>
            </Flex>
          </ModalFooter>
        </ModalContent>
      </Modal>
    );
  }

  function modalStatus(merchantUser: MerchantUser) {
    const stat = merchantUser.status === "INACTIVE" ? "Activate" : "Deactivate";
    return (
      <Modal
        isOpen={StatusModal.isOpen}
        onClose={StatusModal.onClose}
        isCentered
        size={"md"}
      >
        <ModalOverlay />
        <ModalContent>
          <ModalBody>
            <Center flexDirection={"column"}>
              <Text fontSize={"32px"} fontWeight={"800"} mb={5} mt={30}>
                {stat}
              </Text>
              <Text mb={5}>Are you sure want to {stat} this user?</Text>
            </Center>
          </ModalBody>
          <ModalFooter>
            <Flex flex={1} justify={"center"} gap={6}>
              <AButton
                onClick={StatusModal.onClose}
                width={40}
                variant={"outline"}
                color={"#2198D6"}
                borderColor={"#2198D6"}
              >
                Cancel
              </AButton>
              <AButton
                width={40}
                style={{ backgroundColor: "#2198D6", color: "#FFF" }}
                onClick={() => {
                  updateStatusMerchantUser(merchantUser);
                }}
              >
                {stat}
              </AButton>
            </Flex>
          </ModalFooter>
        </ModalContent>
      </Modal>
    );
  }
}
