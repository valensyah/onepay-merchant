import { TemplateAuth } from '@/template-auth';
import { Box, Flex, Text, Image, Divider, RadioGroup, Stack, Radio, useToast } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { generateGetServerSideProps, WithMerchantPageProps } from '../../../../cookies.util';
import { XForm } from '@/components/form/XForm';
import { defaultErrorToastProps } from '@/util';
export const getServerSideProps = generateGetServerSideProps('Setting-Payment-Page');

export default function (props: WithMerchantPageProps) {
    const [loading, setLoading] = useState<boolean>(false);
    const toast = useToast();

    async function init() {
        setLoading(true);
        try {
            // 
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
                gap={'12px'}>
                <Text
                    fontSize={'1.9em'}
                    fontWeight={900}>
                    Auto Withdrawal
                </Text>
            </Flex>
            <Flex 
                borderRadius={'12px'}
                bg={'#FFF'}
                p={'18px'}
                direction={'column'}
                gap={'12px'}
                padding={7}>
                <Text>
                    Do you want to set up an Auto Withdrawal?
                </Text>
                <RadioGroup>
                    <Stack direction='row'>
                        <Radio value='1'>Yes</Radio>
                        <Radio value='0'>No</Radio>
                    </Stack>
                </RadioGroup>
                <Divider borderWidth={1} my={2} />
                <Text fontWeight={300}>
                    Auto withdrawal setting
                </Text>
                <XForm forms={[{
                    label: 'Auto Withdrawal Schedule',
                    key: 'autowithdrawalschedule',
                    placeholder: 'Auto Withdrawal Schedule',
                    required: true,
                    type: 'dropdown',
                    options: [{
                        label: 'Daily',
                        value: 1
                    }, {
                        label: 'Daily Daily',
                        value: 2
                    }],
                }, {
                    label: 'Start Date',
                    key: 'startdate',
                    placeholder: 'Start Date',
                    required: true,
                    type: 'date'
                }]} />
            </Flex>
        </TemplateAuth>
    );
}
