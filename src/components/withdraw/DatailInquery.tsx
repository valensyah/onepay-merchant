import { Box, Grid, VStack, Badge, Button, Text, Divider, Flex } from '@chakra-ui/react'
import { InquiryHistory } from 'data-design/src/entity/InquiryHistory.entity'
import React from 'react'
interface DatailInqueryProps {
  data: InquiryHistory,
  onClose: () => void
}
export default function DatailInquery({ data, onClose }: DatailInqueryProps) {
  return (
    <Flex
      borderRadius={'12px'}
      bg={'#FFF'}
      p={'20px 40px'}
      direction={'column'}
      gap={'18px'}
      w={'100%'}
    >
      <Box p={6}>
        <Grid templateColumns="1fr 1fr" gap={8}>
          {/* Payment Detail Section */}
          <Box borderRadius="lg" p={6}  bg="white" boxShadow={'md'}>
            <Text fontSize="xl" fontWeight="bold" mb={4}>
              Payment Detail
            </Text>

            <VStack spacing={4} align="stretch">
              <Grid templateColumns="1fr 1fr" gap={2}>
                <Text color="gray.600">A/N</Text>
                <Text>Gerald</Text>
              </Grid>
              <Divider borderColor="gray.200" />

              <Grid templateColumns="1fr 1fr" gap={2}>
                <Text color="gray.600">Destination Bank</Text>
                <Text>BRI VA</Text>
              </Grid>
              <Divider borderColor="gray.200" />

              <Grid templateColumns="1fr 1fr" gap={2}>
                <Text color="gray.600">Account Number</Text>
                <Text>083784672</Text>
              </Grid>
              <Divider borderColor="gray.200" />

              <Grid templateColumns="1fr 1fr" gap={2}>
                <Text color="gray.600">Amount</Text>
                <Text>130.000</Text>
              </Grid>
              <Divider borderColor="gray.200" />

              <Grid templateColumns="1fr 1fr" gap={2}>
                <Text color="gray.600">Service Fee</Text>
                <Text>1500</Text>
              </Grid>
              <Divider borderColor="gray.200" />

              <Grid templateColumns="1fr 1fr" gap={2}>
                <Text color="gray.600">Status Inquiry</Text>
                <Badge colorScheme="green" width={'min'} p={'4px 8px'}>
                  Success
                </Badge>
              </Grid>
              <Divider borderColor="gray.200" />

              <Grid templateColumns="1fr 1fr" gap={2}>
                <Text color="gray.600">Status Payment</Text>
                <Badge colorScheme="green" width={'min'} p={'4px 8px'}>
                  Success
                </Badge>
              </Grid>
              <Divider borderColor="gray.200" />
            </VStack>
          </Box>

          {/* Information Detail Section */}
          <Box borderRadius="lg" p={6} boxShadow={'md'} bg="white">
            <Text fontSize="xl" fontWeight="bold" mb={4}>
              Information Detail
            </Text>

            <VStack spacing={4} align="stretch">
              <Grid templateColumns="1fr 1fr" gap={2}>
                <Text color="gray.600">Create At</Text>
                <Text>05-08-2022, 11:01</Text>
              </Grid>
              <Divider borderColor="gray.200" />

              <Grid templateColumns="1fr 1fr" gap={2}>
                <Text color="gray.600">Iinqury Reff</Text>
                <Text>1233432fsdew</Text>
              </Grid>
              <Divider borderColor="gray.200" />

              <Grid templateColumns="1fr 1fr" gap={2}>
                <Text color="gray.600">Merchant Reff</Text>
                <Text>24Oct20222101</Text>
              </Grid>
              <Divider borderColor="gray.200" />

              <Grid templateColumns="1fr 1fr" gap={2}>
                <Text color="gray.600">Partner Reff</Text>
                <Text>24Oct20222101</Text>
              </Grid>
              <Divider borderColor="gray.200" />

              <Grid templateColumns="1fr 1fr" gap={2}>
                <Text color="gray.600">Type</Text>
                <Text>Transfer Bank</Text>
              </Grid>
              <Divider borderColor="gray.200" />

              <Grid templateColumns="1fr 1fr" gap={2}>
                <Text color="gray.600">Description</Text>
                <Text>OK</Text>
              </Grid>
              <Divider borderColor="gray.200" />
            </VStack>
          </Box>
        </Grid>

        <Box display="flex" justifyContent="center" mt={8}>
          <Button
            bg="#E70000"
            color="white"
            px={8}
            py={4}
            borderRadius="full"
            _hover={{ bg: "#cc0000" }}
            onClick={onClose}
          >
            Close
          </Button>
        </Box>
      </Box>
    </Flex>
  )
}
