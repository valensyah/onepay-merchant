import {
  Button,
  Circle,
  Image,
  Flex,
  Text,
  Box,
  Grid,
  GridItem,
  VStack,
} from "@chakra-ui/react";
import { AButton } from "../button/AButton";
import { numberFormatter } from "../input-number";
import { getBankNameByCode } from "./AccountForm";

interface WithdrawStatusProps {
  detailAccount: any;
  status: "success" | "failed";
  description?: string;
}

const WithdrawStatus = ({
  description,
  status,
  detailAccount,
}: WithdrawStatusProps) => {
  return (
    <Flex
      borderRadius={"12px"}
      bg={"#FFF"}
      p={"20px 40px"}
      direction={"column"}
      gap={"18px"}
      w={"100%"}
    >
      <Flex direction={"column"} gap={"40px"} p={"40px"}>
        <Flex direction={"column"} gap={"20px"}>
          <Flex direction={"column"} align={"center"} gap={"10px"}>
            <Circle color={"white"}>
              <Image
                src={
                  status === "success"
                    ? "/icons/icon-withdraw-success.svg"
                    : "/icons/icon-withdraw-failed.svg"
                }
              />
            </Circle>
            <Flex direction={"column"} align={"center"}>
              <Text
                fontSize="xl"
                fontWeight="bold"
                color={status === "success" ? "#0CBC8B" : "#E70000"}
              >
                {status === "success" ? "Transfer Success" : "Transfer Failed"}
              </Text>
              <Text textAlign="center" color="#1B1F26B8" fontSize={"16px"}>
                {description}
              </Text>
            </Flex>
          </Flex>
          <Flex direction={"column"} gap={"30px"}>
            <Text fontSize="xl" fontWeight="bold" color={"#E70000"}>
              {detailAccount?.customer_name ?? "-"}
            </Text>
            {/* Details Grid */}
            <Grid templateColumns="repeat(2, 1fr)" gap={6} mb={8}>
              {/* Left Column */}
              <GridItem>
                <VStack align="flex-start" spacing={6}>
                  <Box>
                    <Text fontWeight="bold" fontSize="lg" mb={2}>
                      Bank Name
                    </Text>
                    <Text color="gray.600">
                      {/^\d+$/.test(String(detailAccount?.bank_name))
                        ? getBankNameByCode(
                            String(detailAccount?.bank_name).padStart(3, "0")
                          )
                        : detailAccount?.bank_name}
                    </Text>
                  </Box>
                  <Box>
                    <Text fontWeight="bold" fontSize="lg" mb={2}>
                      Account Number
                    </Text>
                    <Text color="gray.600">
                      {detailAccount?.account_number}
                    </Text>
                  </Box>
                </VStack>
              </GridItem>

              {/* Right Column */}
              <GridItem>
                <VStack align="flex-start" spacing={6}>
                  <Box>
                    <Text fontWeight="bold" fontSize="lg" mb={2}>
                      Amount
                    </Text>
                    <Text>
                      <Text as="span" color="gray.400">
                        RP{" "}
                      </Text>
                      <Text as="span" color="gray.700">
                        {numberFormatter.format(detailAccount?.amount || 0)}
                      </Text>
                    </Text>
                  </Box>

                  <Box>
                    <Text fontWeight="bold" fontSize="lg" mb={2}>
                      Fee
                    </Text>
                    <Text>
                      <Text as="span" color="gray.400">
                        RP{" "}
                      </Text>
                      <Text as="span" color="gray.700">
                        {numberFormatter.format(
                          (Number(detailAccount?.fee_final) ?? 0) +
                            ((Number(detailAccount?.aditional_fee_final) ?? 0) /
                              100) *
                              (Number(detailAccount?.amount) ?? 0)
                        )}
                      </Text>
                    </Text>
                  </Box>
                </VStack>
              </GridItem>
            </Grid>
          </Flex>
        </Flex>
        <Flex direction={"row"}>
          <AButton
            borderRadius={"58px"}
            variant={"primary"}
            fontSize={"17px"}
            p={"16px 24px"}
            w={"223px"}
            h={"48px"}
            onClick={() => (window.location.href = "/main")}
          >
            Back
          </AButton>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default WithdrawStatus;
