import { Box, Flex, Image, Link, Text } from "@chakra-ui/react";
import { useRouter } from "next/router";
import AnimateHeight from 'react-animate-height';
import { SidebarData } from "./sidebar.data";
import { useState } from "react";
import { Merchant } from "data-design/src/entity/Merchant.entity";
import { MerchantUser } from "data-design/src/entity/MerchantUser.entity";

export interface ItemSidebarProps {
  data: SidebarData
  listPermission: string[]
  list_payment_resource_access: string[]
  level?: number
  merchant: Merchant
  merchantUser: MerchantUser
}

export function ItemSidebar(props: ItemSidebarProps) {

  const handleClick = (e: React.MouseEvent) => {
    if (!has_children) {
        // If navigating away from withdraw, clear storage
        if (!props.data.href?.includes('/main/withdraw')) {
            localStorage.removeItem("inquiryResponse");
            localStorage.removeItem("otpToken");
        }
    } else {
        e.preventDefault();
        setOpen(!open);
    }
};

  const router = useRouter();
  const match_router_path = router.query ? router.asPath === props.data.href : router.pathname === props.data.href;
  const match_children_router_path = (props.data.children ?? []).reduce((acc: boolean, curr: SidebarData) => acc || (router.query ? router.asPath === curr.href : router.asPath === curr.href), false);
  const current_path = router.pathname.split('/').slice(0, 3).join('/');
  let isSamePath = false
  if (router.query && router.query.filter && props.data.href) {
    const filter = Array.isArray(router.query.filter) ? router.query.filter[0] : router.query.filter;
    isSamePath = props.data.href.includes(filter);
  }
  const has_children = (props.data.children ?? []).length > 0;
  const [open, setOpen] = useState<boolean>(match_children_router_path);
  let show = false;
  if (props.data.mode == null) {
    show = true;
  } else if (props.data.mode == props.merchant.type) {
    show = true;
  }
  if (props.data.label === 'Withdrawal' && props.merchant.type === 'SANDBOX') {
    show = false;
  }
  if (show) {
    if (!props.merchant.list_user) {
      return (
        <Flex
          direction={'column'}>
          <Link
            onClick={handleClick}
            href={has_children ? undefined : props.data.href}>
            <Flex
              p={'16px 30px'}
              m={'4px 0'}
              pl={`${30 + (props.level ?? 0) * 24}px`}
              bg={match_router_path || isSamePath ? '#ECF6FF' : ''}
              align={'center'}
              justify={'space-between'}>
              <Flex
                align={'center'}
                gap={'16px'}
                pl={(props.data.logo && props.data.logoActive) ? '0' : '16px'}
                pr={'16px'}>
                {(props.data.logo && props.data.logoActive && props.level === 0) && <Image
                  w={'1.4em'}
                  h={'1.4em'}
                  objectFit={'contain'}
                  src={(match_router_path || isSamePath) && (props.level && props.level > 0) ? props.data.logoActive : props.data.logo} />}
                <Text
                  color={(match_router_path || isSamePath) && (props.level && props.level > 0) ? '#2394E5' : ''}
                  fontSize={'.9em'}
                  display={{ base: 'none', md: 'block' }}>
                  {props.data.label}
                </Text>
              </Flex>
              {has_children && <Image
                w={'1em'}
                h={'1em'}
                transform={`rotate(${open ? 180 : 0}deg)`}
                transition={'200ms'}
                objectFit={'contain'}
                src={(match_router_path || isSamePath) && (props.level && props.level > 0) ? '/icons/icon-arrow-down-red.svg' : '/icons/icon-arrow-down.svg'} />}
            </Flex>
          </Link>
          <Box>
            <AnimateHeight
              duration={250}
              height={open ? 'auto' : 0}>
              {
                (props.data.children ?? [])
                  .filter((isp: SidebarData) => !isp.code || props.listPermission.includes(isp.code))
                  .filter((isp: SidebarData) => !isp.codeFilter || props.list_payment_resource_access.includes(isp.codeFilter))
                  .filter((isp: SidebarData) => !isp.role || isp.role.includes(props.merchantUser.role))
                  .filter((isp: SidebarData) => !isp.transactionMode || isp.transactionMode?.includes(props.merchant.type))
                  .map((isp: SidebarData, j: number) => (
                    <ItemSidebar
                      key={`level-${props.level ?? 0}-${j}`}
                      level={(props.level ?? 0) + 1}
                      data={isp}
                      listPermission={props.listPermission}
                      merchant={props.merchant}
                      merchantUser={props.merchantUser}
                      list_payment_resource_access={props.list_payment_resource_access} />
                  ))
              }
            </AnimateHeight>
          </Box>
        </Flex>
      );
    }

    return (
      <Flex
        direction={'column'}>
        <Link
          onClick={() => {
            if (!has_children) {
              return;
            }
            setOpen(!open);
          }}
          href={has_children ? undefined : props.data.href}>
          <Flex
            p={'16px 30px'}
            m={'4px 0'}
            pl={`${30 + (props.level ?? 0) * 24}px`}
            bg={match_router_path ? '#FFE01B' : ''}
            align={'center'}
            justify={'space-between'}>
            <Flex
              align={'center'}
              gap={'16px'}
              pl={(props.data.logo && props.data.logoActive) ? 0 : '16px'}>
              {(props.data.logo && props.data.logoActive && props.level === 0) && <Image
                w={'1.4em'}
                h={'1.4em'}
                objectFit={'contain'}
                src={match_router_path ? props.data.logoActive : props.data.logo} />}
              <Text
                color={match_router_path ? '#000' : '#FFF'}
                fontSize={'.9em'}>
                {props.data.label}
              </Text>
            </Flex>
            {has_children && <Image
              w={'1em'}
              h={'1em'}
              transform={`rotate(${open ? 180 : 0}deg)`}
              transition={'200ms'}
              objectFit={'contain'}
              src={match_router_path ? '/icons/icon-arrow-down-red.svg' : '/icons/icon-arrow-down.svg'} />}
          </Flex>
        </Link>
        <Box>
          <AnimateHeight
            duration={250}
            height={open ? 'auto' : 0}>
            {
              (props.data.children ?? [])
                .filter((isp: SidebarData) => !isp.code || props.listPermission.includes(isp.code))
                .filter((isp: SidebarData) => !isp.codeFilter || props.list_payment_resource_access.includes(isp.codeFilter))
                .filter((isp: SidebarData) => !isp.role || isp.role.includes(props.merchant.list_user[0].role))
                .filter((isp: SidebarData) => !isp.transactionMode || isp.transactionMode?.includes(props.merchant.type))
                .map((isp: SidebarData, j: number) => (
                  <ItemSidebar
                    key={`level-${props.level ?? 0}-${j}`}
                    level={(props.level ?? 0) + 1}
                    data={isp}
                    listPermission={props.listPermission}
                    merchant={props.merchant}
                    merchantUser={props.merchantUser}
                    list_payment_resource_access={props.list_payment_resource_access} />
                ))
            }
          </AnimateHeight>
        </Box>
      </Flex>
    );
  }
}
