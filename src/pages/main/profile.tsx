import { AButton } from '@/components/button/AButton';
import { XForm } from '@/components/form/XForm';
import { TemplateAuth } from '@/template-auth';
import { Flex, Link, Tab, TabList, TabPanel, TabPanels, Table, TableContainer, Tabs, Tbody, Td, Text, Th, Thead, Tr, Image, useToast } from '@chakra-ui/react';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { generateGetServerSideProps, WithMerchantPageProps } from '../../../cookies.util';
import { BusinessType, Merchant, MerchantStatus, MerchantType } from 'data-design/src/entity/Merchant.entity';
import { LegalEntityPICDataType } from 'data-design/src/entity/LegalEntityPIC.entity';
import { PersonalEntityDocuments } from '@/components/documents/PersonalEntityDocuments';
import { LegalEntityDocuments } from '@/components/documents/LegalEntityDocuments';
import { MerchantUserRole } from 'data-design/src/entity/MerchantUser.entity';
import { defaultErrorToastProps } from '@/util';
export const getServerSideProps = generateGetServerSideProps('Profile');

export namespace ProfileDTO {
  export interface UpdateProfileRequestData {
    name: string
    email: string
    logo: string
  }
}

export default function (props: WithMerchantPageProps) {
  const [profile_data, setProfileData] = useState<Merchant>();
  const [loading, setLoading] = useState<boolean>(false);
  const toast = useToast();

  async function getProfile() {
    setLoading(true);
    try {
      setProfileData((await axios.get('/profile_detail')).data);
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
    }
  }

  async function upgradeAccount() {
    if (props.merchant.type === MerchantType.PRODUCTION) {
      window.location.href = '/onboarding';
      return;
    }

    setLoading(true);
    try {
      await axios.post('/switch-mode');
      window.location.href = '/onboarding';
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
    getProfile();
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
          Profile
        </Text>
        <Tabs orientation="vertical" size={"md"} variant='unstyled'>
          <TabList>
            <Tab _selected={{ color: '#E70000', bg: '#FFFFFF', boxShadow: 'inset 4px 0px 0px #E70000' }} _focus={{ boxShadow: 'inset 4px 0px 0px #E70000 !important' }} color={'#14142B'} bg={'#FFF'} style={{ justifyContent: 'left', margin: '1px' }} width={'13em'} fontSize={'1.2em'} fontWeight={700} lineHeight={'2.5em'}>Business Information</Tab>
            {profile_data?.status !== MerchantStatus.PENDING && <>
              {profile_data?.business_type === BusinessType.LEGAL_ENTITY && <>
                <Tab _selected={{ color: '#E70000', bg: '#FFFFFF', boxShadow: 'inset 4px 0px 0px #0F4F7F' }} _focus={{ boxShadow: 'inset 4px 0px 0px #E70000 !important' }} color={'#14142B'} bg={'#FFF'} style={{ justifyContent: 'left', margin: '1px' }} width={'13em'} fontSize={'1.2em'} fontWeight={700} lineHeight={'2.5em'}>PIC Data</Tab>
              </>}
              <Tab _selected={{ color: '#E70000', bg: '#FFFFFF', boxShadow: 'inset 4px 0px 0px #0F4F7F' }} _focus={{ boxShadow: 'inset 4px 0px 0px #E70000 !important' }} color={'#14142B'} bg={'#FFF'} style={{ justifyContent: 'left', margin: '1px' }} width={'13em'} fontSize={'1.2em'} fontWeight={700} lineHeight={'2.5em'}>Documents</Tab>
              <Tab _selected={{ color: '#E70000', bg: '#FFFFFF', boxShadow: 'inset 4px 0px 0px #0F4F7F' }} _focus={{ boxShadow: 'inset 4px 0px 0px #E70000 !important' }} color={'#14142B'} bg={'#FFF'} style={{ justifyContent: 'left', margin: '1px' }} width={'13em'} fontSize={'1.2em'} fontWeight={700} lineHeight={'2.5em'}>Bank Account</Tab>
            </>}
          </TabList>
          <TabPanels>
            <TabPanel bg={'#fff'} ml={'2px'}>
              {profile_data?.status === MerchantStatus.PENDING ? <>
                <Text
                  fontSize={'1.2em'}
                  fontWeight={700}>
                  Account Information
                </Text>
                <TableContainer>
                  <Table variant='striped' colorScheme='tableStrip'>
                    <Thead>
                      <Tr>
                        <Th textAlign={'left'} w={'1.5'}></Th>
                        <Th textAlign={'left'} w={'0.5'}></Th>
                        <Th textAlign={'left'}></Th>
                      </Tr>
                    </Thead>
                    <Tbody>
                      <Tr>
                        <Td>PIC Name</Td>
                        <Td>:</Td>
                        <Td>{profile_data?.list_user.filter((value) => {
                          return value.role === MerchantUserRole.ADMIN
                        })[0].name}</Td>
                      </Tr>
                      <Tr>
                        <Td>Business Name</Td>
                        <Td>:</Td>
                        <Td>{profile_data?.name}</Td>
                      </Tr>
                      <Tr>
                        <Td>Email</Td>
                        <Td>:</Td>
                        <Td>{profile_data?.email}</Td>
                      </Tr>
                      <Tr>
                        <Td>Status</Td>
                        <Td>:</Td>
                        <Td>
                          <>
                            {profile_data?.status}
                            <AButton
                              ml={'5'}
                              pt={'6px !important'}
                              pb={'6px !important'}
                              h={'30px !important'}
                              color={'white'}
                              isLoading={loading}
                              bg={'#E70000'}
                              _hover={{
                                bg: '#AA0000',
                              }}
                              onClick={upgradeAccount}>
                              Upgrade Account
                            </AButton>
                          </>
                        </Td>
                      </Tr>
                    </Tbody>
                  </Table>
                </TableContainer>
              </> :
                <>
                  <Text
                    fontSize={'1.2em'}
                    fontWeight={700}>
                    Business Logo
                  </Text>
                  <br />
                  <Image
                    w={'128px'}
                    h={'128px'}
                    bg={'#EEE'}
                    src={profile_data?.logo}
                    fallbackSrc="/default_merchant_logo.png"
                    borderRadius={999} />
                  <br />
                  <Text
                    fontSize={'1.2em'}
                    fontWeight={700}>
                    Account Information
                  </Text>
                  <TableContainer>
                    <Table variant='striped' colorScheme='tableStrip'>
                      <Thead>
                        <Tr>
                          <Th textAlign={'left'} w={'1.5'}></Th>
                          <Th textAlign={'left'} w={'0.5'}></Th>
                          <Th textAlign={'left'}></Th>
                        </Tr>
                      </Thead>
                      <Tbody>
                        <Tr>
                          <Td>PIC Name</Td>
                          <Td>:</Td>
                          <Td>{profile_data?.list_user.filter((value) => {
                            return value.role === MerchantUserRole.ADMIN
                          })[0].name}</Td>
                        </Tr>
                        <Tr>
                          <Td>PIC Email</Td>
                          <Td>:</Td>
                          <Td>{profile_data?.email}</Td>
                        </Tr>
                      </Tbody>
                    </Table>
                  </TableContainer>
                  <br />
                  <Text
                    fontSize={'1.2em'}
                    fontWeight={700}>
                    Business Detail
                  </Text>
                  <TableContainer>
                    <Table variant='striped' colorScheme='tableStrip'>
                      <Thead>
                        <Tr>
                          <Th textAlign={'left'} w={'1.5'}></Th>
                          <Th textAlign={'left'} w={'0.5'}></Th>
                          <Th textAlign={'left'}></Th>
                        </Tr>
                      </Thead>
                      <Tbody>
                        <Tr>
                          <Td>Entity Type</Td>
                          <Td>:</Td>
                          <Td>{profile_data?.business_type}</Td>
                        </Tr>
                        <Tr>
                          <Td>Business Name</Td>
                          <Td>:</Td>
                          <Td>{profile_data?.business_type === BusinessType.PERSONAL ? profile_data?.merchant_personal_detail[0].business_name : profile_data?.merchant_legal_entity_detail[0].business_name}</Td>
                        </Tr>
                        {profile_data?.business_type === BusinessType.LEGAL_ENTITY && <>
                          <Tr >
                            <Td>Company Name</Td>
                            <Td>:</Td>
                            <Td>{profile_data?.merchant_legal_entity_detail[0].company_name}</Td>
                          </Tr>
                        </>}
                        <Tr>
                          <Td>Industry</Td>
                          <Td>:</Td>
                          <Td>{profile_data?.business_type === BusinessType.PERSONAL ? profile_data?.merchant_personal_detail[0].business_line.label : profile_data?.merchant_legal_entity_detail[0].business_line.label}</Td>
                        </Tr>
                        <Tr>
                          <Td>Employee</Td>
                          <Td>:</Td>
                          <Td>{profile_data?.business_type === BusinessType.PERSONAL ? profile_data?.merchant_personal_detail[0].number_of_employees.label : profile_data?.merchant_legal_entity_detail[0].number_of_employees.label}</Td>
                        </Tr>
                        <Tr>
                          <Td>Average Transaction per Month</Td>
                          <Td>:</Td>
                          <Td>{profile_data?.business_type === BusinessType.PERSONAL ? profile_data?.merchant_personal_detail[0].transaction_size_monthly.label : profile_data?.merchant_legal_entity_detail[0].transaction_size_monthly.label}</Td>
                        </Tr>
                      </Tbody>
                    </Table>
                  </TableContainer>
                </>}
            </TabPanel>
            {profile_data?.business_type === BusinessType.LEGAL_ENTITY && <>
              <TabPanel bg={'#fff'} ml={'2px'}>
                <Text
                  fontSize={'1.2em'}
                  fontWeight={700}>
                  PIC Business
                </Text>
                <TableContainer>
                  <Table variant='striped' colorScheme='tableStrip'>
                    <Thead>
                      <Tr>
                        <Th textAlign={'left'} w={'1.5'}></Th>
                        <Th textAlign={'left'} w={'0.5'}></Th>
                        <Th textAlign={'left'}></Th>
                      </Tr>
                    </Thead>
                    <Tbody>
                      <Tr>
                        <Td>Name</Td>
                        <Td>:</Td>
                        <Td>{profile_data?.list_legal_entity_pic.find(x => x.type === LegalEntityPICDataType.BUSINESS)?.name}</Td>
                      </Tr>
                      <Tr>
                        <Td>Mobile Number</Td>
                        <Td>:</Td>
                        <Td>{profile_data?.list_legal_entity_pic.find(x => x.type === LegalEntityPICDataType.BUSINESS)?.phone_number}</Td>
                      </Tr>
                      <Tr>
                        <Td>Email</Td>
                        <Td>:</Td>
                        <Td>{profile_data?.list_legal_entity_pic.find(x => x.type === LegalEntityPICDataType.BUSINESS)?.email}</Td>
                      </Tr>
                    </Tbody>
                  </Table>
                </TableContainer>
                <br />
                <Text
                  fontSize={'1.2em'}
                  fontWeight={700}>
                  PIC Technical
                </Text>
                <TableContainer>
                  <Table variant='striped' colorScheme='tableStrip'>
                    <Thead>
                      <Tr>
                        <Th textAlign={'left'} w={'1.5'}></Th>
                        <Th textAlign={'left'} w={'0.5'}></Th>
                        <Th textAlign={'left'}></Th>
                      </Tr>
                    </Thead>
                    <Tbody>
                      <Tr>
                        <Td>Name</Td>
                        <Td>:</Td>
                        <Td>{profile_data?.list_legal_entity_pic.find(x => x.type === LegalEntityPICDataType.TECHNICAL)?.name}</Td>
                      </Tr>
                      <Tr>
                        <Td>Mobile Number</Td>
                        <Td>:</Td>
                        <Td>{profile_data?.list_legal_entity_pic.find(x => x.type === LegalEntityPICDataType.TECHNICAL)?.phone_number}</Td>
                      </Tr>
                      <Tr>
                        <Td>Email</Td>
                        <Td>:</Td>
                        <Td>{profile_data?.list_legal_entity_pic.find(x => x.type === LegalEntityPICDataType.TECHNICAL)?.email}</Td>
                      </Tr>
                    </Tbody>
                  </Table>
                </TableContainer>
                <br />
                <Text
                  fontSize={'1.2em'}
                  fontWeight={700}>
                  PIC Finance
                </Text>
                <TableContainer>
                  <Table variant='striped' colorScheme='tableStrip'>
                    <Thead>
                      <Tr>
                        <Th textAlign={'left'} w={'1.5'}></Th>
                        <Th textAlign={'left'} w={'0.5'}></Th>
                        <Th textAlign={'left'}></Th>
                      </Tr>
                    </Thead>
                    <Tbody>
                      <Tr>
                        <Td>Name</Td>
                        <Td>:</Td>
                        <Td>{profile_data?.list_legal_entity_pic.find(x => x.type === LegalEntityPICDataType.FINANCE)?.name}</Td>
                      </Tr>
                      <Tr>
                        <Td>Mobile Number</Td>
                        <Td>:</Td>
                        <Td>{profile_data?.list_legal_entity_pic.find(x => x.type === LegalEntityPICDataType.FINANCE)?.phone_number}</Td>
                      </Tr>
                      <Tr>
                        <Td>Email</Td>
                        <Td>:</Td>
                        <Td>{profile_data?.list_legal_entity_pic.find(x => x.type === LegalEntityPICDataType.FINANCE)?.email}</Td>
                      </Tr>
                    </Tbody>
                  </Table>
                </TableContainer>
              </TabPanel>
            </>}
            <TabPanel bg={'#fff'} ml={'2px'}>
              <Text
                fontSize={'1.2em'}
                fontWeight={700}>
                Documents
              </Text>
              <br />
              {profile_data?.business_type === BusinessType.LEGAL_ENTITY ? <>
                <LegalEntityDocuments merchant={profile_data} />
              </> : <>
                <PersonalEntityDocuments merchant={profile_data} />
              </>}
            </TabPanel>
            <TabPanel bg={'#fff'} ml={'2px'}>
              <Text
                fontSize={'1.2em'}
                fontWeight={700}>
                Bank Account
              </Text>
              <TableContainer>
                <Table variant='striped' colorScheme='tableStrip'>
                  <Thead>
                    <Tr>
                      <Th textAlign={'left'} w={'1.5'}></Th>
                      <Th textAlign={'left'} w={'0.5'}></Th>
                      <Th textAlign={'left'}></Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    <Tr>
                      <Td>Bank</Td>
                      <Td>:</Td>
                      <Td>{profile_data?.list_bank_account[0]?.bank_name}</Td>
                    </Tr>
                    <Tr>
                      <Td>Account Number</Td>
                      <Td>:</Td>
                      <Td>{profile_data?.list_bank_account[0]?.bank_account_number}</Td>
                    </Tr>
                    <Tr>
                      <Td>Bank Account Name</Td>
                      <Td>:</Td>
                      <Td>{profile_data?.list_bank_account[0]?.bank_account_name ?? '-'}</Td>
                    </Tr>
                  </Tbody>
                </Table>
              </TableContainer>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Flex>
    </TemplateAuth>
  );
}
