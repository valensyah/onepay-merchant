import React from 'react';
import { Box, Flex, Text, Grid, GridItem, Divider } from '@chakra-ui/react';
import { DashboardStatsData } from './interface'; // sesuaikan path
import moment from 'moment';

interface Props {
  startDate: Date;
  endDate: Date;
  data: DashboardStatsData | null;
}

const TransactionCard = ({
  title,
  count,
  amount,
  isFirst = false
}: {
  title: string;
  count: number | null;
  amount?: number | null;
  isFirst?: boolean;
}) => (
  <Flex flex={1} gap={'6px'} direction={'column'} align={'center'} borderLeft={isFirst ? 'none' : '1px solid'} borderColor="gray.100">
    <Text color="#7E8587" fontSize="15px" fontWeight="400">
      {title}
    </Text>
    <Text fontSize="22px" fontWeight="600" color="#555770">
      {count?.toLocaleString() ?? '0'}
    </Text>
    {amount !== undefined && (
      <Text fontSize="sm" color="gray.500">
        IDR {amount?.toLocaleString() ?? '0'}
      </Text>
    )}
  </Flex>
);

const TotalReportTransaction: React.FC<Props> = ({ startDate, endDate, data }) => {
  return (
    <Box
      p={6}
      width="100%"
      bg="white"
      borderRadius="xl"
      boxShadow="sm"
      shadow={'lg'}
      gap={'10px'}
    >
      <Flex direction="row" alignItems={'center'} gap={'6px'} mb={'8px'}>
        <Text fontSize={'16px'} fontWeight="700" color="#555770">
          Total Report Transaction
        </Text>
        <Text fontSize={'11px'} fontWeight={'300'} color="gray.500">
          {moment(startDate).format('DD MMM YYYY') ?? "-"} till {moment(endDate).format('DD MMM YYYY') ?? "-"}
        </Text>
      </Flex>

      <Grid templateColumns="1fr 1fr" gap={6}>
        {/* Cash In Section */}
        <Box
          bg="green.50"
          px={'20px'}
          py={'10px'}
          borderRadius="xl"
          border="1px solid"
          borderColor="green.100"
          padding={4}
        >
          <Text fontSize="15px" color="#555770" mb={4} fontWeight={600}>
            Cash in
          </Text>
          <Flex >
            <TransactionCard
              title="Settled"
              count={data?.transaction.count_settled_transaction ?? 0}
              // amount={data?.transaction.total_settled_amount ?? 0}
              isFirst
            />
            <Divider color={'green.100'} orientation="vertical" mx={4} />
            <TransactionCard
              title="Paid"
              count={data?.transaction.count_paid_transaction ?? 0}
              // amount={data?.transaction.total_settled_amount ?? 0}
            />
            <TransactionCard
              title="Failed"
              count={data?.transaction.count_failed_transaction ?? 0}
  
              // amount={data?.transaction.total_failed_amount ?? 0}
            />
            <TransactionCard
              title="UnPaid"
              count={data?.transaction.count_unpaid_transaction ?? 0}
              // amount={data?.transaction.total_unpaid_amount ?? 0}
            />
          </Flex>
        </Box>

        {/* Cash Out Section */}
        <Box
          bg="red.50"
          px={'20px'}
          py={'10px'}
          borderRadius="xl"
          border="1px solid"
          borderColor="red.100"
        >
          <Text fontSize="15px" color="#555770" mb={4} fontWeight={600}>
            Cash out
          </Text>
          <Flex>
            <TransactionCard
              title="Success"
              count={data?.send_money.count_send_money_success ?? 0}
              isFirst
            />
            <Divider orientation="vertical" mx={4} />
            <TransactionCard
              title="Process"
              count={data?.send_money.count_send_money_on_process ?? 0}
            />
            <Divider orientation="vertical" mx={4} />
            <TransactionCard
              title="Failed"
              count={data?.send_money.count_send_money_failed ?? 0}
            />
          </Flex>
        </Box>
      </Grid>
    </Box>
  );
};

export default TotalReportTransaction;