import {
  VStack,
  Text,
  Icon,
  Button,
  Stack,
  HStack,
  Circle
} from '@chakra-ui/react'
import { CheckIcon } from '@chakra-ui/icons'

interface WithdrawStatusProps {
  data: any
}

const WithdrawStatus = ({ data }: WithdrawStatusProps) => {
  return (
    <VStack spacing={6}>
      <Circle size="80px" bg="green.100">
        <Icon as={CheckIcon} w={8} h={8} color="green.500" />
      </Circle>

      <Text fontSize="xl" fontWeight="bold">
        Transfer Success
      </Text>

      <Stack spacing={3} width="full">
        <HStack justify="space-between">
          <Text color="gray.600">Bank Name</Text>
          <Text fontWeight="medium">{data.bank}</Text>
        </HStack>

        <HStack justify="space-between">
          <Text color="gray.600">Account Number</Text>
          <Text fontWeight="medium">{data.accountNumber}</Text>
        </HStack>

        <HStack justify="space-between">
          <Text color="gray.600">Amount</Text>
          <Text fontWeight="medium">
            Rp {Number(data.amount).toLocaleString()}
          </Text>
        </HStack>

        <HStack justify="space-between">
          <Text color="gray.600">Fee</Text>
          <Text fontWeight="medium">Rp 2.500</Text>
        </HStack>
      </Stack>

      <Button
        colorScheme="red"
        onClick={() => window.location.href = '/main/withdrawal'}
      >
        Back to Dashboard
      </Button>
    </VStack>
  )
}

export default WithdrawStatus