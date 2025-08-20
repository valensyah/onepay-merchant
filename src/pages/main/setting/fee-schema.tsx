import { TemplateAuth } from '@/template-auth';
import { IPagination, defaultErrorToastProps } from '@/util';
import { Box, Flex, Text, Image, Divider, useToast, Badge } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { generateGetServerSideProps, WithMerchantPageProps } from '../../../../cookies.util';
import { XTable } from '@/components/table/XTable';
import { PaymentResourceAccess } from 'data-design/src/entity/PaymentResourceAccess.entity';
import axios from 'axios';
import moment from 'moment';
import { currencyFormatter } from 'data-design/src/util';
import { FeeType } from 'data-design/src/entity/fee-type.enum';
import { formatRupiah } from '@/components/input-number';
export const getServerSideProps = generateGetServerSideProps('Fee-Schema');

export default function (props: WithMerchantPageProps) {
    const [loading, setLoading] = useState<boolean>(false);
    const [list_fee_schema, setFeeSchema] = useState<IPagination<PaymentResourceAccess>>({
        total: 0,
        data: []
    })
    const toast = useToast();

    async function init() {
        setLoading(true);
        try {
            const result = (await axios.get('/fee-schema')).data
            setFeeSchema(result);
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
        init();
    }, []);

    return (
        <TemplateAuth
            merchant={props.merchant} merchantUser={props.merchantUser}>
            <Flex
                direction={'column'}
                gap={'12px'}
                mb={3}>
                <Text
                    fontSize={'1.9em'}
                    fontWeight={900}>
                    Fee Schema
                </Text>
            </Flex>
            <Flex
                borderRadius={'12px'}
                bg={'#FFF'}
                p={'18px'}
                direction={'column'}
                gap={'12px'}
            >
                <XTable
                loading={loading}
                data={{
                    header: [
                    {
                        label: 'Approved At',
                        key: 'created_at',
                        renderValue(row: PaymentResourceAccess) {
                            return moment(row.created_at).format('YYYY-MM-DD HH:mm');
                        }
                    },
                    {
                        label: 'Name',
                        key: 'name',
                        renderValue(row: PaymentResourceAccess) {
                            return row.assign_payment_method.channel.name;
                        }
                    },
                    {
                        label: 'Payment Type',
                        key: 'group',
                        renderValue(row: PaymentResourceAccess) {
                            return row.assign_payment_method.channel.group;
                        }
                    },
                    {
                        label: 'Fee',
                        key: 'fee',
                        renderValue(row: PaymentResourceAccess) {
                            if (row.fee_type === FeeType.PERCENT) {
                                return parseFloat(String(row.fee)).toString() + '%'
                            }
                            return formatRupiah(row.fee);
                        }
                    },
                    {
                        label: 'Additional Fee',
                        key: 'aditional_fee',
                        renderValue(row: PaymentResourceAccess) {
                            if (row.aditional_fee_type === FeeType.PERCENT) {
                                return parseFloat(String(row.aditional_fee)).toString() + '%'
                            }
                            return formatRupiah(row.aditional_fee);
                        }
                    },
                    {
                        label: 'Status Channel',
                        key: 'status',
                        renderValue(row: PaymentResourceAccess) {
                            if(props.merchant.type === 'PRODUCTION'){
                                if(row.assign_payment_method.status === 'ACTIVE'){
                                    return <Badge textTransform={'capitalize'} colorScheme="green">Active</Badge>;
                                }else{
                                    return <Badge textTransform={'capitalize'} colorScheme="red">Inactive</Badge>;
                                }
                            }else{
                                return <Badge textTransform={'capitalize'} colorScheme="green">Active</Badge>;
                            }
                        }
                    },
                    ],
                    data: list_fee_schema.data,
                }}
                />
            </Flex>
        </TemplateAuth>
    );
}
