import { Flex, Text, Tooltip, Image } from '@chakra-ui/react';
import moment from 'moment';
import { useDateRange } from '@/hooks/useDateRange';
import { DashboardStatsData } from './interface';

interface ReportCardProps {
  title: string;
  amount: number;
  icon: 'paid' | 'settled' | 'success';
}

interface TotalReportVolumeProps {
  stats: DashboardStatsData | null;
}

const ReportCard = ({ title, amount, icon }: ReportCardProps) => {
  const getIcon = () => {
    switch (icon) {
      case 'paid':
        return "/icons/icon-money-time.svg";
      case 'settled':
        return "/icons/icon-money-green.svg";
      case 'success':
        return "/icons/icon-export-red.svg";
      default:
        return "/icons/icon-money-time.svg";
    }
  };

  const getTooltip = () => {
    switch (icon) {
      case 'paid':
        return "The total value of transactions for which payment has been successfully made or completed but not yet settled or transferred to the merchant";
      case 'settled':
        return "The total value of transactions that have been fully processed and settled, meaning the funds have been transferred to the merchant and are available to use";
      case 'success':
        return "The total value or amount of transfers that have been successfully completed over a specific period";
      default:
        return "Information about this metric";
    }
  }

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
        <Image src={getIcon()} alt={title} w={'24px'} />
        <Text fontSize={'15px'} fontWeight="400" color="#555770">
          {title}
        </Text>
        <Tooltip label={getTooltip()} aria-label="A tooltip">
          <Image src='/icons/icon-info.svg' w={'16px'} h={'16px'}></Image>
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
const TotalReportVolume = (props: TotalReportVolumeProps) => {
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
          amount={props.stats?.transaction.total_paid_amount ?? 0}
          icon="paid"
        />
        <ReportCard
          title="Settled Transaction"
          amount={props.stats?.transaction.total_settled_amount ?? 0}
          icon="settled"
        />
        <ReportCard
          title="Success Transfer"
          amount={props.stats?.send_money.sum_amount_success ?? 0}
          icon="success"
        />
      </Flex>
    </Flex>
  );
};

export default TotalReportVolume;