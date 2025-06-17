import {
  Box,
  Flex,
  VStack,
  Heading,
  Grid,
  GridItem,
  Text,
  Button,
} from "@chakra-ui/react";
import React, { useState } from "react";
import { numberFormatter } from "../input-number";
import { InquiryResponse } from "./interface";
import { getBankNameByCode } from "./AccountForm";

interface DetailAccountProps {
  inquiryResponse: InquiryResponse | null;
  onContinueTransfer: () => void;
  onBack: () => void;
}

export default function DetailAccount({
  inquiryResponse,
  onContinueTransfer,
  onBack,
}: DetailAccountProps) {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleContinueTransfer = async () => {
    if (isLoading) return; // Prevent multiple clicks

    try {
      setIsLoading(true);
      await onContinueTransfer();
    } catch (error) {
      console.error("Error continuing transfer:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    if (isLoading) return; // Prevent going back during processing
    onBack();
  };

  return (
    <Flex
      borderRadius={"12px"}
      bg={"#FFF"}
      p={"20px 40px"}
      direction={"column"}
      gap={"18px"}
      w={"100%"}
    >
      <Box>
        {/* Title and Subtitle */}
        <VStack align="flex-start" spacing={2} mb={8}>
          <Heading as="h1" color="#0085E4" size="lg">
            Detail Account
          </Heading>
          <Text color="gray.600" mb={5}>
            Please correct your transaction before proceeding with the transfer
          </Text>
          <hr />
        </VStack>

        <Text fontWeight="bold" fontSize="xl" mb={5} color={"#0085E4"}>
          {inquiryResponse?.customer_name}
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
                  {/^\d+$/.test(String(inquiryResponse?.bank_name))
                    ? getBankNameByCode(
                        String(inquiryResponse?.bank_name).padStart(3, "0"),
                      )
                    : inquiryResponse?.bank_name}
                </Text>
              </Box>

              <Box>
                <Text fontWeight="bold" fontSize="lg" mb={2}>
                  Account Number
                </Text>
                <Text color="gray.600">{inquiryResponse?.account_number}</Text>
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
                    {numberFormatter.format(inquiryResponse?.amount || 0)}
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
                      (Number(inquiryResponse?.fee_final) ?? 0) +
                        ((Number(inquiryResponse?.aditional_fee_final) ?? 0) /
                          100) *
                          (Number(inquiryResponse?.amount) ?? 0),
                    )}
                  </Text>
                </Text>
              </Box>
            </VStack>
          </GridItem>
        </Grid>

        {/*Back Button */}
        <Button
          bg="transparent"
          color="#0085E4"
          size="lg"
          borderRadius="full"
          px={8}
          _hover={{ bg: "red.100", color: "white" }}
          onClick={handleBack}
          isLoading={isLoading}
        >
          {" "}
          Back
        </Button>

        {/* Continue Button */}
        <Button
          bg="#0085E4"
          color="white"
          size="lg"
          borderRadius="full"
          px={8}
          _hover={{ bg: "red.600" }}
          onClick={handleContinueTransfer}
          isLoading={isLoading}
        >
          Continue Transfer
        </Button>
      </Box>
    </Flex>
  );
}
