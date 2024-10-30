import { Flex, Table, Tbody, Td, Th, Thead, Tr } from "@chakra-ui/react";
import { Merchant } from "data-design/src/entity/Merchant.entity";
import { DocumentCard } from "./DocumentCard";

interface PersonalEntityDocumentsProps {
  merchant?: Merchant
}

export function PersonalEntityDocuments(props: PersonalEntityDocumentsProps) {
  return (
    <Flex
      direction={'row'}
      gap={'18px'}>
      <Flex 
        gap={'19px'}
        direction={'column'}>
        <Flex 
          flex={0}
          border={`solid 1px #D8D8D8`}
          borderRadius={6}
          p={'12px'}>
          <DocumentCard
            label={'KTP'}
            url={props.merchant?.personal_document[0].ktp} />
        </Flex>
        <Flex 
          flex={0}>
          <Table variant='striped' colorScheme='tableStrip'>
            <Tbody>
              <Tr>
                <Td fontWeight={700}>NIK</Td>
                <Td p={0} w={'0.1'}>:</Td>
                <Td>{props.merchant?.personal_document[0].nik}</Td>
              </Tr>
            </Tbody>
          </Table>
        </Flex>
        <Flex 
          flex={0}
          border={`solid 1px #D8D8D8`}
          borderRadius={6}
          p={'12px'}
          height={'fit-content'}>
          <DocumentCard
            label={'Selfie KTP'}
            url={props.merchant?.personal_document[0].ktp_selfie} />
        </Flex> 
      </Flex>
      <Flex 
        gap={'19px'}
        direction={'column'}>
        <Flex 
          flex={0}
          border={`solid 1px #D8D8D8`}
          borderRadius={6}
          p={'12px'}>
          <DocumentCard
            label={'NPWP'}
            url={props.merchant?.personal_document[0].npwp} />
        </Flex>
        <Flex 
          flex={0}>
          <Table variant='striped' colorScheme='tableStrip'>
            <Tbody>
              <Tr>
                <Td fontWeight={700}>NPWP</Td>
                <Td p={0} w={'0.1'}>:</Td>
                <Td>{props.merchant?.personal_document[0].nomor_npwp}</Td>
              </Tr>
            </Tbody>
          </Table>
        </Flex>
      </Flex>
    </Flex>
  );
}
