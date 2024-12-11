import { AButton } from "@/components/button/AButton";
import { TemplateAuth } from "@/template-auth";
import {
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
import { currencyFormatter } from "@/components/input-number";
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
        Data tidak ditemukan atau terjadi kesalahan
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
        >
          <Flex width={"100%"} flex={1} columnGap={"40px"}>
            {/* <OrderDetail transaction /> */}
            {loading === false && OrderDetail(transaction)}
            {loading === false && PaymentDetail(transaction)}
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
    return (
      <Card flex={1} borderRadius={24}>
        <CardHeader>
          <Heading size="md">Order Detail</Heading>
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
                <Text flex={1}>Date</Text>
                <Text flex={1}>
                  {moment(transaction?.created_at).format("DD-MM-YYYY, HH:mm")}
                </Text>
              </Flex>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Expiry Date</Text>
                <Text flex={1}>
                  {moment(transaction.expiry_date).format("DD-MM-YYYY, HH:mm")}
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
                <Text flex={1}>{transaction.identifier_id}</Text>
              </Flex>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Reference ID Third Party</Text>
                <Text flex={1}>
                  {getReferenceId(transaction)}
                </Text>
              </Flex>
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
                  <Text flex={1}>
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
                <Text flex={1}>
                  {currencyFormatter.format(transaction.amount)}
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
                <Text flex={1}>
                  {currencyFormatter.format(transaction.fee_final)}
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
                <Text flex={1}>
                  {currencyFormatter.format(transaction.aditional_fee_final)}
                </Text>
              </Flex>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Partner Reff</Text>
                <Text flex={1}>{transaction?.partner_reff ?? "-"}</Text>
              </Flex>
            </Box>
          </Stack>
        </CardBody>
      </Card>
    );
  }
  function PaymentDetail(transaction: Transaction) {
    return (
      <Card flex={1} height={"-webkit-fit-content"} borderRadius={24}>
        <CardHeader>
          <Heading size="md">Payment Detail</Heading>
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
                <Text flex={1}>
                  {transaction?.type?.assign_payment_method?.channel?.name}
                </Text>
              </Flex>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Channel ID</Text>
                <Text flex={1}>
                  {transaction?.type?.assign_payment_method?.channel?.id}
                </Text>
              </Flex>
              <Flex
                direction={"row"}
                borderBottomColor={"#DBD7D7"}
                borderBottomStyle={"solid"}
                borderBottomWidth={"1px"}
                py={2}
              >
                <Text flex={1}>Request Date</Text>
                <Text flex={1}>
                  {moment(transaction?.created_at).format("DD-MM-YYYY, HH:mm")}
                </Text>
              </Flex>
            </Box>
          </Stack>
        </CardBody>
      </Card>
    );
  }
}

function getReferenceId(row : Transaction) {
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
