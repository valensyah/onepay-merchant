import { Box, Flex, Image, Link, Text } from "@chakra-ui/react";

interface StaticSideBackgroundProps {
  children?: any
}

export function StaticSideBackground(props: StaticSideBackgroundProps) {
  return (
    <>
      <Flex 
        pl={'25%'}
        direction={'column'}
        justify={'flex-start'}
        align={'flex-start'}>
        { props.children }
      </Flex>
      <Flex
        position={'fixed'}
        top={0}
        left={0}
        w={'25%'}
        justify={'flex-start'}>
        <Box 
          position={'absolute'}
          zIndex={-1}
          w={'100%'}
          h={'100vh'}
          bg={'#EFEBF1'}
          >
          <Image 
            position={'absolute'}
            bottom={0}
            left={0}
            w={'25%'}
            src={'/icons/bg-side-part-bottom-left-new.svg'} />
          <Image 
            position={'absolute'}
            top={0}
            right={0}
            w={'40%'}
            src={'/icons/bg-side-part-top-right-new.svg'} />
        </Box>
        <Flex 
          direction={'column'}
          p={'78px 31px'}
          style={{
            background: "linear-gradient(357.39deg, #60EFFF 3.12%, #279CCA 98.02%)",
          }}
          h={'100vh'}
          align={'center'}
        >
          <Link href={'/'}>
            <Image 
              objectFit={'contain'}
              w={{ base: '160px', lg: '261px' }}
              src={'/icons/logo-onboarding.png'} />
          </Link>
          <Flex
            direction={'column'}
            pb={'30px'}
            pt={'80px'}>
            <Text 
              fontSize={'25px'}
              fontWeight={700}
              align={'center'}
              color={'#FFFFFF'}>
              Upgrade Your Merchant, Gain More Profits!
            </Text>
          </Flex>
          <Flex direction={'column'} 
                alignItems={'flex-start'}
                justify={'flex-start'} 
                mt={'5px'}
                gap={'18px'}>
              <Flex direction={'row'}>
                <Image 
                  objectFit={'contain'}
                  boxSize={{ base:'70px', lg:'35px'}}
                  my={'auto'}
                  src={'/icons/icon-check-onboarding.svg'} />
                <Text 
                  fontSize={'20px'}
                  fontWeight={500}
                  ml={'6%'}
                  alignItems={'start'}
                  my={'auto'}
                  color={'#FFFFFF'}>
                  Create payment links more easily
                </Text>
              </Flex>
              <Flex direction={'row'}>
                <Image 
                  objectFit={'contain'}
                  boxSize={{ base:'70px', lg:'35px'}}
                  my={'auto'}
                  src={'/icons/icon-check-onboarding.svg'} />
                <Text 
                  fontSize={'20px'}
                  fontWeight={500}
                  ml={'6%'}
                  alignItems={'start'}
                  my={'auto'}
                  color={'#FFFFFF'}>
                  Offers multiple payment channels
                </Text>
              </Flex>
              <Flex direction={'row'}>
                <Image 
                  objectFit={'contain'}
                  boxSize={{ base:'70px', lg:'35px'}}
                  my={'auto'}
                  src={'/icons/icon-check-onboarding.svg'} />
                <Text 
                  fontSize={'20px'}
                  fontWeight={500}
                  ml={'6%'}
                  alignItems={'start'}
                  my={'auto'}
                  color={'#FFFFFF'}>
                  Easily customize your payment experience
                </Text>
              </Flex>
              <Flex direction={'row'}>
                <Image 
                  objectFit={'contain'}
                  boxSize={{ base:'70px', lg:'35px'}}
                  my={'auto'}
                  src={'/icons/icon-check-onboarding.svg'} />
                <Text 
                  fontSize={'20px'}
                  fontWeight={500}
                  ml={'6%'}
                  alignItems={'start'}
                  my={'auto'}
                  color={'#FFFFFF'}>
                  Fraud detection system for secure payment prevent
                </Text>
              </Flex>
          </Flex>
        </Flex>
      </Flex>
    </>
  );
}
