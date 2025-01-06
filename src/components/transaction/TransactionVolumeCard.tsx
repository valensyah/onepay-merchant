import { Box, Flex, Image, Text, Skeleton, SkeletonText } from '@chakra-ui/react';
import { DashboardStatsData } from '../main/interface';
import { is } from 'date-fns/locale';
import { currencyFormatter } from '../input-number';


interface TransactionVolumeCardProps {
  data: DashboardStatsData | null;
  loading_balance: boolean;
}

const TransactionVolumeCard = (props: TransactionVolumeCardProps) => {
  return (
    <Flex width="100%" direction={'column'} bg={'white'} borderRadius={12}>
      <Flex direction={'row'} px={'31px'} py={'20px'} justifyItems={'center'} justifyContent={'space-between'}>
        <Flex flex={1} direction={'column'} gap={'10px'}>
          <Flex gap={'16px'} alignItems={'center'}>
            <Image src="/icons/icon-paid-transaction.svg" w={'24px'} h={'24px'} />
            <Text fontWeight={'700'} fontSize={'16px'} color={'#7E8587'}>Total Volume Paid Transaction</Text>
          </Flex>
          <SkeletonText
            fontSize={'26px'}
            fontWeight={700}
            color="#2D3748"
            isLoaded={!props.loading_balance}
          >
            {currencyFormatter.format(props.data?.transaction.total_paid_amount ?? 0)}
          </SkeletonText>
        </Flex>

        <Flex flex={1} direction={'column'} gap={'10px'}>
          <Flex gap={'16px'} alignItems={'center'}>
            <Image src="/icons/icon-settle-transaction.svg" w={'24px'} h={'24px'} />
            <Text fontWeight={'700'} fontSize={'16px'} color={'#7E8587'}>Total Volume Settled Transaction</Text>
          </Flex>
          <SkeletonText
            fontSize={'26px'}
            fontWeight={700}
            color="#2D3748"
            isLoaded={!props.loading_balance}
          >
            {currencyFormatter.format(props.data?.transaction.total_settled_amount ?? 0)}
          </SkeletonText>
        </Flex>
      </Flex>
      <Flex width="100%"
        direction={'row'}
        justifyItems={'center'}
        justifyContent={'space-between'}
        bg={'#2394E5'}
        px={'31px'}
        py={'6px'}
        borderBottomRadius={'8px'}
        color={'white'}
      >
        <Flex flex={1} gap={'8px'} alignItems={'center'} >
          <Text fontSize={'13px'} fontWeight={'400'}>Paid Transaction </Text>
          <Text fontSize={'17px'} fontWeight={'600'}>{props.data?.transaction.count_paid_transaction}</Text>
        </Flex>
        <Flex flex={1} gap={'8px'} alignItems={'center'} >
          <Text fontSize={'13px'} fontWeight={'400'}>Settled Transaction </Text>
          <Text fontSize={'17px'} fontWeight={'600'}>{props.data?.transaction.count_settled_transaction}</Text>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default TransactionVolumeCard;
