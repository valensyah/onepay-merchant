import { Flex, Table, Tbody, Td, Th, Thead, Tr } from "@chakra-ui/react";
import { Merchant } from "data-design/src/entity/Merchant.entity";
import { DocumentCard } from "./DocumentCard";

interface LegalEntityDocumentsProps {
  merchant?: Merchant
}

export function LegalEntityDocuments(props: LegalEntityDocumentsProps) {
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
            label={'Akta Pendirian'}
            url={props.merchant?.legal_entity_document[0]?.akta_pendirian} />
        </Flex>
        <Flex 
          flex={0}
          border={`solid 1px #D8D8D8`}
          borderRadius={6}
          p={'12px'}>
          <DocumentCard
            label={'NIB Perusahaan'}
            url={props.merchant?.legal_entity_document[0]?.nib_perusahaan} />
        </Flex>
        <Flex 
          flex={0}>
          <Table variant='striped' colorScheme='tableStrip'>
            <Tbody>
              <Tr>
                <Td fontWeight={700}>NIB/TDB/SIUP Perusahaan</Td>
                <Td p={0} w={'0.1'}>:</Td>
                <Td>{props.merchant?.legal_entity_document[0]?.nomor_nib_tdp_siup}</Td>
              </Tr>
            </Tbody>
          </Table>
        </Flex>
        <Flex 
          flex={0}
          border={`solid 1px #D8D8D8`}
          borderRadius={6}
          p={'12px'}>
          <DocumentCard
            label={'Identitas Pribadi Komisaris/Direktur'}
            url={props.merchant?.legal_entity_document[0]?.identitas_pribadi_komisaris_direksi} />
        </Flex>
        <Flex 
          flex={0}>
          <Table variant='striped' colorScheme='tableStrip'>
            <Tbody>
              <Tr>
                <Td fontWeight={700}>Nama</Td>
                <Td p={0} w={'0.1'}>:</Td>
                <Td>{props.merchant?.legal_entity_document[0]?.nama_lengkap}</Td>
              </Tr>
              <Tr>
                <Td fontWeight={700}>NIK</Td>
                <Td p={0} w={'0.1'}>:</Td>
                <Td>{props.merchant?.legal_entity_document[0]?.nik}</Td>
              </Tr>
            </Tbody>
          </Table>
        </Flex>
        <Flex 
          flex={0}
          border={`solid 1px #D8D8D8`}
          borderRadius={6}
          p={'12px'}>
          <DocumentCard
            label={'NPWP Komisaris/Direktur'}
            url={props.merchant?.legal_entity_document[0]?.npwp_komisaris_direksi} />
        </Flex>
      </Flex>
      <Flex 
        gap={'19px'}
        direction={'column'}>
        <Flex 
          flex={0}
          border={`solid 1px #D8D8D8`}
          borderRadius={6}
          p={'12px'}
          height={'fit-content'}>
          <DocumentCard
            label={'Surat Izin Operasional'}
            url={props.merchant?.legal_entity_document[0]?.surat_izin_operasional} />
        </Flex>
        <Flex 
          flex={0}
          border={`solid 1px #D8D8D8`}
          borderRadius={6}
          p={'12px'}
          height={'fit-content'}>
          <DocumentCard
            label={'NPWP Perusahaan'}
            url={props.merchant?.legal_entity_document[0]?.npwp_perusahaan} />
        </Flex>
        <Flex 
          flex={0}>
          <Table variant='striped' colorScheme='tableStrip'>
            <Tbody p={0}>
              <Tr p={0}>
                <Td fontWeight={700}>Nomor Pokok Wajib Pajak Perusahaan</Td>
                <Td p={0} w={'0.1'}>:</Td>
                <Td>{props.merchant?.legal_entity_document[0]?.nomor_npwp_perusahaan}</Td>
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
            label={'Surat Kuasa'}
            url={props.merchant?.legal_entity_document[0]?.surat_kuasa} />
        </Flex>
        <Flex 
          flex={0}
          border={`solid 1px #D8D8D8`}
          borderRadius={6}
          p={'12px'}
          height={'fit-content'}>
          <DocumentCard
            label={'Akta Perubahan'}
            url={props.merchant?.legal_entity_document[0]?.akta_perubahan} />
        </Flex>
      </Flex>
    </Flex>
  );
}
