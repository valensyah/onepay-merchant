import { Flex, Image, useToast } from "@chakra-ui/react";
import { XTable } from "../table/XTable";
import moment from "moment";
import { currencyFormatter, formatRupiah } from "../input-number";
import { BackgroundColumn, FontColor } from "../table/interface";
import { Pagination } from "../pagination/Pagination";
import { useCallback, useEffect, useRef, useState } from "react";
import { defaultErrorToastProps, IPagination } from "@/util";
import { AButton } from "../button/AButton";
import { XInputRangeDate } from "../form/input/XInputRangeDate";
import {
  SendMoneyTransaction,
  SendMoneyTransactionStatus,
} from "data-design/src/entity/SendMoneyTransaction.entity";
import axios from "axios";
import { XInputText } from "../form/input/XInputText";
import { debounce } from "lodash";
import { XInputSelect } from "../form/input/XInputSelect";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { Type } from "../../../data-design/src/entity/AssignPaymentMethod.entity";
import { OnModalReady } from "@/components/modal/ModalInfo";
import { ModalExportLoading } from "@/components/modal/ModalExportLoading";

type Props = {
  onFilterChange: (range_date: Date[]) => void;
};

export function TransferHistoryTable({ onFilterChange }: Props) {
  const isFirstOpen = useRef(true);

  const toast = useToast();
  const [q, setQ] = useState<string>("");
  const [optionsBank, setOptionsBank] = useState<
    { label: string; value: string }[]
  >([]);
  const [queryBank, setQueryBank] = useState<string>("");
  const [range_date, setRangeDate] = useState<Date[]>([
    moment().startOf('month').toDate(),
    moment().endOf('month').toDate(),
  ]);
  const [loading_download, setLoadingDownload] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(10);
  const [list_transfer, setListTransfer] = useState<
    IPagination<SendMoneyTransaction>
  >({
    total: 0,
    data: [],
  });
  const total_page = Math.ceil(list_transfer.total / limit);
  const [modalExport, setModalExport] = useState<OnModalReady | null>(null);
  const [progressExport, setProgressExport] = useState<number>(0);
  const [status, setStatus] = useState<string>("");
  const optionsStatus = [
    {
      label: "All status",
      value: "",
    },
    {
      label: "Success",
      value: "SUCCESS",
    },
    {
      label: "Failed",
      value: "FAILED",
    },
    {
      label: "On Process",
      value: "ON_PROCESS",
    },
  ];

  const getListTransfer = useCallback(async () => {
    setLoading(true);

    if (!range_date[0] || !range_date[1]) {
      return;
    }

    if (moment(range_date[1]).diff(range_date[0], "days") >= 90) {
      toast({
        description: "Date cannot be over than 3 months",
        ...defaultErrorToastProps,
      });
      return;
    }

    try {
      const response = await axios.get("/finance/transfer-history", {
        params: {
          limit,
          offset: page * limit,
          start_date: moment(range_date[0]).format("YYYY-MM-DD"),
          end_date: moment(range_date[1]).format("YYYY-MM-DD"),
          account_name: q,
          bank_id: Number(queryBank),
          status: status,
        },
      });


      setListTransfer(response.data);
      if (!isFirstOpen.current) {
        onFilterChange(range_date);
      }

      if (response.data.data.length === 0) {
        toast({
          description: "Data not found or empty",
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
  }, [q, range_date, page, limit, toast, queryBank, status]);

  const debouncedGetListTopUp = useCallback(debounce(getListTransfer, 300), [
    getListTransfer,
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
  }, [q, queryBank, status, range_date]);

  async function getOptionsPaymentChannel() {
    setLoading(true);
    try {
      let response;
      let mappedOptions;

      response = await axios.get(`/finance/transfer-list-bank`);
      mappedOptions = response.data.data.map((item: any) => ({
        label: item.assign_payment_method.channel.name.toUpperCase(),
        value: item.assign_payment_method.channel.id,
      }));

      setOptionsBank([
        {
          label: "All bank name",
          value: "",
        },
        ...mappedOptions,
      ]);
    } catch (err: any) {
      alert(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getOptionsPaymentChannel();
  }, []);

  const downloadListTransfer = async () => {
    setLoadingDownload(true);

    if (!range_date[0] || !range_date[1]) {
      return;
    }

    if (moment(range_date[1]).diff(range_date[0], "days") >= 90) {
      toast({
        description: "Date cannot be over than 3 months",
        ...defaultErrorToastProps,
      });
      return;
    }

    try {
      const totalData = list_transfer.total ?? 0;

      if (totalData === 0) {
        toast({
          description: "No transactions found for export.",
          ...defaultErrorToastProps,
        });
        setLoadingDownload(false);
        return;
      }

      modalExport?.open();
      const limitData: number | any = process.env.LIMIT_EXPORT_DATA ?? 25000;
      const totalFile = Math.ceil(totalData / limitData);

      const take = parseInt(limitData);
      let skip = 0;

      const bufferList = [];

      for (let i = 1; i <= totalFile; i++) {
        const response = await axios.get("/finance/transfer-export", {
          params: {
            limit: take,
            offset: skip,
            start_date: moment(range_date[0]).format("YYYY-MM-DD"),
            end_date: moment(range_date[1]).format("YYYY-MM-DD"),
            account_name: q,
            bank_id: queryBank,
            status: status,
          },
        });

        bufferList.push(response.data.buffer);
        skip = skip + take;
        setProgressExport((i / totalFile) * 100);
      }

      const zip = new JSZip();

      let i = 1;
      bufferList.forEach((file: any) => {
        zip.file(`Transfer List Part ${i}.xlsx`, file.data);
        i = i + 1;
      });

      const content = await zip.generateAsync({ type: "blob" });
      setTimeout(() => {
        saveAs(
          content,
          `Transfer List ${moment().format("DD-MM-YYYY HH-mm-ss")}.zip`,
        );
      }, 1000);
      setLoadingDownload(false);
    } catch (err: any) {
      let errorDescription = "";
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
    <Flex direction={"column"}>
      <Flex
        borderRadius={"12px"}
        bg={"#FFF"}
        p={"18px"}
        alignItems={"center"}
        justify={"space-between"}
      >
        <Flex alignItems={"center"} gap={"5px"}>
          <XInputText
            leftItem={
              <Image
                ml={"12px"}
                w={"20px"}
                h={"20px"}
                objectFit={"contain"}
                src={"/icons/icon-search.svg"}
              />
            }
            key={""}
            value={q}
            onChange={(value: string) => setQ(value)}
            placeholder={"Search Name/Account/Reff"}
            style={{
              paddingTop: "5px",
              paddingBottom: "5px",
              paddingLeft: "36px",
              width: "250px",
              marginRight: "5px",
            }}
          />

          <XInputSelect
            type={"dropdown"}
            key={""}
            value={queryBank}
            onChange={setQueryBank}
            placeholder={"All bank name"}
            style={{ width: "250px", marginRight: "5px" }}
            options={optionsBank}
          />

          <XInputSelect
            type={"dropdown"}
            key={""}
            value={status}
            onChange={setStatus}
            placeholder={"All status"}
            style={{ width: "250px", marginRight: "5px" }}
            options={optionsStatus}
          />

          <XInputRangeDate
            rightItem={
              <Image
                mr={"12px"}
                w={"20px"}
                h={"20px"}
                objectFit={"contain"}
                src={"/icons/icon-calendar.svg"}
              />
            }
            type={"range-date"}
            dates={range_date}
            onDateChange={setRangeDate}
            key={""}
            style={{
              paddingRight: "36px",
              width: "250px",
              marginLeft: "5px",
            }}
          />
        </Flex>
        <Flex>
          <AButton
            onClick={() => {
              setQ("");
              setQueryBank("");
              setStatus("");
              setRangeDate([
                moment().startOf("month").toDate(),
                moment().endOf("month").toDate(),
              ]);
            }}
            bgColor={"white"}
            color={"#555555"}
            borderWidth={"1px"}
            borderColor={"#555555"}
            ml={2}
            style={{ marginRight: "10px" }}
          >
            Reset
          </AButton>

          <AButton
            isLoading={loading_download}
            onClick={downloadListTransfer}
            leftIcon={<Image src={"/icons/icon-export.svg"} />}
            color={"white"}
            bg={"#2394E5"}
            _hover={{
              bg: "#0161A5",
            }}
            borderRadius={"8px"}
          >
            Export
          </AButton>
        </Flex>
      </Flex>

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
                label: "Created At",
                key: "created_at",
                renderValue(row: SendMoneyTransaction) {
                  return moment(row.created_at).format("DD MMMM YYYY HH:mm");
                },
              },
              {
                label: "Success Date",
                key: "success_date",
                renderValue(row: SendMoneyTransaction) {
                  return row.transaction_date
                    ? moment(row.transaction_date).format("DD MMMM YYYY HH:mm")
                    : "-";
                },
              },
              {
                label: "Transaction ID",
                key: "id",
                renderValue(row: SendMoneyTransaction) {
                  return row.id;
                },
              },
              {
                label: "Merchant Reff",
                key: "merchant_reff",
                renderValue(row: SendMoneyTransaction) {
                  return row.merchant_reff;
                },
              },
              {
                label: "Patner Reff",
                key: "partner_reff",
                renderValue(row: SendMoneyTransaction) {
                  return row.partner_reff;
                },
              },
              {
                label: "Reference ID",
                key: "reference_id",
                renderValue(row: SendMoneyTransaction) {
                  return row.referenceNoThirdParty || "-";
                },
              },
              {
                label: "Type",
                key: "type",
                renderValue: (row: SendMoneyTransaction) => {
                  const type = row.pra_disburse?.assign_payment_method?.type;
                  const channel_code =
                    row.pra_disburse?.assign_payment_method?.channel_code;

                  if (type === Type.TRANSFER_VA) {
                    return "TRANSFER VA";
                  } else if (
                    type === Type.TRANSFER &&
                    [
                      "OVO",
                      "GOPAY",
                      "GOPAYDRIVER",
                      "SHOPEEPAY",
                      "LINKAJA",
                      "DANA",
                      "KASPRO",
                    ].includes(channel_code)
                  ) {
                    return "TRANSFER EWALLET";
                  } else {
                    return "TRANSFER BANK";
                  }
                },
              },
              {
                label: "A/N",
                key: "atas_nama",
                renderValue(row: SendMoneyTransaction) {
                  return row.account_name ? row.account_name : "-";
                },
              },
              {
                label: "Amount Transfer",
                key: "nominal_transfer",
                renderValue(row: SendMoneyTransaction) {
                  return formatRupiah(row.amount);
                },
              },
              {
                label: "Service Fee",
                key: "service_fee",
                renderValue(row: SendMoneyTransaction) {
                  return formatRupiah(
                    Number(row.fee_final) + Number(row.aditional_fee_final),
                  );
                },
              },
              {
                label: "Balance Out",
                key: "balance_out",
                renderValue(row: SendMoneyTransaction) {
                  const amount = Number(row.amount) || 0;
                  const transferFee =
                    Number(row.fee_final) + Number(row.aditional_fee_final) ||
                    0;
                  const balanceOut = amount + transferFee;

                  const redTextStyle = { color: "red" };

                  return (
                    <span style={redTextStyle}>
                      {row.status === SendMoneyTransactionStatus.SUCCESS
                        ? formatRupiah(balanceOut)
                        : "-"}
                    </span>
                  );
                },
              },

              {
                label: "Status",
                key: "status",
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
                    ? "700"
                    : "400";
                },
              },
              {
                label: "Destination Bank",
                key: "payment_channel",
                renderValue(row: SendMoneyTransaction) {
                  return (
                    row.pra_disburse?.assign_payment_method?.channel?.name.toUpperCase() ||
                    "-"
                  );
                },
              },
              {
                label: "Number Account",
                key: "account_number",
                renderValue(row: SendMoneyTransaction) {
                  return row.account_number;
                },
              },
              {
                label: "Description",
                key: "remark",
                renderValue(row: SendMoneyTransaction) {
                  return row.remark;
                },
              },
            ],
            data: list_transfer.data,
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
