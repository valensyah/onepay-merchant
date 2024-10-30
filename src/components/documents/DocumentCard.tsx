import { Flex, Image, Link, Text } from "@chakra-ui/react";

interface DocumentCardProps {
  label?: string
  url?: string
}


export function DocumentCard(props: DocumentCardProps) {

  const is_pdf = props.url?.endsWith('.pdf');

  return (
    <Flex
      direction={'column'}
      gap={'8px'}>
      <Text
        mt={'4px'}
        fontSize={'.9em'}
        fontWeight={700}>
        { props.label }
      </Text>
      <Flex
        gap={'50px'}>
            {
              is_pdf === true? 
              <Image
                w={'100px'}
                objectFit={'cover'}
                src={ '/logos/logo_pdf.png' } /> 
              :
              <Image
                w={'100px'}
                objectFit={'cover'}
                borderRadius={12}
                src={ props.url } />
            }
        <Flex
          direction={'column'}
          gap={'4px'}>
          <Link
            fontSize={'.9em'}
            href={props.url}
            target="blank"
            textAlign={'left'}>
            Download
          </Link>
        </Flex>
      </Flex>
    </Flex>
  );
}
