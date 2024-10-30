import { Box, Flex, Text } from "@chakra-ui/react";
import { ItemSidebar, ItemSidebarProps } from "./ItemSidebar";
import { NEW_SIDEBAR_DATA, SidebarData } from "./sidebar.data";
import { Merchant } from "data-design/src/entity/Merchant.entity";
import { PaymentResourceAccess } from "data-design/src/entity/PaymentResourceAccess.entity";
import { MerchantUser } from "data-design/src/entity/MerchantUser.entity";
import { useEffect, useState } from "react";
import { MasterChannel } from "data-design/src/entity/MasterChannel.entity";

export interface MainSidebarGroup {
  title: string
  items: SidebarData[]
}

interface SidebarProps {
  merchant: Merchant
  merchantUser: MerchantUser
}
export interface Channel {
  id: string;
  name: string;
  channel_code: string;
}

export function Sidebar(props: SidebarProps) {
  const [sidebar_data, setSidebarData] = useState<MainSidebarGroup[]>(NEW_SIDEBAR_DATA);

  const list_payment_resource_access: string[] = props.merchant.list_payment_resources_access.map((pra: PaymentResourceAccess) => pra.assign_payment_method.channel.id.toString())

  async function getPaymentMethod() {
    try {
      const list: Channel[] = props.merchant.list_payment_resources_access.map((pra: PaymentResourceAccess) => ({
        id: pra.assign_payment_method.channel.id.toString(),
        name: pra.assign_payment_method.channel.name,
        channel_code: pra.assign_payment_method.channel.channel_code.toString(),
      }));

      setSidebarData(
        NEW_SIDEBAR_DATA.map((group: MainSidebarGroup) => {
          if (group.title === 'Main Menu') {
            return {
              ...group,
              items: group.items.map((item: SidebarData) => {
                if (item.label === 'Transaction') {
                  return {
                    ...item,
                    children: [
                      {
                        label: 'All',
                        href: `/main/transaction`,
                        transactionMode: ['PRODUCTION', 'SANDBOX'],
                      },
                      ...list.map((mc: Channel) => ({
                        label: mc.name,
                        href: `/main/transaction?filter=${mc.channel_code}`,
                        transactionMode: ['PRODUCTION', 'SANDBOX'],
                      }))
                    ]
                  };
                }
                return item;
              })
            };
          }
          return group;
        })
      );

    } catch (err: any) {
      console.log(err.response.data.toString());
    }
  }

  useEffect(() => {
    getPaymentMethod();
  }, []);
  if (!props.merchant.list_user) {
    return (
      <Flex
        h={'100%'}
        minH={'100%'}
        maxH={'100%'}
        bg={'white'}
        direction={'column'}
        overflowY={'auto'}>
        {
          sidebar_data.map((msg: MainSidebarGroup, i: number) => (
            <Flex
              key={i}
              pt={'18px'}
              direction={'column'}>
              {i !== 0 && <Box
                w={'100%'}
                h={'1px'}
                bg={'#D9DBE9'}
                mb={'18px'}
                opacity={.5} />}
              <Text
                display={{ base: 'none', md: 'inherit' }}
                color={'#D4DADB'}
                fontWeight={700}
                p={'12px 28px'}
                fontSize={'.9em'}>
                {msg.title}
              </Text>
              {
                msg.items
                  .filter((isp: SidebarData) => !isp.role || isp.role.includes(props.merchantUser.role))
                  .map((isp: SidebarData, j: number) => (
                    <ItemSidebar merchant={props.merchant} merchantUser={props.merchantUser} data={isp} key={j} listPermission={[]} level={0} list_payment_resource_access={list_payment_resource_access} />
                  ))
              }
            </Flex>
          ))
        }
      </Flex>
    );
  }

  return (
    <Flex
      h={'100%'}
      minH={'100%'}
      maxH={'100%'}
      bg={'#262338'}
      direction={'column'}
      overflowY={'auto'}>
      {
        sidebar_data.map((msg: MainSidebarGroup, i: number) => (
          <Flex
            key={i}
            pt={'18px'}
            direction={'column'}>
            {i !== 0 && <Box
              w={'100%'}
              h={'1px'}
              bg={'#D9DBE9'}
              mb={'18px'}
              opacity={.5} />}
            <Text
              color={'#FFF'}
              fontWeight={700}
              p={'12px 28px'}
              fontSize={'.9em'}>
              {msg.title}
            </Text>
            {
              msg.items
                .filter((isp: SidebarData) => !isp.role || isp.role.includes(props.merchant.list_user[0].role))
                .map((isp: SidebarData, j: number) => (
                  <ItemSidebar merchant={props.merchant} merchantUser={props.merchantUser} data={isp} key={j} listPermission={[]} level={0} list_payment_resource_access={list_payment_resource_access} />
                ))
            }
          </Flex>
        ))
      }
    </Flex>
  );
}
