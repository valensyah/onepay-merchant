import { Pagination } from '@/components/pagination/Pagination';
import { XTable } from '@/components/table/XTable';
import { ActivityLog } from 'data-design/src/entity/ActivityLog.entity';
import { TemplateAuth } from '@/template-auth';
import { AdminLogData, defaultErrorToastProps, IPagination } from '@/util';
import { Flex, Text, useToast } from '@chakra-ui/react';
import axios from 'axios';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { generateGetServerSideProps, WithMerchantPageProps } from '../../../cookies.util';
export const getServerSideProps = generateGetServerSideProps('Activity Log');

export default function(props: WithMerchantPageProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [list_activity_log, setListCustomer] = useState<IPagination<ActivityLog>>({
    total: 0,
    data: []
  });
  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(10);
  const total_page = Math.ceil(list_activity_log.total / limit);
  const toast = useToast();

  async function getListActivityLog() {
    setLoading(true);
    try {
      setListCustomer((await axios.get('/activity-log', {
        params: {
          limit,
          offset: page * limit
        }
      })).data);
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getListActivityLog();
  }, [page, limit]);

  return (
    <TemplateAuth
      merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex 
        direction={'column'}
        gap={'12px'}>
        <Text 
          fontSize={'1.9em'}
          fontWeight={900}>
          Activity Log
        </Text>
        <Flex 
          borderRadius={'12px'}
          bg={'#FFF'}
          p={'18px'}
          direction={'column'}
          gap={'12px'}>
          <XTable loading={loading} data={{
            header: [{
              label: 'Ref ID',
              key: 'id'
            }, {
              label: 'IP',
              key: 'ip'
            }, {
              label: 'User Agent',
              key: 'user_agent',
              renderValue(log: ActivityLog) {
                return <Text maxW={'200px'} whiteSpace={'break-spaces'}>{log.user_agent}</Text>;
              },
            }, {
              label: 'Deskripsi',
              key: 'deskripsi',
              renderValue(log: ActivityLog) {
                try {
                  const log_data: AdminLogData = JSON.parse(log.action_detail);
                  return <pre style={{ fontSize: 10 }}>{`${log_data.method} ${log_data.path}\n${[
                    `Params: ${JSON.stringify(log_data.params, null, 2)}`,
                    `Query: ${JSON.stringify(log_data.query, null, 2)}`,
                    `Body: ${JSON.stringify(log_data.body, null, 2)}`,
                  ].join('\n')}`}</pre>;
                } catch (err: any) {
                  return `Membuka halaman ${log.action_detail}`;
                }
              }
            }, {
              label: 'Date Created',
              key: 'created_at',
              renderValue(log: ActivityLog) {
                return moment(log.created_at).format('DD MMMM YYYY, HH:mm:ss')
              }
            }],
            data: list_activity_log.data
          }} />
          <Pagination
            page={page} 
            numberOfPages={total_page} 
            limit={limit}
            onLimitChange={setLimit}
            onPageChange={setPage} />
        </Flex>
      </Flex>
    </TemplateAuth>
  );
}
