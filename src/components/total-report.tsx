import { Flex, Text, Icon, Tooltip } from '@chakra-ui/react';
import { InfoIcon } from '@chakra-ui/icons';
import { FaMoneyBillWave, FaExchangeAlt, FaCheckCircle } from 'react-icons/fa';
import moment from 'moment';
import { useDateRange } from '@/hooks/useDateRange';

interface ReportCardProps {
  title: string;
  amount: number;
  icon: 'paid' | 'settled' | 'success';
}

const ReportCard = ({ title, amount, icon }: ReportCardProps) => {
  const getIcon = () => {
    switch (icon) {
      case 'paid':
        return { as: FaMoneyBillWave, color: 'gray.600' };
      case 'settled':
        return { as: FaExchangeAlt, color: 'teal.500' };
      case 'success':
        return { as: FaCheckCircle, color: 'red.500' };
      default:
        return { as: FaMoneyBillWave, color: 'gray.600' };
    }
  };

  return (
    <Flex
      bg="white"
      p={'10px'}
      gap={'10px'}
      borderRadius="xl"
      boxShadow="sm"
      minW="300px"
      flex={1}
      direction="column"
    >
      <Flex align="center" gap={'8px'}>
        <Icon
          as={getIcon().as}
          mr={2}
          fontSize="24px"
          color={getIcon().color}
        />
        <Text fontSize={'15px'} fontWeight="400" color="#555770">
          {title}
        </Text>
        <Tooltip label="Information about this metric">
          <InfoIcon ml={2} color="gray.400" />
        </Tooltip>
      </Flex>
      <Flex align="baseline">
        <Text fontSize={'16px'} color="#B1BBBD" mr={2}>
          IDR
        </Text>
        <Text fontSize="22px" fontWeight="600" color="#555770">
          {new Intl.NumberFormat('id-ID').format(amount)}
        </Text>
      </Flex>
    </Flex>
  );
};

// Main component that contains the title and cards
const TotalReportVolume = () => {
  const { range_date } = useDateRange();
  return (
    <Flex 
      px={'20px'}
      py={'8px'}
      flex={1}
      borderRadius={10}
      bgColor={'#fff'}
      bgRepeat={'no-repeat'}
      shadow={'lg'}
      position={'relative'}
      direction={'column'}
      gap={'12px'}
      >
      <Flex align="center" gap={'10px'}>
        <Text fontSize={'16px'} fontWeight="700" color="#555770">
          Total Report Volume
        </Text>
        <Text fontSize={'11px'} fontWeight={'300'} color="gray.500">
        {moment(range_date[0]).format('DD MMM YYYY') ?? "-"} till {moment(range_date[1]).format('DD MMM YYYY') ?? "-"}
        </Text>
      </Flex>

      <Flex 
        gap={"10px"} 
        flexWrap="wrap" 
        bg={'#F6F6F6'} 
        p={'10px'} 
        borderRadius={'10px'}
      >
        <ReportCard
          title="Paid Transaction"
          amount={500000}
          icon="paid"
        />
        <ReportCard
          title="Settled Transaction"
          amount={2500000}
          icon="settled"
        />
        <ReportCard
          title="Success Transfer"
          amount={1000000}
          icon="success"
        />
      </Flex>
    </Flex>
  );
};

export default TotalReportVolume;