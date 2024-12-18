import { TemplateAuth } from '@/template-auth';
import { Box, Flex, Text, Image, Divider, useToast, UnorderedList, ListItem } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { generateGetServerSideProps, WithMerchantPageProps } from '../../../../cookies.util';
import { XForm } from '@/components/form/XForm';
import { AButton } from '@/components/button/AButton';
import axios from 'axios';
import { defaultErrorToastProps, defaultSuccessToastProps } from '@/util';
export const getServerSideProps = generateGetServerSideProps('Setting-Payment-Page');

export namespace ChangePasswordDTO {
  export interface Request {
    current_password: string
    new_password: string
    re_new_password: string
  }
}

export default function (props: WithMerchantPageProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<ChangePasswordDTO.Request>({
    current_password: '',
    new_password: '',
    re_new_password: '',
  });
  const is_contain_character = data.new_password.length > 7;
  const is_contain_lowercase = data.new_password.match(/[a-z]/);
  const is_contain_uppercase = data.new_password.match(/[A-Z]/);
  const is_contain_number = data.new_password.match(/[0-9]/);
  const is_contain_specialchar = data.new_password.match(/[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/);
  const toast = useToast();

  async function submit() {
    if (!(is_contain_character && is_contain_lowercase && is_contain_uppercase && is_contain_number && is_contain_specialchar)) {
      toast({
        render: () => (
          <Flex>
            <Box color='white' p={3} bg='red.500' borderRadius='md'>
              <Flex fontWeight='bold'>
                Please check your new password validation
              </Flex>
              <UnorderedList p={1}>
                <ListItem hidden={is_contain_character ? true : false}>Minimal contain 8 characters </ListItem>
                <ListItem hidden={is_contain_uppercase ? true : false}>Minimal contain 1 uppercase </ListItem>
                <ListItem hidden={is_contain_lowercase ? true : false}>Minimal contain 1 lowercase </ListItem>
                <ListItem hidden={is_contain_number ? true : false}>Minimal contain 1 number </ListItem>
                <ListItem hidden={is_contain_specialchar ? true : false}>Minimal contain 1 symbol/character </ListItem>
              </UnorderedList>
            </Box>
          </Flex>
        ),
        ...defaultErrorToastProps
      });
      return;
    }

    setLoading(true);
    try {
      await axios.post('/profile/change-password', data);
      toast({
        description: 'Password successfully changed',
        ...defaultSuccessToastProps
      });
      setData({
        current_password: '',
        new_password: '',
        re_new_password: '',
      });
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <TemplateAuth
      merchant={props.merchant} merchantUser={props.merchantUser}>
      <Flex
        direction={'column'}
        gap={'12px'}>
        <Text
          fontSize={'1.9em'}
          fontWeight={900}>
          Change Password
        </Text>
        <Flex
          direction={'row'}
          bg={'#FFF'}
          p={'24px 24px'}
          gap={'8px'}
          borderRadius={12}>
          <Flex w={'50%'} direction={'column'} gap={10}>
            <XForm forms={[{
              label: 'Current Password',
              key: 'currentpassword',
              placeholder: 'Current Password',
              required: true,
              type: 'password',
              value: data.current_password,
              onChange(current_password: string) {
                setData({
                  ...data,
                  current_password
                });
              },
            }, {
              label: 'New Password',
              key: 'newpassword',
              placeholder: 'New Password',
              required: true,
              type: 'password',
              value: data.new_password,
              onChange(new_password: string) {
                setData({
                  ...data,
                  new_password
                });
              },
            }, {
              label: 'Confirm Password',
              key: 'confirmpassword',
              placeholder: 'Confirm Password',
              required: true,
              type: 'password',
              value: data.re_new_password,
              onChange(re_new_password: string) {
                setData({
                  ...data,
                  re_new_password
                });
              },
            }]} />
            <Flex justifyContent={'space-between'}>
              <AButton
                isLoading={loading}
                width={'100%'}
                onClick={submit}
                bg={'#2394E5'}
                _hover={{
                  bg: '#AA0000',
                }}
                color={'white'}>
                Save Change
              </AButton>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </TemplateAuth>
  );
}
