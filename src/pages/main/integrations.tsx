import { AButton } from '@/components/button/AButton';
import { XForm } from '@/components/form/XForm';
import { Merchant, MerchantType } from 'data-design/src/entity/Merchant.entity';
import { PaymentResourceAccess } from 'data-design/src/entity/PaymentResourceAccess.entity';
import { TransactionSourceType } from 'data-design/src/entity/Transaction.entity';
import { TemplateAuth } from '@/template-auth';
import { Flex, Link, Text, useToast } from '@chakra-ui/react';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { generateGetServerSideProps, WithMerchantPageProps } from '../../../cookies.util';
import { defaultErrorToastProps, defaultSuccessToastProps } from '@/util';
import { AvailablePaymentMethod } from 'data-design/src/entity/AvailablePaymentMethod.entity';
export const getServerSideProps = generateGetServerSideProps('Integrations');

export namespace IntegrationDTO {
  export interface CallbackURLRequestData {
    id: number
    callback_url: string
  }
}

export default function(props: WithMerchantPageProps) {
  const is_sandbox = props.merchant.type === MerchantType.SANDBOX;
  const [loading, setLoading] = useState<boolean>(false);
  const [profile_data, setProfileData] = useState<Merchant>();
  const [payment, setPayment] = useState<PaymentResourceAccess[]>();
  const [id, setId] = useState<Number>();
  const [loading_callback, setLoadingCallback] = useState<boolean>(false);

  const [change_callback, setChangeCallback] = useState<string[]>([]);
  const toast = useToast();

  async function getProfile() {
    setLoading(true);
    try {
      setProfileData((await axios.get('/profile_key')).data.merchant);
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
    }
  }

  function openPostman () {
    window.open(process.env.POSTMAN_DOCUMENTATION, '_blank')
}

  // async function init() {
  //   setLoading(true);
  //   try {
  //     const data = (await axios.get('/payment-resources-list')).data;
  //     getProfile();
  //     let temp = [...change_callback]
  //     data?.forEach((item: PaymentResourceAccess)=>{
  //       temp[item.available_payment_method.id] = item.callback_url
  //       setChangeCallback(temp)
  //       console.log('temp', temp)
  //     })

  //     setPayment(data);
  //     // console.log('change', change_callback)
  //   } catch (err: any) {
  //     toast({
  //       description: err.response.data.toString(),
  //       ...defaultErrorToastProps
  //     });
  //   } finally {
  //     setLoading(false);
  //   }
  // }

  // async function submitCallback(index: number, pra: PaymentResourceAccess) {
  //   setLoadingCallback(true);
  //   try {
  //     await axios.post('/callback-url', {
  //       pra: pra,
  //       callback_url: change_callback[index]
  //     });
  //     toast({
  //       description: 'Data berhasil disimpan',
  //       ...defaultSuccessToastProps
  //     });
  //   } catch (err: any) {
  //     toast({
  //       description: err.response.data.toString(),
  //       ...defaultErrorToastProps
  //     });
  //   } finally {
  //     setLoadingCallback(false);
  //   }
  // }

  useEffect(() => {
    // init();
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
          Integrations
        </Text>
        { true && <Flex
          direction={'column'} 
          bg={'#FFF'}
          p={'24px 24px'}
          gap={'8px'}
          borderRadius={12}>
          <Text 
            mb={'10px'}
            fontSize={'1.2em'}
            fontWeight={700}>
            API Key <b>{ props.merchant.type === MerchantType.SANDBOX ? 'Sandbox' : 'Production' }</b>
          </Text>
          <Flex>
            <Text 
              w={'7.5em'}
              fontSize={'1em'}
              fontWeight={700}>
              Client Key
            </Text>
            <Text 
              fontSize={'1em'}
              fontWeight={400}>
              { profile_data?.client_key }
            </Text>
          </Flex>
          <Flex>
            <Text 
              w={'7.5em'}
              fontSize={'1em'}
              fontWeight={700}>
              Client Secret
            </Text>
            <Text 
              fontSize={'1em'}
              fontWeight={400}>
              { profile_data?.secret_key }
            </Text>
          </Flex>
        </Flex> }
        <Flex
          direction={'column'} 
          bg={'#FFF'}
          p={'24px 24px'}
          gap={'8px'}
          borderRadius={12}>
          <Text 
            mb={'10px'}
            fontSize={'1.2em'}
            fontWeight={700}>
            API Documentation
          </Text>
          <Flex>
            <Text 
            cursor={'pointer'}
            onClick={openPostman}
            color={'#2198D6'}>
              Open Documentation Page
            </Text>
          </Flex>
        </Flex>
        { is_sandbox &&
          <Flex
            direction={'column'} 
            bg={'#FFF'}
            p={'24px 24px'}
            gap={'8px'}
            borderRadius={12}>
            <Text 
              mb={'10px'}
              fontSize={'1.2em'}
              fontWeight={700}>
              Payment Simulator
            </Text>
            <Flex>
            <Flex mt={'8px'}>
                <AButton 
                  variant={'outline'}
                  color={'black'}
                  onClick={() => window.location.href = '/main/simulate/payment'}>
                  Open Payment Simulator (Sandbox)
                </AButton>
              </Flex>
            </Flex>
          </Flex>
        }
        {/* {payment?.map((pra: PaymentResourceAccess) => (
          <Flex
          direction={'column'} 
          bg={'#FFF'}
          p={'24px 24px'}
          gap={'8px'}
          borderRadius={12}>
          <Text 
            mb={'10px'}
            fontSize={'1.2em'}
            fontWeight={700}>
            {pra.available_payment_method.name}
          </Text>
          <Flex gap={'16px'}>
            <XForm gap={'8px'} forms={[{
              label: 'Callback URL',
              key: 'name',
              placeholder: 'Callback URL',
              type: 'text',
              value: change_callback[pra.available_payment_method.id],
              onChange(callback_url: string) {
                let temp = [...change_callback];
                temp[pra.available_payment_method.id] = callback_url;
                setChangeCallback(temp);
              }
            }]} />
            <AButton 
              mt={'30px'}
              onClick={()=> {
                submitCallback(pra.available_payment_method.id, pra);
              }}
              isLoading={loading || loading_callback} 
              color = {'white'}
              _hover={{
                  bg: '#0F4F7F',
              }}>
              Simpan
            </AButton>
            </Flex>
            { is_sandbox && <Flex mt={'8px'}>
            <AButton 
              variant={'outline'}
              onClick={() => window.location.href = '/main/simulate/virtual-account'}>
              Open Simulator Virtual Account (Sandbox)
            </AButton>
          </Flex> }
        </Flex>
        ))} */}
        
      </Flex>
    </TemplateAuth>
  );
}
