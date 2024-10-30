import { Flex, Image, Link } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { AButton } from "../button/AButton";

interface NavbarProps {
  cookies: any
}

const cookies_name = 'kue-ayolinx';

const LIST_MENU = [{
  label: 'Home',
  url: '/'
}, {
  label: 'About Us',
  url: '/about-us'
}, {
  label: 'Our Services',
  url: '/our-services'
}, {
  label: 'Contact Us',
  url: '/contact-us'
}];

export function Navbar() {
  const has_logged_in = false;

  return (
    <Flex 
      position={'sticky'}
      top={0}
      left={0}
      w={'100%'}
      backgroundColor={'white'}
      zIndex={999}
      align={'center'}
      justify={'space-between'}
      p={'12px 48px'}
      boxShadow={'0px 1px 12px rgba(0, 0, 0, .1)'}>
      <Flex align={'center'}>
        <Link href={'/'}>
          <Image 
            h={'56px'}
            src={'/icons/logo.svg'} />
        </Link>
      </Flex>
      {/* <Flex 
        align={'center'}
        gap={'36px'}>
        {
          LIST_MENU.map((v, i: number) => (
            <Link 
              color={'#FFFFFF'}
              fontFamily={'Manrope'}
              fontWeight={700}
              fontSize={'14px'}
              key={i}
              href={v.url}>
              { v.label }
            </Link>
          ))
        }
      </Flex> */}
      <Flex 
        align={'center'}
        gap={'16px'}>
          <AButton
            onClick={() => window.location.href = '/register'}>
            <Image src={'/icons/user.svg'}/>  
            Sign Up
          </AButton>
          <AButton
            onClick={() => window.location.href = '/login'}>
            Login
          </AButton>
      </Flex>
    </Flex>
  );
}
