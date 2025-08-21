import { AButton } from "@/components/button/AButton";
import { TemplateAuth } from "@/template-auth";
import {
  Badge,
  Box,
  Card,
  CardBody,
  CardHeader,
  Flex,
  Heading,
  Image,
  Stack,
  Text,
  useToast,
} from "@chakra-ui/react";
import axios from "axios";
import {
  WithMerchantPageProps,
  generateGetServerSideProps,
} from "../../../../cookies.util";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { currencyFormatter, formatRupiah } from "@/components/input-number";
import { Transaction } from "data-design/src/entity/Transaction.entity";
import moment from "moment";
import { defaultErrorToastProps } from "@/util";
export const getServerSideProps = generateGetServerSideProps("Transaction");

export default function (props: WithMerchantPageProps) {
  const [loading, setLoading] = useState<boolean>(true);
  const [transaction, setTransaction] = useState<any>({});
  const router = useRouter();
  const { id } = router.query;
  const toast = useToast();
  function getStatusStyle(status: string) {
    switch (status) {
      case "EXPIRED":
        return <Badge colorScheme="red">EXPIRED</Badge>;
      case "SETTLED":
        return <Badge colorScheme="green">PAID & SETTLED</Badge>;
      case "PAID":
        return <Badge colorScheme="green">PAID</Badge>;
      case "UNPAID":
        return <Badge>UNPAID</Badge>;
      case "FAILED":
        return <Badge colorScheme="red">FAILED</Badge>;
      default:
        return <Badge>UNKNOWN</Badge>;
    }
  }

  async function getTransactionDetail() {
    setLoading(true);
    try {
      const transaction_result = await axios.get(`/transaction-detail/${id}`);
      setTransaction(transaction_result.data);
      console.log(transaction_result.data);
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
    getTransactionDetail();
  }, []);

  if (Object.keys(transaction).length === 0) {
    return (
      <TemplateAuth merchant={props.merchant} merchantUser={props.merchantUser}>
        <Flex>
          <AButton
            variant={"white"}
            mb={"16px"}
            leftItem={
              <Image
                w={"20px"}
                h={"20px"}
                objectFit={"contain"}
                src={"/icons/icon-arrow-left.svg"}
              />
            }
            onClick={() => {
              router.back();
            }}
          >
            Back
          </AButton>
        </Flex>
        Loading
      </TemplateAuth>
    );
  } else {
    return (
      <TemplateAuth merchant={props.merchant} merchantUser={props.merchantUser}>
        <Flex>
          <AButton
            variant={"white"}
            mb={"16px"}
            leftItem={
              <Image
                w={"20px"}
                h={"20px"}
                objectFit={"contain"}
                src={"/icons/icon-arrow-left.svg"}
              />
            }
            onClick={() => {
              router.back();
            }}
          >
            Back
          </AButton>
        </Flex>
        <Flex mb={"8px"}>
          <Text fontSize={"1.9em"} fontWeight={800}>
            Detail Transaction
          </Text>
        </Flex>
        <Flex
          borderRadius={"12px"}
          bg={"#FFF"}
          p={"24px 24px"}
          alignItems={"flex-start"}
          direction={"column"}
          rowGap={"48px"}
          wrap={"wrap"}
        >
          <Flex
            width={"100%"}
            flex={1}
            columnGap={"40px"}
            wrap={"wrap"}
            direction={"row"}
            justifyContent={"space-between"}
          >
            {/* <OrderDetail transaction /> */}
            {loading === false && OrderDetail(transaction)}
            <Flex flex={1} direction={"column"} gap={"40px"}>
              {loading === false && CustomerDetail(transaction)}
              {loading === false && TransactionDate(transaction)}
            </Flex>
            {/* <PaymentDetail transaction={transaction} /> */}
          </Flex>

          <Flex width={"100%"} columnGap={"40px"}>
            {/* <AccessLog detailDummy={transaction} />
          <HistoryDetail detailDummy={transaction} /> */}
          </Flex>
        </Flex>
      </TemplateAuth>
    );
  }
  function OrderDetail(transaction: Transaction) {
    const status = getStatus(transaction);
    const final_status = getStatusStyle(status);

    return (
      <Card flex={1} borderRadius={24} h={"min"}>
        <CardHeader>
          <Heading size="md">Order Detail</Heading>
        </CardHeader>

        <CardBody mt={"-20px"}>
          <Stack spacing="4">
            <Box>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Partner Reff</Text>
                <Text flex={1} fontWeight="bold">
                  {transaction?.partner_reff ?? "-"}
                </Text>
              </Flex>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Order Number</Text>
                <Text flex={1} fontWeight="bold">
                  {transaction.identifier_id ?? "-"}
                </Text>
              </Flex>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>RRN</Text>
                <Text flex={1} fontWeight="bold">
                  {transaction?.rrn || "-"}
                </Text>
              </Flex>
              {props.merchant.type === "PRODUCTION" && (
                <Flex
                  direction={"row"}
                  borderBottomColor={"#DBD7D7"}
                  borderBottomStyle={"solid"}
                  borderBottomWidth={"1px"}
                  py={2}
                >
                  <Text flex={1}>Reference ID</Text>
                  <Text flex={1} fontWeight="bold">
                    {getReferenceId(transaction)}
                  </Text>
                </Flex>
              )}
              {transaction.data_virtual_account &&
              transaction.data_virtual_account[0] ? (
                <Flex
                  direction={"row"}
                  borderBottomColor={"#DBD7D7"}
                  borderBottomStyle={"solid"}
                  borderBottomWidth={"1px"}
                  py={2}
                >
                  <Text flex={1}>Virtual Account Number</Text>
                  <Text flex={1} fontWeight="bold">
                    {transaction.data_virtual_account[0].virtual_account_number}
                  </Text>
                </Flex>
              ) : null}
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Amount</Text>
                <Text flex={1} fontWeight="bold">
                  {formatRupiah(transaction.amount)}
                </Text>
              </Flex>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Fee</Text>
                <Text flex={1} fontWeight="bold">
                  {formatRupiah(transaction.fee_final)}
                </Text>
              </Flex>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Additional Fee</Text>
                <Text flex={1} fontWeight="bold">
                  {formatRupiah(transaction.aditional_fee_final)}
                </Text>
              </Flex>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Final Fee</Text>
                <Text flex={1} fontWeight="bold" style={{ fontWeight: "bold" }}>
                  {formatRupiah(
                    (Number(transaction.fee_final) || 0) +
                      (Number(transaction.aditional_fee_final) || 0),
                  )}
                </Text>
              </Flex>

              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Status Transaction</Text>
                <Text flex={1} fontWeight="bold">
                  {final_status}
                </Text>
              </Flex>
            </Box>
          </Stack>
        </CardBody>
      </Card>
    );
  }
  function CustomerDetail(transaction: Transaction) {
    return (
      <Card flex={1} height={"-webkit-fit-content"} borderRadius={24}>
        <CardHeader>
          <Heading size="md">Customer Detail</Heading>
        </CardHeader>

        <CardBody mt={"-20px"}>
          <Stack spacing="4">
            <Box>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Customer Name</Text>
                <Text flex={1} fontWeight={"bold"}>
                  {
                    // Todo : Change to customer name
                    transaction.customer_name || "-"
                  }
                </Text>
              </Flex>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Phone Number</Text>
                <Text flex={1} fontWeight={"bold"}>
                  {
                    // Todo : Change to customer name
                    transaction.customer_phone || "-"
                  }
                </Text>
              </Flex>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Email</Text>
                <Text flex={1} fontWeight={"bold"}>
                  {
                    // Todo : Change to customer name
                    transaction.customer_email || "-"
                  }
                </Text>
              </Flex>
            </Box>
          </Stack>
        </CardBody>
      </Card>
    );
  }
  function TransactionDate(transaction: Transaction) {
    return (
      <Card flex={1} height={"-webkit-fit-content"} borderRadius={24}>
        <CardHeader>
          <Heading size="md">Transaction Date</Heading>
        </CardHeader>

        <CardBody mt={"-20px"}>
          <Stack spacing="4">
            <Box>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Created</Text>
                <Text flex={1} fontWeight={"bold"}>
                  {transaction?.created_at
                    ? moment(transaction?.created_at).format(
                        "DD-MM-YYYY, HH:mm",
                      )
                    : "-"}
                </Text>
              </Flex>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Payment</Text>
                <Text flex={1} fontWeight={"bold"}>
                  {transaction?.payment_date
                    ? moment(transaction?.payment_date).format(
                        "DD-MM-YYYY, HH:mm",
                      )
                    : "-"}
                </Text>
              </Flex>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Settled</Text>
                <Text flex={1} fontWeight={"bold"}>
                  {transaction?.settlement_date
                    ? moment(transaction?.settlement_date).format(
                        "DD-MM-YYYY, HH:mm",
                      )
                    : "-"}
                </Text>
              </Flex>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Expired</Text>
                <Text flex={1} fontWeight={"bold"}>
                  {transaction?.expiry_date
                    ? moment(transaction?.expiry_date).format(
                        "DD-MM-YYYY, HH:mm",
                      )
                    : "-"}
                </Text>
              </Flex>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Failed</Text>
                <Text flex={1} fontWeight={"bold"}>
                  {transaction?.failed_date
                    ? moment(transaction?.failed_date).format(
                        "DD-MM-YYYY, HH:mm",
                      )
                    : "-"}
                </Text>
              </Flex>
            </Box>
          </Stack>
        </CardBody>
      </Card>
    );
  }
}

function getReferenceId(row: Transaction) {
  if (row.data_qris.length > 0) {
    return row.data_qris[0].reference_id_third_party;
  } else if (row.data_virtual_account.length > 0) {
    return row.data_virtual_account[0].reference_id_third_party;
  } else if (row.data_ewallet.length > 0) {
    return row.data_ewallet[0].reference_id_third_party;
  } else if (row.data_ovo.length > 0) {
    return row.data_ovo[0].reference_id_third_party;
  } else {
    return "No Reference Available";
  }
}

function getStatus(row: Transaction) {
  if (row.data_qris.length > 0) {
    return getStatusBasedChannel(row.data_qris, row);
  } else if (row.data_virtual_account.length > 0) {
    return getStatusBasedChannel(row.data_virtual_account, row);
  } else if (row.data_ewallet.length > 0) {
    return getStatusBasedChannel(row.data_ewallet, row);
  } else if (row.data_ovo.length > 0) {
    return getStatusBasedChannel(row.data_ovo, row);
  } else {
    return "No Reference Available";
  }
}

function getStatusBasedChannel(rowChild: any, row: any) {
  if (
    moment.utc(moment()).isAfter(row.expiry_date) &&
    row.success === false &&
    rowChild[0].status === "WAITING_FOR_PAYMENT"
  ) {
    return "EXPIRED";
  } else if (row.success === true && rowChild[0].status === "SETTLED") {
    return "SETTLED";
  } else if (row.success === false && rowChild[0].status === "PAID") {
    return "PAID";
  } else if (row.success === false && rowChild[0].status === "FAILED") {
    return "FAILED";
  } else {
    return "UNPAID";
  }
}

const HistoryDetail = ({ transaction }: TransactionDetailProps) => {
  return (
    <Card flex={1} borderRadius={24}>
      <CardHeader>
        <Heading size="md">History Detail</Heading>
      </CardHeader>

      <CardBody>
        <Stack spacing="4">
          <Box>
            <Flex
              direction={"row"}
              borderBottomColor={"#DBD7D7"}
              borderBottomStyle={"solid"}
              borderBottomWidth={"1px"}
              py={2}
            >
              <Text flex={1}>Payment Channel</Text>
              {/* <Text flex={1}>{transaction.paymentChannel}</Text> */}
            </Flex>
            <Flex
              direction={"row"}
              borderBottomColor={"#DBD7D7"}
              borderBottomStyle={"solid"}
              borderBottomWidth={"1px"}
              py={2}
            >
              <Text flex={1}>Channel ID</Text>
              {/* <Text flex={1}>{transaction.channelId}</Text> */}
            </Flex>
            <Flex
              direction={"row"}
              borderBottomColor={"#DBD7D7"}
              borderBottomStyle={"solid"}
              borderBottomWidth={"1px"}
              py={2}
            >
              <Text flex={1}>Request Date</Text>
              {/* <Text flex={1}>{transaction.requestDate}</Text> */}
            </Flex>
            <Flex
              direction={"row"}
              borderBottomColor={"#DBD7D7"}
              borderBottomStyle={"solid"}
              borderBottomWidth={"1px"}
              py={2}
            >
              <Text flex={1}>Merchant Request</Text>
              {/* <Text flex={1}>{transaction.merchantRequest}</Text> */}
            </Flex>
            <Flex
              direction={"row"}
              borderBottomColor={"#DBD7D7"}
              borderBottomStyle={"solid"}
              borderBottomWidth={"1px"}
              py={2}
            >
              <Text flex={1}>Amount</Text>
              {/* <Text flex={1}>{transaction.bankRequest}</Text> */}
            </Flex>
          </Box>
        </Stack>
      </CardBody>
    </Card>
  );
};

const AccessLog = ({ transaction }: TransactionDetailProps) => {
  return (
    <Card flex={1} borderRadius={24}>
      <CardHeader>
        <Heading size="md">Access Log</Heading>
      </CardHeader>

      <CardBody>
        <Stack spacing="4">
          <Box>
            <Flex
              direction={"row"}
              borderBottomColor={"#DBD7D7"}
              borderBottomStyle={"solid"}
              borderBottomWidth={"1px"}
              py={2}
            >
              <Text flex={1}>June 01, 2023</Text>
              {/* <Text flex={1}>{detailDummy.customerDetail.paymentChannel}</Text> */}
            </Flex>
            <Flex
              direction={"row"}
              borderBottomColor={"#DBD7D7"}
              borderBottomStyle={"solid"}
              borderBottomWidth={"1px"}
              py={2}
            >
              <Text flex={1}>User IP</Text>
              {/* <Text flex={1}>{transaction.userIp}</Text> */}
            </Flex>
            <Flex
              direction={"row"}
              borderBottomColor={"#DBD7D7"}
              borderBottomStyle={"solid"}
              borderBottomWidth={"1px"}
              py={2}
            >
              <Text flex={1}>User URL Referrer</Text>
              {/* <Text flex={1}>{transaction.userUrlReferal}</Text> */}
            </Flex>
            <Flex
              direction={"row"}
              borderBottomColor={"#DBD7D7"}
              borderBottomStyle={"solid"}
              borderBottomWidth={"1px"}
              py={2}
            >
              <Text flex={1}>User Agent</Text>
              {/* <Text flex={1}>{transaction.userAgent}</Text> */}
            </Flex>
            <Flex
              direction={"row"}
              borderBottomColor={"#DBD7D7"}
              borderBottomStyle={"solid"}
              borderBottomWidth={"1px"}
              py={2}
            >
              <Text flex={1}>Detail</Text>
              {/* <Text flex={1}>{transaction.detail}</Text> */}
            </Flex>
          </Box>
        </Stack>
      </CardBody>
    </Card>
  );
};
function filterVA(va: String) {
  if (va != null) {
    return (
      <Flex
        direction={"row"}
        borderBottomColor={"#DBD7D7"}
        borderBottomStyle={"solid"}
        borderBottomWidth={"1px"}
        py={2}
      >
        <Text flex={1}>Virtual Account Number</Text>
        <Text flex={1}>{va}</Text>
      </Flex>
    );
  } else {
    return "";
  }
}

export interface TransactionDetailProps {
  transaction: Transaction;
}
