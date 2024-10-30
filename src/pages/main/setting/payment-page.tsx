import { AButton } from '@/components/button/AButton';
import { XTable } from '@/components/table/XTable';
import { Bank } from 'data-design/src/entity/Bank.entity';
import { BankAccount } from 'data-design/src/entity/BankAccount.entity';
import { TemplateAuth } from '@/template-auth';
import { Box, Flex, Text, Image, Divider, Center, Input, useToast } from '@chakra-ui/react';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { generateGetServerSideProps, WithMerchantPageProps } from '../../../../cookies.util';
import { defaultErrorToastProps } from '@/util';
export const getServerSideProps = generateGetServerSideProps('Setting-Payment-Page');

export default function (props: WithMerchantPageProps) {
    const [loading, setLoading] = useState<boolean>(false);
    const [headerColor, setHeaderColor] = useState<string>("#FFEC6D");
    const [merchantNameTextColor, setMerchantNameTextColor] = useState<string>("#272727");
    const [amountTextColor, setAmountTextColor] = useState<string>("#1061F9");
    const [buttonColor, setButtonColor] = useState<string>("#FFE01B");
    const [buttonTextColor, setButtonTextColor] = useState<string>("#272727");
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

    function setToDefaultValue() {
        setHeaderColor("#FFEC6D");
        setMerchantNameTextColor("#272727");
        setAmountTextColor("#1061F9");
        setButtonColor("#FFE01B");
        setButtonTextColor("#272727");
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
                    Payment Page
                </Text>
                <Flex
                    direction={'row'}
                    bg={'#FFF'}
                    p={'24px 24px'}
                    gap={'8px'}
                    borderRadius={12}>
                    <Flex
                        direction={'column'}
                        flex={8}
                        gap={4}>
                        <Flex>
                            <Text
                                fontSize={'1.5em'}
                                fontWeight={600}>
                                Interfece Setting
                            </Text>
                        </Flex>
                        <Flex gap={4}>
                            <Image
                                w={'128px'}
                                h={'128px'}
                                bg={'#EEE'}
                                src={props.merchant?.logo}
                                borderRadius={999} />
                            <Flex direction={'column'}>
                                <Text
                                    fontWeight={600}>
                                    Business Logo
                                </Text>
                                <Text
                                    fontWeight={200}>
                                    Must be at least 300x300 px, smaller than 1 MB and jpg or png format.
                                </Text>
                            </Flex>
                        </Flex>
                        <Flex>
                            <Divider borderWidth={1}/>
                        </Flex>
                        <Flex>
                            <Text
                                fontSize={'1.5em'}
                                fontWeight={600}>
                                Color
                            </Text>
                        </Flex>
                        <Flex gap={6}>
                            <Flex direction={'column'} gap={3}>
                                <Flex direction={'column'} gap={1}>
                                    <Text fontWeight={300}>Header Color</Text>
                                    <Flex borderColor={'#A6A0A0'} borderStyle={'solid'} borderWidth={1} alignItems={'center'} borderRadius={3}>
                                        <Center padding={1.5} borderRightColor={'#A6A0A0'} borderRightWidth={1} borderRightStyle={'solid'}>
                                            <Center backgroundColor={headerColor} width={8} height={8}>
                                            </Center>
                                        </Center>
                                        <Input marginLeft={2} variant={'unstyled'} onChange={e => setHeaderColor(e.target.value)} value={headerColor}></Input>
                                    </Flex>
                                </Flex>
                                <Flex direction={'column'} gap={1}>
                                    <Text fontWeight={300}>Merchant Name Text Color</Text>
                                    <Flex borderColor={'#A6A0A0'} borderStyle={'solid'} borderWidth={1} alignItems={'center'} borderRadius={3}>
                                        <Center padding={1.5} borderRightColor={'#A6A0A0'} borderRightWidth={1} borderRightStyle={'solid'}>
                                            <Center backgroundColor={merchantNameTextColor} width={8} height={8}>
                                            </Center>
                                        </Center>
                                        <Input marginLeft={2} variant={'unstyled'} onChange={e => setMerchantNameTextColor(e.target.value)} value={merchantNameTextColor}></Input>
                                    </Flex>
                                </Flex>
                                <Flex direction={'column'} gap={1}>
                                    <Text fontWeight={300}>Amount Text Color</Text>
                                    <Flex borderColor={'#A6A0A0'} borderStyle={'solid'} borderWidth={1} alignItems={'center'} borderRadius={3}>
                                        <Center padding={1.5} borderRightColor={'#A6A0A0'} borderRightWidth={1} borderRightStyle={'solid'}>
                                            <Center backgroundColor={amountTextColor} width={8} height={8}>
                                            </Center>
                                        </Center>
                                        <Input marginLeft={2} variant={'unstyled'} onChange={e => setAmountTextColor(e.target.value)} value={amountTextColor}></Input>
                                    </Flex>
                                </Flex>
                            </Flex>
                            <Flex direction={'column'} gap={3}>
                                <Flex direction={'column'} gap={1}>
                                    <Text fontWeight={300}>Button Color</Text>
                                    <Flex borderColor={'#A6A0A0'} borderStyle={'solid'} borderWidth={1} alignItems={'center'} borderRadius={3}>
                                        <Center padding={1.5} borderRightColor={'#A6A0A0'} borderRightWidth={1} borderRightStyle={'solid'}>
                                            <Center backgroundColor={buttonColor} width={8} height={8}>
                                            </Center>
                                        </Center>
                                        <Input marginLeft={2} variant={'unstyled'} onChange={e => setButtonColor(e.target.value)} value={buttonColor}></Input>
                                    </Flex>
                                </Flex>
                                <Flex direction={'column'} gap={1}>
                                    <Text fontWeight={300}>Button Text Color</Text>
                                    <Flex borderColor={'#A6A0A0'} borderStyle={'solid'} borderWidth={1} alignItems={'center'} borderRadius={3}>
                                        <Center padding={1.5} borderRightColor={'#A6A0A0'} borderRightWidth={1} borderRightStyle={'solid'}>
                                            <Center backgroundColor={buttonTextColor} width={8} height={8}>
                                            </Center>
                                        </Center>
                                        <Input marginLeft={2} variant={'unstyled'} onChange={e => setButtonTextColor(e.target.value)} value={buttonTextColor}></Input>
                                    </Flex>
                                </Flex>
                            </Flex>
                        </Flex>
                        <Flex direction={'column'} marginTop={10}>
                            <Flex gap={10}>
                                <AButton width={40} variant={'outline'} onClick={setToDefaultValue}>Set to default</AButton>
                                <AButton 
                                width={40}
                                color = {'white'}
                                _hover={{
                                    bg: '#0F4F7F',
                                }}>Save</AButton>
                            </Flex>
                        </Flex>
                    </Flex>
                    <Flex
                        flex={4}>
                        <Text>
                            Example
                        </Text>
                    </Flex>
                </Flex>
            </Flex>
        </TemplateAuth>
    );
}
