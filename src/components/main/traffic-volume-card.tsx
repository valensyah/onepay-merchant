import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Box, Text, Flex, useTheme } from '@chakra-ui/react';
import moment from 'moment';
import { currencyFormatter } from '../input-number';

interface TransactionData {
  date: number;
  cashIn: number;
  cashOut: number;
}

interface Props {
  startDate: Date;
  endDate: Date;
  data: TransactionData[];
}

// Custom Tooltip Component
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <Box
        bg="white"
        p={3}
        borderRadius="md"
        boxShadow="lg"
        border="1px solid"
        borderColor="gray.200"
      >
        <Text fontWeight="bold">
          {`IDR ${payload[0].value.toLocaleString()}`}
        </Text>
        <Text fontSize="sm" color="gray.500">
          {`${label}-08-2024`}
        </Text>
      </Box>
    );
  }
  return null;
};

const TrafficVolumeTransaction: React.FC<Props> = ({
  startDate,
  endDate,
  data,
}) => {

  // Format Y-axis labels
  const formatYAxis = (value: number) => `${currencyFormatter.format(value)}`;

  return (
    <Box
      bg="white"
      borderRadius="xl"
      boxShadow="sm"
      width="100%"
      height="500px"
      shadow={'lg'}
      p={'24px'}
      gap={'60px'}
    >
      <Flex direction="column">
        <Text fontSize={'16px'} fontWeight="700" color="#555770">
          Traffic Volume Transaction
        </Text>
        <Text fontSize={'11px'} fontWeight={'300'} color="gray.500">
          {moment(startDate).format('DD MMM YYYY') ?? "-"} till {moment(endDate).format('DD MMM YYYY') ?? "-"}
        </Text>
      </Flex>

      <ResponsiveContainer width="100%" height="80%">
        <LineChart
          data={data}
          margin={{
            top: 20,
            right: 24,
            left: 24,
            bottom: 5,
          }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#E2E8F0"
          />
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={false}
            padding={{ left: 30, right: 30 }}
          />
          <YAxis
            tickFormatter={formatYAxis}
            tickLine={false}
            axisLine={false}
            tickCount={5}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            align="center"
            verticalAlign="top"
            iconType="circle"
            wrapperStyle={{ paddingBottom: '20px' }}
          />
          <Line
            type="monotone"
            dataKey="cashIn"
            stroke="#E53E3E"
            strokeWidth={2}
            dot={false}
            name="Cash In"
          />
          <Line
            type="monotone"
            dataKey="cashOut"
            stroke="#3182CE"
            strokeWidth={2}
            dot={false}
            name="Cash Out"
          />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default TrafficVolumeTransaction;