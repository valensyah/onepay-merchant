import { AButton } from '@/components/button/AButton';
import { OptionData } from '@/components/form/interface';
import { XForm } from '@/components/form/XForm';
import { StaticSideBackground } from '@/components/StaticSideBackground';
import { TabWithStep } from '@/components/tab-with-step/TabWithStep';
import {
  GeneralConstant,
  GeneralConstantType,
} from 'data-design/src/entity/GeneralConstant.entity';
import {
  BusinessType,
  Merchant,
  MerchantStatus,
  MerchantType,
} from 'data-design/src/entity/Merchant.entity';
import { As, Flex, Image, Text, useToast } from '@chakra-ui/react';
import axios from 'axios';
import { GetProfile, generateGetServerSideProps } from 'cookies.util';
import { useEffect, useState } from 'react';
import { BusinessAddress } from 'data-design/src/entity/BusinessAddress.entity';
export const getServerSideProps = generateGetServerSideProps('Onboarding');
import { Divider } from '@chakra-ui/react';
import { defineStyle, defineStyleConfig } from '@chakra-ui/react';
import { LegalEntityPICDataType } from 'data-design/src/entity/LegalEntityPIC.entity';
import {
  OnboardingTempData,
  OnboardingType,
} from 'data-design/src/entity/OnboardingTempData.entity';
import { defaultErrorToastProps, defaultSuccessToastProps } from '@/util';
import { AssignPaymentMethod, Type } from 'data-design/src/entity/AssignPaymentMethod.entity';
import { MasterChannel } from 'data-design/src/entity/MasterChannel.entity';

function convertToOptionsx(list_constant: GeneralConstant[]): OptionData[] {
  return list_constant.map((gc: GeneralConstant) => ({
    label: gc.label,
    value: gc.id,
  }));
}

function convertToOptions(apm: MasterChannel[]): OptionData[] {
  if (!Array.isArray(apm)) {
    console.error('convertToOptions: Expected an array but got:', apm);
    return [];
  }
  return apm.map((item: MasterChannel) => ({
    label: item.name,
    value: item.id,
  }));
}
export interface DataProvinsi {
  id: number;
  value: string;
}

export interface DataKotaKab extends DataProvinsi {
  province_id: number;
}

export interface DataKecamatan extends DataKotaKab {
  regency_id: number;
}

export interface DataKelurahan extends DataKecamatan {
  district_id: number;
}
export namespace OnboardingDTO {
  export interface BusinessAddressData {
    province_id: number | undefined;
    province_name?: string | undefined;
    city_id: number | undefined;
    city_name?: string | undefined;
    district_id: number | undefined;
    district_name?: string | undefined;
    subdistrict_id: number | undefined;
    subdistrict_name?: string | undefined;
    address: string | undefined;
  }
  export interface OnboardingCompanyRequestData extends BusinessAddressData {
    business_name: string | undefined;
    business_logo: string | undefined;
    company_name: string | undefined;
    entity_detail_id: number | undefined;
    business_line_id: number | undefined;
    number_of_employees_id: number | undefined;
    transaction_size_monthly_id: number | undefined;
    pic_role_id: number | undefined;
    website: string | undefined;
    pic_phone_number: string | undefined;
    akta_pendirian: string | undefined;
    nib_perusahaan: string | undefined;
    identitas_pribadi_komisaris_direksi: string | undefined;
    npwp_komisaris_direksi: string | undefined;
    surat_izin_operasional: string | undefined;
    npwp_perusahaan: string | undefined;
    surat_kuasa: string | undefined;
    akta_perubahan: string | undefined;
    nomor_nib_tdp_siup: string | undefined;
    nomor_npwp_perusahaan: string | undefined;
    nama_lengkap_komisaris: string | undefined;
    nomor_nik_komisaris: string | undefined;
    name: string | undefined;
    phone_number: string | undefined;
    email: string | undefined;
    business_staff_name?: string | undefined;
    technic_staff_name?: string | undefined;
    finance_staff_name?: string | undefined;
    business_staff_phone?: string | undefined;
    technic_staff_phone?: string | undefined;
    finance_staff_phone?: string | undefined;
    business_staff_email?: string | undefined;
    technic_staff_email?: string | undefined;
    finance_staff_email?: string | undefined;
    bank_account: string | undefined;
    bank_account_name: string | undefined;
    bank_name?: string | undefined;
    bank_name_id: string | undefined;
    step?: number | undefined;
  }

  export interface OnboardingPersonalRequestData extends BusinessAddressData {
    nama_lengkap: string | undefined;
    business_name: string | undefined;
    business_logo: string | undefined;
    entity_detail_id: number | undefined;
    business_line_id: number | undefined;
    number_of_employees_id: number | undefined;
    transaction_size_monthly_id: number | undefined;
    pic_role_id: number | undefined;
    website?: string | undefined;
    pic_phone_number: string | undefined;
    ktp: string | undefined;
    ktp_selfie: string | undefined;
    npwp: string | undefined;
    bank_account: string | undefined;
    bank_account_name: string | undefined;
    bank_name?: string | undefined;
    nomor_npwp: string | undefined;
    nomor_ktp: string | undefined;
    bank_name_id: string | undefined;
    step?: number | undefined;
  }

  export interface OnboardingRequestData {
    personal: OnboardingPersonalRequestData;
    company: OnboardingCompanyRequestData;
  }
}

export default function OnboardingPage() {
  const current_errors: { [key: string]: string } = {};
  const toast = useToast();
  const [step, setStep] = useState<number>(0);
  const [type, setType] = useState<BusinessType>(BusinessType.PERSONAL);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [data, setData] = useState<OnboardingDTO.OnboardingRequestData>({
    company: {
      business_name: '',
      business_logo: '',
      company_name: '',
      entity_detail_id: null as any,
      business_line_id: null as any,
      number_of_employees_id: null as any,
      transaction_size_monthly_id: null as any,
      pic_role_id: null as any,
      website: '',
      pic_phone_number: '',
      akta_pendirian: '',
      nib_perusahaan: '',
      identitas_pribadi_komisaris_direksi: '',
      npwp_komisaris_direksi: '',
      surat_izin_operasional: '',
      npwp_perusahaan: '' as any,
      surat_kuasa: '',
      akta_perubahan: '',
      nomor_nib_tdp_siup: '',
      nomor_npwp_perusahaan: '',
      nama_lengkap_komisaris: '',
      nomor_nik_komisaris: '',
      name: '',
      phone_number: '',
      email: '',
      province_id: '' as any,
      province_name: '',
      city_id: '' as any,
      city_name: '',
      district_id: '' as any,
      district_name: '',
      subdistrict_id: '' as any,
      subdistrict_name: '',
      address: '',
      business_staff_name: '',
      technic_staff_name: '',
      finance_staff_name: '',
      business_staff_phone: '',
      technic_staff_phone: '',
      finance_staff_phone: '',
      business_staff_email: '',
      technic_staff_email: '',
      finance_staff_email: '',
      bank_account: '',
      bank_account_name: '',
      bank_name: '' as any,
      bank_name_id: '',
    },
    personal: {
      business_name: '',
      business_logo: '',
      entity_detail_id: null as any,
      business_line_id: null as any,
      number_of_employees_id: null as any,
      transaction_size_monthly_id: null as any,
      pic_role_id: null as any,
      website: '',
      pic_phone_number: '',
      ktp: '',
      ktp_selfie: '',
      npwp: '',
      nomor_npwp: '',
      nomor_ktp: '',
      province_id: '' as any,
      province_name: '',
      city_id: '' as any,
      city_name: '',
      district_id: '' as any,
      district_name: '',
      subdistrict_id: '' as any,
      subdistrict_name: '',
      address: '',
      bank_account: '',
      bank_account_name: '',
      bank_name_id: '',
      bank_name: '' as any,
      nama_lengkap: '',
    },
  });

  const [list_entity_detail, setListEntityDetail] = useState<GeneralConstant[]>(
    [],
  );
  const [list_business_line, setListBusinessLine] = useState<GeneralConstant[]>(
    [],
  );
  const [list_number_of_employees, setListNumberOfEmployees] = useState<
    GeneralConstant[]
  >([]);
  const [list_transaction_size_monthly, setListTransactionSizeMonthly] =
    useState<GeneralConstant[]>([]);
  const [list_pic_role, setListPICRole] = useState<GeneralConstant[]>([]);
  const [list_province, setListProvince] = useState<DataProvinsi[]>([]);
  const [list_city, setListCity] = useState<DataKotaKab[]>([]);
  const [list_district, setListDistrict] = useState<DataKecamatan[]>([]);
  const [list_subdistrict, setListSubdistrict] = useState<DataKelurahan[]>([]);
  const [list_bank_name, setListBankName] = useState<MasterChannel[]>([]);

  const [loading, setLoading] = useState<boolean>(false);
  const [loading_akta_pendirian, setLoadingAktaPendirian] =
    useState<boolean>(false);
  const [loading_nib_perusahaan, setLoadingNibPerusahaan] =
    useState<boolean>(false);
  const [
    loading_identitas_pribadi_komisaris_direksi,
    setLoadingIdentitasPribadiKomisarisDireksi,
  ] = useState<boolean>(false);
  const [loading_npwp_pemegang_saham, setLoadingNpwpPemegangSaham] =
    useState<boolean>(false);
  const [loading_npwp_komisaris_direksi, setLoadingNpwpKomisarisDireksi] =
    useState<boolean>(false);
  const [loading_surat_izin_operasional, setLoadingSuratIzinOperasional] =
    useState<boolean>(false);
  const [loading_bagan_kepemilikan_saham, setLoadingBaganKepemilikanSaham] =
    useState<boolean>(false);
  const [loading_akta_perubahan, setLoadingAktaPerubahan] =
    useState<boolean>(false);
  const [loading_npwp_perusahaan, setLoadingNpwpPerusahaan] =
    useState<boolean>(false);
  const [
    loading_identitas_pribadi_pemegang_saham,
    setLoadingIdentitasPribadiPemegangSaham,
  ] = useState<boolean>(false);
  const [loading_surat_kuasa, setLoadingSuratKuasa] = useState<boolean>(false);
  const [loading_ktp, setLoadingKTP] = useState<boolean>(false);
  const [loading_businessLogo, setLoadingBusinessLogo] =
    useState<boolean>(false);
  const [loading_ktp_selfie, setLoadingKTPSelfie] = useState<boolean>(false);
  const [loading_province, setLoadingProvince] = useState<boolean>(false);
  const [loading_city, setLoadingCity] = useState<boolean>(false);
  const [loading_district, setLoadingDistrict] = useState<boolean>(false);
  const [loading_subdistrict, setLoadingSubdistrict] = useState<boolean>(false);
  const [loading_npwp, setLoadingNpwp] = useState<boolean>(false);
  const [lockStep1, setLockStep1] = useState<boolean>(false);
  const [temp_merchant, setTemp_merchant] = useState<Merchant>();
  const [companyLogo, setCompanyLogo] = useState<string>();
  const [statusMerchant, setStatusMerchant] = useState<string>('');
  const [initLoaded, setInitLoaded] = useState<boolean>(false);
  const [lastInputDataLoaded, setLastInputDataLoaded] = useState<boolean>(false);
  const [cityDataLoaded, setCityDataLoaded] = useState<boolean>(false);
  const [districtDataLoaded, setDistrictDataLoaded] = useState<boolean>(false);
  const [subDistrictDataLoaded, setSubDistrictDataLoaded] = useState<boolean>(false);

  // console.log('data', data)
  async function switchMode() {
    setLoading(true);
    try {
      await axios.post('/switch-mode');
      location.reload();
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
    }
  }

  async function init() {
    setLoading(true);
    try {
      let temp_merchant_get: GetProfile = (await axios.get('/profile')).data;
      let temp_merchant: Merchant = temp_merchant_get.merchant;
      const onboarding_temp_data: OnboardingTempData = (
        await axios.get('/onboarding-temp-data')
      ).data;
      if (temp_merchant.status === MerchantStatus.PENDING && !onboarding_temp_data) {
        setInitLoaded(true);
        setLastInputDataLoaded(true);
        setCityDataLoaded(true);
        setDistrictDataLoaded(true);
        setSubDistrictDataLoaded(true);
      }
      setStatusMerchant(temp_merchant.status)
      setData({
        ...data,
        company: {
          ...data.company,
          business_name: temp_merchant.name,
        },
        personal: {
          ...data.personal,
          business_name: temp_merchant.name,
        }
      });
      if (temp_merchant.type === MerchantType.SANDBOX) {
        switchMode();
      }
      setTemp_merchant(temp_merchant);
      // setListBankName(
      //   (
      //     await axios.get('/constant', {
      //       params: { type: GeneralConstantType.BANK_NAME },
      //     })
      //   ).data,
      // );
      setListBankName(
        (
          await axios.get('/multi-biller/channel', {
            params: {
              type: Type.WITHDRAW

            },
          })
        ).data.data,
      )
      setListProvince((await axios.get('/address/province')).data);
      setListEntityDetail(
        (
          await axios.get('/constant', {
            params: { type: GeneralConstantType.COMPANY_TYPE },
          })
        ).data,
      );
      setListBusinessLine(
        (
          await axios.get('/constant', {
            params: { type: GeneralConstantType.LINE_OF_BUSINESS },
          })
        ).data,
      );
      setListNumberOfEmployees(
        (
          await axios.get('/constant', {
            params: { type: GeneralConstantType.NUMBER_OF_EMPLOYEES },
          })
        ).data,
      );
      setListTransactionSizeMonthly(
        (
          await axios.get('/constant', {
            params: { type: GeneralConstantType.TRANSACTION_SIZE_MONTHLY },
          })
        ).data,
      );
      setListPICRole(
        (
          await axios.get('/constant', {
            params: { type: GeneralConstantType.PIC_ROLE },
          })
        ).data,
      );
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
      setInitLoaded(true);
    }
  }

  async function getLastInputData() {
    setLoading(true);
    try {
      let temp_merchant: Merchant = (await axios.get('/profile_detail')).data;
      if (
        temp_merchant.business_type === BusinessType.PERSONAL &&
        temp_merchant.status !== MerchantStatus.PENDING
      ) {
        setCompanyLogo(temp_merchant.logo)
        setType(BusinessType.PERSONAL);
        setData({
          ...data,
          personal: {
            ...data.personal,
            business_name: temp_merchant.name,
            business_logo: temp_merchant.logo,
            business_line_id:
              temp_merchant.merchant_personal_detail[0].business_line.id,
            number_of_employees_id:
              temp_merchant.merchant_personal_detail[0].number_of_employees.id,
            transaction_size_monthly_id:
              temp_merchant.merchant_personal_detail[0].transaction_size_monthly
                .id,
            pic_role_id: temp_merchant.merchant_personal_detail[0].pic_role.id,
            website: temp_merchant.merchant_personal_detail[0].website,
            pic_phone_number:
              temp_merchant.merchant_personal_detail[0].pic_phone_number,
            ktp: temp_merchant.personal_document[0].ktp,
            ktp_selfie: temp_merchant.personal_document[0].ktp_selfie,
            npwp: temp_merchant.personal_document[0].npwp,
            nomor_npwp: temp_merchant.personal_document[0].nomor_npwp!,
            nomor_ktp: temp_merchant.personal_document[0].nik!,
            province_id: +temp_merchant.business_address[0].province_id!,
            province_name: temp_merchant.business_address[0].province_name,
            city_id: +temp_merchant.business_address[0].city_id!,
            city_name: temp_merchant.business_address[0].city_name,
            district_id: +temp_merchant.business_address[0].district_id!,
            district_name: temp_merchant.business_address[0].district_name,
            subdistrict_id: +temp_merchant.business_address[0].subdistrict_id!,
            subdistrict_name:
              temp_merchant.business_address[0].subdistrict_name,
            address: temp_merchant.business_address[0].address,
            nama_lengkap: temp_merchant.personal_document[0].nama_lengkap!,
            bank_account:
              temp_merchant.list_bank_account[0].bank_account_number,
            bank_name: temp_merchant.list_bank_account[0].bank_name,
            bank_account_name: temp_merchant.list_bank_account[0].bank_account_name,
            bank_name_id:
              '' +
              list_bank_name.find(
                (p: MasterChannel) =>
                  p.name == temp_merchant.list_bank_account[0].bank_name,
              )?.id!,
          },
          company: {
            ...data.company,
            bank_account:
              temp_merchant.list_bank_account[0].bank_account_number,
            bank_name: temp_merchant.list_bank_account[0].bank_name,
            bank_account_name: temp_merchant.list_bank_account[0].bank_account_name,
            bank_name_id:
              '' +
              list_bank_name.find(
                (p: MasterChannel) =>
                  p.name == temp_merchant.list_bank_account[0].bank_name,
              )?.id!,
          },
        });
        setLockStep1(true);
        setStep(1);
      }
      if (
        temp_merchant.business_type === BusinessType.LEGAL_ENTITY &&
        temp_merchant.status !== MerchantStatus.PENDING
      ) {
        setCompanyLogo(temp_merchant.logo)
        setType(BusinessType.LEGAL_ENTITY);
        setData({
          ...data,
          company: {
            ...data.company,
            business_name:
              temp_merchant.name,
            business_logo: temp_merchant.logo,
            company_name:
              temp_merchant.merchant_legal_entity_detail[0].company_name!,
            entity_detail_id:
              temp_merchant.merchant_legal_entity_detail[0].entity_detail?.id!,
            business_line_id:
              temp_merchant.merchant_legal_entity_detail[0].business_line.id,
            number_of_employees_id:
              temp_merchant.merchant_legal_entity_detail[0].number_of_employees
                .id,
            transaction_size_monthly_id:
              temp_merchant.merchant_legal_entity_detail[0]
                .transaction_size_monthly.id,
            pic_role_id:
              temp_merchant.merchant_legal_entity_detail[0].pic_role.id,
            website: temp_merchant.merchant_legal_entity_detail[0].website!,
            pic_phone_number:
              temp_merchant.merchant_legal_entity_detail[0].pic_phone_number,
            akta_pendirian:
              temp_merchant.legal_entity_document[0].akta_pendirian,
            nib_perusahaan:
              temp_merchant.legal_entity_document[0].nib_perusahaan,
            identitas_pribadi_komisaris_direksi:
              temp_merchant.legal_entity_document[0]
                .identitas_pribadi_komisaris_direksi,
            npwp_komisaris_direksi:
              temp_merchant.legal_entity_document[0].npwp_komisaris_direksi,
            surat_izin_operasional:
              temp_merchant.legal_entity_document[0].surat_izin_operasional,
            npwp_perusahaan:
              temp_merchant.legal_entity_document[0].npwp_perusahaan,
            surat_kuasa: temp_merchant.legal_entity_document[0].surat_kuasa,
            akta_perubahan:
              temp_merchant.legal_entity_document[0].akta_perubahan!,
            nomor_nib_tdp_siup:
              temp_merchant.legal_entity_document[0].nomor_nib_tdp_siup,
            nomor_npwp_perusahaan:
              temp_merchant.legal_entity_document[0].nomor_npwp_perusahaan,
            nama_lengkap_komisaris:
              temp_merchant.legal_entity_document[0].nama_lengkap!,
            nomor_nik_komisaris: temp_merchant.legal_entity_document[0].nik!,
            province_id: +temp_merchant.business_address[0].province_id!,
            province_name: temp_merchant.business_address[0].province_name,
            city_id: +temp_merchant.business_address[0].city_id!,
            city_name: temp_merchant.business_address[0].city_name,
            district_id: +temp_merchant.business_address[0].district_id!,
            district_name: temp_merchant.business_address[0].district_name,
            subdistrict_id: +temp_merchant.business_address[0].subdistrict_id!,
            subdistrict_name:
              temp_merchant.business_address[0].subdistrict_name,
            address: temp_merchant.business_address[0].address,
            business_staff_name: temp_merchant.list_legal_entity_pic.find(
              (x) => x.type === LegalEntityPICDataType.BUSINESS,
            )?.name,
            technic_staff_name: temp_merchant.list_legal_entity_pic.find(
              (x) => x.type === LegalEntityPICDataType.TECHNICAL,
            )?.name,
            finance_staff_name: temp_merchant.list_legal_entity_pic.find(
              (x) => x.type === LegalEntityPICDataType.FINANCE,
            )?.name,
            business_staff_phone: temp_merchant.list_legal_entity_pic.find(
              (x) => x.type === LegalEntityPICDataType.BUSINESS,
            )?.phone_number,
            technic_staff_phone: temp_merchant.list_legal_entity_pic.find(
              (x) => x.type === LegalEntityPICDataType.TECHNICAL,
            )?.phone_number,
            finance_staff_phone: temp_merchant.list_legal_entity_pic.find(
              (x) => x.type === LegalEntityPICDataType.FINANCE,
            )?.phone_number,
            business_staff_email: temp_merchant.list_legal_entity_pic.find(
              (x) => x.type === LegalEntityPICDataType.BUSINESS,
            )?.email,
            technic_staff_email: temp_merchant.list_legal_entity_pic.find(
              (x) => x.type === LegalEntityPICDataType.TECHNICAL,
            )?.email,
            finance_staff_email: temp_merchant.list_legal_entity_pic.find(
              (x) => x.type === LegalEntityPICDataType.FINANCE,
            )?.email,
            bank_account:
              temp_merchant.list_bank_account[0].bank_account_number,
            bank_name: temp_merchant.list_bank_account[0].bank_name,
            bank_account_name: temp_merchant.list_bank_account[0].bank_account_name,
            bank_name_id:
              '' +
              list_bank_name.find(
                (p: MasterChannel) =>
                  p.name == temp_merchant.list_bank_account[0].bank_name,
              )?.id!,
          },
          personal: {
            ...data.personal,
            bank_account:
              temp_merchant.list_bank_account[0].bank_account_number,
            bank_name: temp_merchant.list_bank_account[0].bank_name,
            bank_account_name: temp_merchant.list_bank_account[0].bank_account_name,
            bank_name_id:
              '' +
              list_bank_name.find(
                (p: MasterChannel) =>
                  p.name == temp_merchant.list_bank_account[0].bank_name,
              )?.id!,
          },
        });
        setLockStep1(true);
        setStep(1);
      }
      if (temp_merchant.status === MerchantStatus.PENDING) {
        const onboarding_temp_data: OnboardingTempData = (
          await axios.get('/onboarding-temp-data')
        ).data;
        // console.log(onboarding_temp_data)
        if (onboarding_temp_data) {
          // split bank_account and bank_account_name
          let splitBankAccount = ["", ""];

          if (onboarding_temp_data.bank_account) {
            const bankAccount = onboarding_temp_data.bank_account;
            splitBankAccount = bankAccount!.split('-');
          }

          if (
            onboarding_temp_data.onboarding_type === OnboardingType.PERSONAL
          ) {
            setCompanyLogo(onboarding_temp_data.business_logo)
            setType(BusinessType.PERSONAL);
            setData({
              ...data,
              personal: {
                ...data.personal,
                business_name: onboarding_temp_data.business_name!,
                business_logo: onboarding_temp_data.business_logo,
                business_line_id: onboarding_temp_data.business_line_id,
                number_of_employees_id: onboarding_temp_data.number_of_employees_id,
                transaction_size_monthly_id: onboarding_temp_data.transaction_size_monthly_id,
                pic_role_id: onboarding_temp_data.pic_role_id,
                website: onboarding_temp_data.website,
                pic_phone_number: onboarding_temp_data.pic_phone_number,
                ktp: onboarding_temp_data.ktp,
                ktp_selfie: onboarding_temp_data.ktp_selfie,
                npwp: onboarding_temp_data.npwp,
                nomor_npwp: onboarding_temp_data.nomor_npwp,
                nomor_ktp: onboarding_temp_data.nomor_ktp,
                province_id: +onboarding_temp_data.province_id!,
                province_name: onboarding_temp_data.province_name,
                city_id: +onboarding_temp_data.city_id!,
                city_name: onboarding_temp_data.city_name,
                district_id: +onboarding_temp_data.district_id!,
                district_name: onboarding_temp_data.district_name,
                subdistrict_id: +onboarding_temp_data.subdistrict_id!,
                subdistrict_name: onboarding_temp_data.subdistrict_name,
                address: onboarding_temp_data.address,
                nama_lengkap: onboarding_temp_data.nama_lengkap!,
                bank_account: splitBankAccount[0],
                bank_name: onboarding_temp_data.bank_name,
                bank_account_name: splitBankAccount[1],
                bank_name_id:
                  '' +
                  list_bank_name.find(
                    (p: MasterChannel) =>
                      p.name == onboarding_temp_data.bank_name,
                  )?.id!,
              },
              company: {
                ...data.company,
                bank_account: splitBankAccount[0],
                bank_name: onboarding_temp_data.bank_name,
                bank_account_name: splitBankAccount[1],
                bank_name_id:
                  '' +
                  list_bank_name.find(
                    (p: MasterChannel) =>
                      p.name == onboarding_temp_data.bank_name_id,
                  )?.id!,
              },
            });
            setStep(onboarding_temp_data.step ? onboarding_temp_data.step : 1);
          } else {

            setCompanyLogo(onboarding_temp_data.business_logo)
            setType(BusinessType.LEGAL_ENTITY);
            setData({
              ...data,
              company: {
                ...data.company,
                business_name: onboarding_temp_data.business_name,
                business_logo: onboarding_temp_data.business_logo,
                company_name: onboarding_temp_data.company_name,
                entity_detail_id: onboarding_temp_data.entity_detail_id,
                business_line_id: onboarding_temp_data.business_line_id,
                number_of_employees_id:
                  onboarding_temp_data.number_of_employees_id,
                transaction_size_monthly_id:
                  onboarding_temp_data.transaction_size_monthly_id,
                pic_role_id: onboarding_temp_data.pic_role_id,
                website: onboarding_temp_data.website!,
                pic_phone_number: onboarding_temp_data.pic_phone_number,
                akta_pendirian: onboarding_temp_data.akta_pendirian,
                nib_perusahaan: onboarding_temp_data.nib_perusahaan,
                identitas_pribadi_komisaris_direksi:
                  onboarding_temp_data.identitas_pribadi_komisaris_direksi,
                npwp_komisaris_direksi:
                  onboarding_temp_data.npwp_komisaris_direksi,
                surat_izin_operasional:
                  onboarding_temp_data.surat_izin_operasional,
                npwp_perusahaan: onboarding_temp_data.npwp_perusahaan,
                surat_kuasa: onboarding_temp_data.surat_kuasa,
                akta_perubahan: onboarding_temp_data.akta_perubahan,
                nomor_nib_tdp_siup: onboarding_temp_data.nomor_nib_tdp_siup,
                nomor_npwp_perusahaan:
                  onboarding_temp_data.nomor_npwp_perusahaan,
                nama_lengkap_komisaris: onboarding_temp_data.nama_lengkap_komisaris,
                nomor_nik_komisaris: onboarding_temp_data.nomor_nik_komisaris,
                province_id: +onboarding_temp_data.province_id!,
                province_name: onboarding_temp_data.province_name,
                city_id: +onboarding_temp_data.city_id!,
                city_name: onboarding_temp_data.city_name,
                district_id: +onboarding_temp_data.district_id!,
                district_name: onboarding_temp_data.district_name,
                subdistrict_id: +onboarding_temp_data.subdistrict_id!,
                subdistrict_name: onboarding_temp_data.subdistrict_name,
                address: onboarding_temp_data.address,
                business_staff_name: onboarding_temp_data.business_staff_name,
                technic_staff_name: onboarding_temp_data.technic_staff_name,
                finance_staff_name: onboarding_temp_data.finance_staff_name,
                business_staff_phone: onboarding_temp_data.business_staff_phone,
                technic_staff_phone: onboarding_temp_data.technic_staff_phone,
                finance_staff_phone: onboarding_temp_data.finance_staff_phone,
                business_staff_email: onboarding_temp_data.business_staff_email,
                technic_staff_email: onboarding_temp_data.technic_staff_email,
                finance_staff_email: onboarding_temp_data.finance_staff_email,
                bank_account: splitBankAccount[0],
                bank_account_name: splitBankAccount[1],
                bank_name: onboarding_temp_data.bank_name,
                bank_name_id: onboarding_temp_data.bank_name_id,
                // initial data
              },
              personal: {
                ...data.personal,
                bank_account: splitBankAccount[0],
                bank_account_name: splitBankAccount[1],
                bank_name: onboarding_temp_data.bank_name,
                bank_name_id: onboarding_temp_data.bank_name_id,
              },
            });
            setStep(onboarding_temp_data.step ? onboarding_temp_data.step : 1);
          }
        }
      }
    } catch (err: any) {
      toast({
        description: err.response?.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      // console.log(data)
      setLoading(false);
      setLastInputDataLoaded(true);
    }
  }

  async function getCityData() {
    setLoadingCity(true);
    try {
      const province_id =
        type === BusinessType.LEGAL_ENTITY
          ? data.company.province_id
          : data.personal.province_id;
      setListCity((await axios.get(`address/${province_id}`)).data);
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoadingCity(false);
      setCityDataLoaded(true);
    }
  }

  async function getDistrictData() {
    setLoadingDistrict(true);
    try {
      const province_id =
        type === BusinessType.LEGAL_ENTITY
          ? data.company.province_id
          : data.personal.province_id;
      const city_id =
        type === BusinessType.LEGAL_ENTITY
          ? data.company.city_id
          : data.personal.city_id;
      setListDistrict(
        (await axios.get(`/address/${province_id}/${city_id}`)).data,
      );
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoadingDistrict(false);
      setDistrictDataLoaded(true);
    }
  }

  async function getSubdistrictData() {
    setLoadingSubdistrict(true);
    try {
      const province_id =
        type === BusinessType.LEGAL_ENTITY
          ? data.company.province_id
          : data.personal.province_id;
      const city_id =
        type === BusinessType.LEGAL_ENTITY
          ? data.company.city_id
          : data.personal.city_id;
      const district_id =
        type === BusinessType.LEGAL_ENTITY
          ? data.company.district_id
          : data.personal.district_id;
      setListSubdistrict(
        (await axios.get(`/address/${province_id}/${city_id}/${district_id}`))
          .data,
      );
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoadingSubdistrict(false);
      setSubDistrictDataLoaded(true);
    }
  }

  async function uploadFile(
    file: any,
    _setLoading: (_: boolean) => void,
    notSecure: boolean = false,
  ) {
    _setLoading(true);
    try {
      if (file.type.includes("pdf") && step === 1) throw { response: { data: 'only accept jpg or jpeg or png format.' } };

      const form_data = new FormData();

      form_data.append('file', file);
      if (notSecure) {
        form_data.append('NotSecure', 'true');
      }

      const filename: string = (await axios.post('/upload', form_data, { headers: { 'Content-Type': 'multipart/form-data' } })).data;
      // console.log('filename...', filename);
      return filename;
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
      return;
    } finally {
      _setLoading(false);
    }
  }

  async function submitCompany() {
    setLoading(true);
    try {
      await axios.post('/onboarding-company', data.company);
      toast({
        description: 'Data berhasil disimpan.',
        ...defaultSuccessToastProps
      });
      if (temp_merchant?.type === MerchantType.PRODUCTION) {
        await axios.post('/switch-mode');
      }
      window.location.href = '/login';
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
    }
  }

  async function submitPersonal() {
    setLoading(true);
    try {
      await axios.post('/onboarding-personal', data.personal);
      toast({
        description: 'Data berhasil disimpan.',
        ...defaultSuccessToastProps
      });
      if (temp_merchant?.type === MerchantType.PRODUCTION) {
        await axios.post('/switch-mode');
      }
      window.location.href = '/login';
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
    }
  }

  async function savePersonal() {
    setLoading(true);
    try {
      data.personal.step = step;
      await axios.post('/onboarding-temp-data/personal', data.personal);
      toast({
        description: 'Data berhasil disimpan.',
        ...defaultSuccessToastProps
      });
      window.location.href = '/main';
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
    }
  }

  async function saveCompany() {
    setLoading(true);
    try {
      data.company.step = step;
      await axios.post('/onboarding-temp-data/company', data.company);
      toast({
        description: 'Data berhasil disimpan.',
        ...defaultSuccessToastProps
      });
      window.location.href = '/main';
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps
      });
    } finally {
      setLoading(false);
    }
  }

  async function submit() {
    const current_errors: { [key: string]: string } = {};

    if (!data.personal.bank_account || !data.company.bank_account) {
      current_errors['bank_account'] = 'Account Number can not be empty';
      setErrors(current_errors);
      return;
    }

    if (!data.personal.bank_account_name || !data.company.bank_account_name) {
      current_errors['bank_account_name'] = 'Bank account name can not be empty';
      setErrors(current_errors);
      return;
    }

    if (data.company.bank_account) {
      const validate = validateOnlyNumber(data.company.bank_account, 'bank_account')
      if (validate === 'error') {
        return;
      }
    }

    if (data.personal.bank_account) {
      const validate = validateOnlyNumber(data.personal.bank_account, 'bank_account')
      if (validate === 'error') {
        return;
      }
    }

    if (type === BusinessType.LEGAL_ENTITY) {
      submitCompany();
    } else {
      submitPersonal();
    }
  }

  function validatePhoneNumberChange(pic_phone_number: string, columnError: string) {
    if (pic_phone_number.length <= 5 || pic_phone_number[0] !== '0' || pic_phone_number[1] !== '8') {
      current_errors[columnError] =
        'Phone number must more than 5 character and start with 08';
      setErrors(current_errors);
      return 'error';
    } else if (pic_phone_number.match(/[^0-9]/)) {
      current_errors[columnError] =
        'Phone number only accept number and no spacing';
      setErrors(current_errors);
      return 'error';
    } else {
      setErrors({})
      return 'noerror';
    }
  }

  function validateOnlyNumber(text: string, columnError: string) {
    if (text.match(/[^0-9]/)) {
      current_errors[columnError] =
        'This input only accept number and no spacing';
      setErrors(current_errors);
      return 'error';
    } else {
      setErrors({})
      return 'noerror';
    }
  }

  function validateEmail(text: string, columnError: string) {
    if (!(String(text).toLowerCase().match(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/))) {
      current_errors[columnError] =
        'Please input a valid email adress';
      setErrors(current_errors);
      return 'error';
    } else {
      setErrors({})
      return 'noerror';
    }
  }

  function nextStep() {
    const current_errors: { [key: string]: string } = {};
    if (type === BusinessType.LEGAL_ENTITY) {
      switch (step) {
        case 0:
          if (!data.company.entity_detail_id) {
            current_errors['entity_detail_id'] = 'Entity type can not be empty';
            setErrors(current_errors);
            return;
          }
          break;
        case 1:
          if (!data.company.business_logo) {
            current_errors['business_logo'] = 'Business Logo can not be empty';
            setErrors(current_errors);
            toast({
              description: 'Business Logo can not be empty',
              ...defaultErrorToastProps
            });
            return;
          }
          if (!data.company.business_name) {
            current_errors['business_name'] = 'Business Name can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.company_name) {
            current_errors['company_name'] = 'Company Name can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.business_line_id) {
            current_errors['business_line_id'] =
              'Business Industy can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.number_of_employees_id) {
            current_errors['number_of_employees_id'] =
              'Number of Employees can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.transaction_size_monthly_id) {
            current_errors['transaction_size_monthly_id'] =
              'Transaction Size can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.pic_role_id) {
            current_errors['pic_role_id'] = 'Your Role can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.pic_phone_number) {
            current_errors['pic_phone_number'] =
              'Your Phone Number can not be empty';
            setErrors(current_errors);
            return;
          }
          if (data.company.pic_phone_number) {
            const validatePhone = validatePhoneNumberChange(data.company.pic_phone_number, 'pic_phone_number')
            if (validatePhone === 'error') {
              return;
            }
          }
          if (!data.company.province_id) {
            current_errors['province_id'] = 'Provinsi can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.province_name) {
            current_errors['province_name'] = 'Provinsi can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.city_id) {
            current_errors['city_id'] = 'Kota/Kabupaten can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.city_name) {
            current_errors['city_name'] = 'Kota/Kabupaten can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.district_id) {
            current_errors['district_id'] = 'Kecamatan can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.district_name) {
            current_errors['district_name'] = 'Kecamatan can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.subdistrict_id) {
            current_errors['subdistrict_id'] = 'Kelurahan can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.subdistrict_name) {
            current_errors['subdistrict_name'] = 'Kelurahan can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.address) {
            current_errors['address'] = 'Alamat can not be empty';
            setErrors(current_errors);
            return;
          }
          break;
        case 2:
          if (!data.company.business_staff_name) {
            current_errors['business_staff_name'] =
              'PIC Business Name can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.business_staff_phone) {
            current_errors['business_staff_phone'] =
              'PIC Business phone can not be empty';
            setErrors(current_errors);
            return;
          }
          if (data.company.business_staff_phone) {
            const validatePhone = validatePhoneNumberChange(data.company.business_staff_phone, 'business_staff_phone')
            if (validatePhone === 'error') {
              return;
            }
          }
          if (!data.company.business_staff_email) {
            current_errors['business_staff_email'] =
              'PIC Business email can not be empty';
            setErrors(current_errors);
            return;
          }
          if (data.company.business_staff_email) {
            const validate = validateEmail(data.company.business_staff_email, 'business_staff_email')
            if (validate === 'error') {
              return;
            }
          }
          if (!data.company.technic_staff_name) {
            current_errors['technic_staff_name'] =
              'PIC Technic Name can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.technic_staff_phone) {
            current_errors['technic_staff_phone'] =
              'PIC Technic phone can not be empty';
            setErrors(current_errors);
            return;
          }
          if (data.company.technic_staff_phone) {
            const validate = validatePhoneNumberChange(data.company.technic_staff_phone, 'technic_staff_phone')
            if (validate === 'error') {
              return;
            }
          }
          if (!data.company.technic_staff_email) {
            current_errors['technic_staff_email'] =
              'PIC Technic email can not be empty';
            setErrors(current_errors);
            return;
          }
          if (data.company.technic_staff_email) {
            const validate = validateEmail(data.company.technic_staff_email, 'technic_staff_email')
            if (validate === 'error') {
              return;
            }
          }
          if (!data.company.finance_staff_name) {
            current_errors['finance_staff_name'] =
              'PIC Finance Name can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.finance_staff_phone) {
            current_errors['finance_staff_phone'] =
              'PIC Finance phone can not be empty';
            setErrors(current_errors);
            return;
          }
          if (data.company.finance_staff_phone) {
            const validate = validatePhoneNumberChange(data.company.finance_staff_phone, 'finance_staff_phone')
            if (validate === 'error') {
              return;
            }
          }
          if (!data.company.finance_staff_email) {
            current_errors['finance_staff_email'] =
              'PIC Finance email can not be empty';
            setErrors(current_errors);
            return;
          }
          if (data.company.finance_staff_email) {
            const validate = validateEmail(data.company.finance_staff_email, 'finance_staff_email')
            if (validate === 'error') {
              return;
            }
          }
          break;
        case 3:
          if (!data.company.akta_pendirian) {
            current_errors['akta_pendirian'] =
              'Akta Pendirian can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.nib_perusahaan) {
            current_errors['nib_perusahaan'] =
              'NIB Perusahaan can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.identitas_pribadi_komisaris_direksi) {
            current_errors['identitas_pribadi_komisaris_direksi'] =
              'Identitas Pribadi Komisaris / Direksi can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.npwp_komisaris_direksi) {
            current_errors['npwp_komisaris_direksi'] =
              'NPWP Komisaris / Direksi can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.surat_izin_operasional) {
            current_errors['surat_izin_operasional'] =
              'Surat Izin Operasional can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.npwp_perusahaan) {
            current_errors['npwp_perusahaan'] =
              'NPWP Perusahaan can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.surat_kuasa) {
            current_errors['surat_kuasa'] = 'Surat Kuasa can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.nomor_nib_tdp_siup) {
            current_errors['nomor_nib_tdp_siup'] =
              'Nomor Nomor NIB/TDB/SIUP can not be empty';
            setErrors(current_errors);
            return;
          }
          if (data.company.nomor_nib_tdp_siup) {
            const validate = validateOnlyNumber(data.company.nomor_nib_tdp_siup, 'nomor_nib_tdp_siup')
            if (validate === 'error') {
              return;
            }
          }
          if (!data.company.nama_lengkap_komisaris) {
            current_errors['nama_lengkap_komisaris'] =
              'Nama Lengkap can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.nomor_nik_komisaris) {
            current_errors['nomor_nik_komisaris'] = 'NIK can not be empty';
            setErrors(current_errors);
            return;
          }
          if (data.company.nomor_nik_komisaris) {
            const validate = validateOnlyNumber(data.company.nomor_nik_komisaris, 'nomor_nik_komisaris')
            if (validate === 'error') {
              return;
            }
          }
          if (!data.company.nomor_npwp_perusahaan) {
            current_errors['nomor_npwp_perusahaan'] =
              'Nomor Pokok Wajib Pajak Perusahaan can not be empty';
            setErrors(current_errors);
            return;
          }
          if (data.company.nomor_npwp_perusahaan) {
            const validate = validateOnlyNumber(data.company.nomor_npwp_perusahaan, 'nomor_npwp_perusahaan')
            if (validate === 'error') {
              return;
            }
          }
          break;
        case 4:
          if (!data.company.bank_name) {
            current_errors['bank_name'] = 'Bank Name can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.company.bank_account) {
            current_errors['bank_account'] = 'Account Number can not be empty';
            setErrors(current_errors);
            return;
          }
          if (data.company.bank_account) {
            const validate = validateOnlyNumber(data.company.bank_account, 'bank_account')
            if (validate === 'error') {
              return;
            }
          }
          if (!data.company.bank_account_name) {
            current_errors['bank_account_name'] = 'Bank Account Number can not be empty';
            setErrors(current_errors);
            return;
          }
          break;
      }
    } else {
      switch (step) {
        case 1:
          if (!data.personal.business_logo) {
            current_errors['business_logo'] = 'Business Logo can not be empty';
            setErrors(current_errors);
            toast({
              description: 'Business Logo can not be empty',
              ...defaultErrorToastProps
            });
            return;
          }
          if (!data.personal.business_name) {
            current_errors['business_name'] = 'Business Name can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.personal.business_line_id) {
            current_errors['business_line_id'] =
              'Business Industy can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.personal.number_of_employees_id) {
            current_errors['number_of_employees_id'] =
              'Number of Employees can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.personal.transaction_size_monthly_id) {
            current_errors['transaction_size_monthly_id'] =
              'Transaction Size can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.personal.pic_role_id) {
            current_errors['pic_role_id'] = 'Your Role can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.personal.pic_phone_number) {
            current_errors['pic_phone_number'] =
              'Your Phone Number can not be empty';
            setErrors(current_errors);
            return;
          }

          if (data.personal.pic_phone_number) {
            const validatePhone = validatePhoneNumberChange(data.personal.pic_phone_number, 'pic_phone_number')
            if (validatePhone === 'error') {
              return;
            }
          }

          if (!data.personal.province_id) {
            current_errors['province_id'] = 'Provinsi can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.personal.province_name) {
            current_errors['province_name'] = 'Provinsi can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.personal.city_id) {
            current_errors['city_id'] = 'Kota/Kabupaten can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.personal.city_name) {
            current_errors['city_name'] = 'Kota/Kabupaten can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.personal.district_id) {
            current_errors['district_id'] = 'Kecamatan can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.personal.district_name) {
            current_errors['district_name'] = 'Kecamatan can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.personal.subdistrict_id) {
            current_errors['subdistrict_id'] = 'Kelurahan can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.personal.subdistrict_name) {
            current_errors['subdistrict_name'] = 'Kelurahan can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.personal.address) {
            current_errors['address'] = 'Alamat can not be empty';
            setErrors(current_errors);
            return;
          }
          break;
        case 2:
          if (!data.personal.ktp) {
            current_errors['ktp'] = 'Foto KTP can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.personal.nama_lengkap) {
            current_errors['nama_lengkap'] = 'Nama Lengkap can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.personal.nomor_ktp) {
            current_errors['nomor_ktp'] = 'Nomor KTP can not be empty';
            setErrors(current_errors);
            return;
          }
          if (data.personal.nomor_ktp) {
            const validate = validateOnlyNumber(data.personal.nomor_ktp, 'nomor_ktp')
            if (validate === 'error') {
              return;
            }
          }
          if (!data.personal.npwp) {
            current_errors['npwp'] = 'NPWP can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.personal.nomor_npwp) {
            current_errors['nomor_npwp'] =
              'Nomor Pokok Wajib Pajak can not be empty';
            setErrors(current_errors);
            return;
          }
          if (data.personal.nomor_npwp) {
            const validate = validateOnlyNumber(data.personal.nomor_npwp, 'nomor_npwp')
            if (validate === 'error') {
              return;
            }
          }
          if (!data.personal.ktp_selfie) {
            current_errors['ktp_selfie'] = 'Selfie with KTP can not be empty';
            setErrors(current_errors);
            return;
          }
          break;
        case 3:
          if (!data.personal.bank_name) {
            current_errors['bank_name'] = 'Bank Name can not be empty';
            setErrors(current_errors);
            return;
          }
          if (!data.personal.bank_account) {
            current_errors['bank_account'] = 'Account Number can not be empty';
            setErrors(current_errors);
            return;
          }
          if (data.personal.bank_account) {
            const validate = validateOnlyNumber(data.personal.bank_account, 'bank_account')
            if (validate === 'error') {
              return;
            }
          }
          if (!data.personal.bank_account_name) {
            current_errors['bank_account_name'] = 'Bank Account Number can not be empty';
            setErrors(current_errors);
            return;
          }
          break;
      }
    }
    setErrors({});
    setStep(step + 1);
  }

  useEffect(() => {
    init();
  }, []);

  useEffect(() => {
    getLastInputData();
    // console.log(data)
  }, [list_pic_role]);

  useEffect(() => {
    if (!data.company.province_id && !data.personal.province_id) {
      return;
    }
    getCityData();
  }, [data.company.province_id, data.personal.province_id]);

  useEffect(() => {
    if (!data.company.city_id && !data.personal.city_id) {
      return;
    }
    getDistrictData();
  }, [data.company.city_id, data.personal.city_id]);

  useEffect(() => {
    if (!data.company.district_id && !data.personal.district_id) {
      return;
    }
    getSubdistrictData();
  }, [data.company.district_id, data.personal.district_id]);

  return (
    <StaticSideBackground>
      {
        <Flex w={'100%'} direction={'column'} align={'center'} p={'5%'}>
          <TabWithStep step={step} onStepChange={setStep} w={'400px'}>
            {/* company : Step 1 / personal : Step 1 */}
            <Flex w={'400px'} direction={'column'} gap={'24px'}>
              <Text fontSize={'20px'} fontWeight={700}>
                What is your Business Type?
              </Text>
              <XForm
                label_color="#2394E5"
                forms={[
                  {
                    key: 'entity_type',
                    error: errors['entity_type'],
                    placeholder: 'Select one',
                    type: 'radio-tick',
                    options: [
                      {
                        label: 'Legal Entity',
                        value: BusinessType.LEGAL_ENTITY,
                        adds: {
                          icon: '/icons/icon-briefcase.svg',
                        },
                      },
                      {
                        label: 'Personal',
                        value: BusinessType.PERSONAL,
                        adds: {
                          icon: '/icons/icon-profile.svg',
                        },
                      },
                    ],
                    value: type,
                    onChange(merchant_detail_type: BusinessType) {
                      setType(merchant_detail_type);
                    },
                    disabled: lockStep1,
                  },
                  {
                    label: 'Please choose your entity Type',
                    key: 'entity_detail_id',
                    error: errors['entity_detail_id'],
                    required: true,
                    placeholder: 'Please choose your entity Type',
                    type: 'dropdown',
                    hide: type === BusinessType.PERSONAL,
                    options: convertToOptionsx(list_entity_detail),
                    value: data.company.entity_detail_id,
                    onChange(entity_detail_id: any) {
                      setData({
                        ...data,
                        company: {
                          ...data.company,
                          entity_detail_id,
                        },
                      });
                    },
                    disabled: lockStep1,
                  },
                ]}
              />
            </Flex>
            {/* company : Step 2 / personal : step 2 */}
            {type === BusinessType.LEGAL_ENTITY ? (
              <>
                <Flex w={'80%'} direction={'column'} gap={'24px'}>
                  <Text alignSelf={'center'} fontSize={'20px'} fontWeight={700}>
                    Your Business Detail
                  </Text>
                  <Flex gap={'24px'}>
                    <XForm
                      label_color="#2394E5"
                      forms={[
                        {
                          label: 'Business Logo',

                          hint: 'Must be at least 300x300 px, smaller than 10 MB and jpg or jpeg or png format.',
                          key: 'business_logo',
                          image: companyLogo,
                          defaultImage: '/icons/icon-merchant.svg',
                          error: errors['business_logo'],
                          placeholder: 'Business Logo',
                          required: true,
                          type: 'custom-file',
                          accept: 'image/png, image/gif, image/jpeg',
                          loading: loading_businessLogo,
                          value: data.company.business_logo,
                          async onChange(file: any) {
                            if (!file) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  business_logo: '',
                                },
                              });
                              setCompanyLogo('');
                              return;
                            }
                            const business_logo: string = (await uploadFile(
                              file,
                              setLoadingBusinessLogo,
                              true,
                            ))!;
                            setCompanyLogo(business_logo)
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                business_logo,
                              },
                            });
                          },
                        },
                        {
                          label: 'Business Name',

                          key: 'business_name',
                          error: errors['business_name'],
                          placeholder: 'Business Name',
                          required: true,
                          disabled: true,
                          type: 'text',
                          value: data.company.business_name,
                          // onChange(business_name: string) {
                          //   setData({
                          //     ...data,
                          //     company: {
                          //       ...data.company,
                          //       business_name,
                          //     },
                          //   });
                          // },
                        },
                        {
                          label: 'Company Name',

                          key: 'company_name',
                          error: errors['company_name'],
                          placeholder: 'Company Name',
                          required: true,
                          type: 'text',
                          value: data.company.company_name,
                          onChange(company_name: string) {
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                company_name,
                              },
                            });
                          },
                        },
                        {
                          label: 'Which industry your business in Company?',

                          key: 'business_line_id',
                          error: errors['business_line_id'],
                          placeholder: 'Select one',
                          required: true,
                          type: 'dropdown',
                          options: convertToOptionsx(list_business_line),
                          value: data.company.business_line_id,
                          onChange(business_line_id: any) {
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                business_line_id,
                              },
                            });
                          },
                        },
                        {
                          label: 'How many employees are there in your company?',

                          key: 'number_of_employees_id',
                          error: errors['number_of_employees_id'],
                          placeholder:
                            'How many employees are there in your company?',
                          required: true,
                          type: 'radio-tick',
                          options: convertToOptionsx(list_number_of_employees),
                          value: data.company.number_of_employees_id,
                          onChange(number_of_employees_id: any) {
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                number_of_employees_id,
                              },
                            });
                          },
                        },
                      ]}
                    />
                    <XForm
                      label_color="#2394E5"
                      forms={[
                        {
                          label:
                            'What is your avarage transaction size per Month?',

                          key: 'transaction_size_monthly_id',
                          error: errors['transaction_size_monthly_id'],
                          placeholder:
                            'What is your avarage transaction size per Month?',
                          required: true,
                          type: 'radio-tick',
                          options: convertToOptionsx(
                            list_transaction_size_monthly.slice(0, 2),
                          ),
                          value: data.company.transaction_size_monthly_id,
                          onChange(transaction_size_monthly_id: any) {
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                transaction_size_monthly_id,
                              },
                            });
                          },
                        },
                        {
                          key: 'transaction_size_monthly_id',
                          error: errors['transaction_size_monthly_id'],
                          type: 'radio-tick',
                          continue: true,
                          options: convertToOptionsx(
                            list_transaction_size_monthly.slice(2, 4),
                          ),
                          value: data.company.transaction_size_monthly_id,
                          onChange(transaction_size_monthly_id: any) {
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                transaction_size_monthly_id,
                              },
                            });
                          },
                        },
                        {
                          label: 'Your Website (Opsional)',
                          key: 'website',
                          error: errors['website'],
                          placeholder: 'Your Website (Opsional)',
                          type: 'text',
                          value: data.company.website,
                          onChange(website: string) {
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                website,
                              },
                            });
                          },
                        },
                        {
                          label: 'What is your role?',

                          key: 'pic_role_id',
                          error: errors['pic_role_id'],
                          placeholder: 'Select one',
                          required: true,
                          type: 'dropdown',
                          options: convertToOptionsx(list_pic_role),
                          value: data.company.pic_role_id,
                          onChange(pic_role_id: any) {
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                pic_role_id,
                              },
                            });
                          },
                        },
                        {
                          label: 'Please enter your mobile number',

                          key: 'pic_phone_number',
                          error: errors['pic_phone_number'],
                          placeholder: 'Please enter your mobile number',
                          required: true,
                          type: 'text',
                          value: data.company.pic_phone_number,
                          onChange(pic_phone_number: string) {
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                pic_phone_number: pic_phone_number,
                              },
                            });
                            validatePhoneNumberChange(pic_phone_number, 'pic_phone_number')
                          },
                        },
                      ]}
                    />
                  </Flex>
                  <br />
                  <Divider color={'#DBD7D7'} />
                  <Text
                    alignSelf={'center'}
                    fontSize={'20px'}
                    fontWeight={700}
                    mt={'48px'}
                  >
                    Your Business Address
                  </Text>
                  <Flex gap={'24px'}>
                    <XForm
                      label_color="#2394E5"
                      forms={[
                        {
                          label: 'Provinsi',

                          key: 'province_id',
                          error: errors['province_id'],
                          placeholder: 'Pilih',
                          required: true,
                          type: 'dropdown',
                          loading: loading_province,
                          options: list_province.map((p: DataProvinsi) => ({
                            label: p.value,
                            value: p.id,
                          })),
                          value: data.company.province_id,
                          onChange(province_id: any) {
                            const province_name = list_province.find(
                              (p: DataProvinsi) => p.id == province_id,
                            )?.value;
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                province_id,
                                province_name,
                              },
                            });
                          },
                        },
                        {
                          label: 'Kota/Kabupaten',

                          key: 'city_id',
                          error: errors['city_id'],
                          placeholder: 'Pilih',
                          required: true,
                          type: 'dropdown',
                          loading: loading_city,
                          options: list_city.map((p: DataKotaKab) => ({
                            label: p.value,
                            value: p.id,
                          })),
                          value: data.company.city_id,
                          onChange(city_id: any) {
                            const city_name = list_city.find(
                              (p: DataKotaKab) => p.id == city_id,
                            )?.value;
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                city_id,
                                city_name,
                              },
                            });
                          },
                        },
                      ]}
                    />
                    <XForm
                      label_color="#2394E5"
                      forms={[
                        {
                          label: 'Kecamatan',

                          key: 'district_id',
                          error: errors['district_id'],
                          placeholder: 'Pilih',
                          required: true,
                          type: 'dropdown',
                          loading: loading_district,
                          options: list_district.map((p: DataKecamatan) => ({
                            label: p.value,
                            value: p.id,
                          })),
                          value: data.company.district_id,
                          onChange(district_id: any) {
                            const district_name = list_district.find(
                              (p: DataKecamatan) => p.id == district_id,
                            )?.value;
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                district_id,
                                district_name,
                              },
                            });
                          },
                        },
                        {
                          label: 'Kelurahan',

                          key: 'subdistrict_id',
                          error: errors['subdistrict_id'],
                          placeholder: 'Pilih',
                          required: true,
                          type: 'dropdown',
                          loading: loading_subdistrict,
                          options: list_subdistrict.map((p: DataKelurahan) => ({
                            label: p.value,
                            value: p.id,
                          })),
                          value: data.company.subdistrict_id,
                          onChange(subdistrict_id: any) {
                            const subdistrict_name = list_subdistrict.find(
                              (p: DataKelurahan) => p.id == subdistrict_id,
                            )?.value;
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                subdistrict_id,
                                subdistrict_name,
                              },
                            });
                          },
                        },
                      ]}
                    />
                  </Flex>
                  <Flex mb={'120px'}>
                    <XForm
                      label_color="#2394E5"
                      forms={[
                        {
                          label: 'Alamat',

                          key: 'address',
                          error: errors['address'],
                          placeholder: 'Alamat',
                          required: true,
                          type: 'textarea',
                          value: data.company.address,
                          onChange(address: any) {
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                address,
                              },
                            });
                          },
                        },
                      ]}
                    />
                  </Flex>
                </Flex>
              </>
            ) : (
              <>
                <Flex w={'80%'} direction={'column'} gap={'24px'}>
                  <Text alignSelf={'center'} fontSize={'20px'} fontWeight={700}>
                    Your Business Detail
                  </Text>
                  <Flex gap={'24px'}>
                    <XForm
                      label_color="#2394E5"
                      forms={[
                        {
                          label: 'Business Logo',

                          hint: 'Must be at least 300x300 px, smaller than 10 MB and jpg or jpeg or png format.',
                          key: 'business_logo',
                          image: companyLogo,
                          defaultImage: '/icons/icon-merchant.svg',
                          error: errors['business_logo'],
                          placeholder: 'Business Logo',
                          required: true,
                          type: 'custom-file',
                          accept: 'image/png, image/gif, image/jpeg',
                          loading: loading_businessLogo,
                          value: data.personal.business_logo,
                          async onChange(file: any) {
                            if (!file) {
                              setData({
                                ...data,
                                personal: {
                                  ...data.personal,
                                  business_logo: '',
                                },
                              });
                              setCompanyLogo('');
                              return;
                            }
                            const business_logo: string = (await uploadFile(
                              file,
                              setLoadingBusinessLogo,
                              true,
                            ))!;
                            setCompanyLogo(business_logo)
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                business_logo,
                              },
                            });
                          },
                        },
                        {
                          label: 'Business Name',

                          key: 'business_name',
                          error: errors['business_name'],
                          placeholder: 'Business Name',
                          required: true,
                          disabled: true,
                          type: 'text',
                          value: data.personal.business_name,
                          // onChange(business_name: string) {
                          //   setData({
                          //     ...data,
                          //     personal: {
                          //       ...data.personal,
                          //       business_name,
                          //     },
                          //   });
                          // },
                        },
                        {
                          label: 'Which industry your business in?',

                          key: 'business_line_id',
                          error: errors['business_line_id'],
                          placeholder: 'Select one',
                          required: true,
                          type: 'dropdown',
                          options: convertToOptionsx(list_business_line),
                          value: data.personal.business_line_id,
                          onChange(business_line_id: any) {
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                business_line_id,
                              },
                            });
                          },
                        },
                        {
                          label: 'How many employees are there in your company?',

                          key: 'number_of_employees_id',
                          error: errors['number_of_employees_id'],
                          placeholder:
                            'How many employees are there in your company?',
                          required: true,
                          type: 'radio-tick',
                          options: convertToOptionsx(list_number_of_employees),
                          value: data.personal.number_of_employees_id,
                          onChange(number_of_employees_id: any) {
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                number_of_employees_id,
                              },
                            });
                          },
                        },
                      ]}
                    />
                    <XForm
                      label_color="#2394E5"
                      forms={[
                        {
                          label:
                            'What is your avarage transaction size per Month?',

                          key: 'transaction_size_monthly_id',
                          error: errors['transaction_size_monthly_id'],
                          placeholder:
                            'What is your avarage transaction size per Month?',
                          required: true,
                          type: 'radio-tick',
                          options: convertToOptionsx(
                            list_transaction_size_monthly.slice(0, 2),
                          ),
                          value: data.personal.transaction_size_monthly_id,
                          onChange(transaction_size_monthly_id: any) {
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                transaction_size_monthly_id,
                              },
                            });
                          },
                        },
                        {
                          key: 'transaction_size_monthly_id',
                          error: errors['transaction_size_monthly_id'],
                          type: 'radio-tick',
                          continue: true,
                          options: convertToOptionsx(
                            list_transaction_size_monthly.slice(2, 4),
                          ),
                          value: data.personal.transaction_size_monthly_id,
                          onChange(transaction_size_monthly_id: any) {
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                transaction_size_monthly_id,
                              },
                            });
                          },
                        },
                        {
                          label: 'Your Website (Opsional)',
                          key: 'website',
                          error: errors['website'],
                          placeholder: 'Your Website (Opsional)',
                          type: 'text',
                          value: data.personal.website,
                          onChange(website: string) {
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                website,
                              },
                            });
                          },
                        },
                        {
                          label: 'What is your role?',

                          key: 'pic_role_id',
                          error: errors['pic_role_id'],
                          placeholder: 'Select one',
                          required: true,
                          type: 'dropdown',
                          options: convertToOptionsx(list_pic_role),
                          value: data.personal.pic_role_id,
                          onChange(pic_role_id: any) {
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                pic_role_id,
                              },
                            });
                          },
                        },
                        {
                          label: 'Please enter your mobile number',

                          key: 'pic_phone_number',
                          error: errors['pic_phone_number'],
                          placeholder: 'Please enter your mobile number',
                          required: true,
                          type: 'text',
                          value: data.personal.pic_phone_number,
                          onChange(pic_phone_number: string) {
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                pic_phone_number: pic_phone_number,
                              },
                            });
                            validatePhoneNumberChange(pic_phone_number, 'pic_phone_number')
                          },
                        },
                      ]}
                    />
                  </Flex>
                  <Divider color={'#DBD7D7'} />
                  <Text alignSelf={'center'} fontSize={'20px'} fontWeight={700}>
                    Your Business Address
                  </Text>
                  <Flex gap={'24px'}>
                    <XForm
                      label_color="#2394E5"
                      forms={[
                        {
                          label: 'Provinsi',

                          key: 'province_id',
                          error: errors['province_id'],
                          placeholder: 'Pilih',
                          required: true,
                          type: 'dropdown',
                          loading: loading_province,
                          options: list_province.map((p: DataProvinsi) => ({
                            label: p.value,
                            value: p.id,
                          })),
                          value: data.personal.province_id,
                          onChange(province_id: any) {
                            const province_name = list_province.find(
                              (p: DataProvinsi) => p.id == province_id,
                            )?.value;
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                province_id,
                                province_name,
                              },
                            });
                          },
                        },
                        {
                          label: 'Kota/Kabupaten',

                          key: 'city_id',
                          error: errors['city_id'],
                          placeholder: 'Pilih',
                          required: true,
                          type: 'dropdown',
                          loading: loading_city,
                          options: list_city.map((p: DataKotaKab) => ({
                            label: p.value,
                            value: p.id,
                          })),
                          value: data.personal.city_id,
                          onChange(city_id: any) {
                            const city_name = list_city.find(
                              (p: DataKotaKab) => p.id == city_id,
                            )?.value;
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                city_id,
                                city_name,
                              },
                            });
                          },
                        },
                      ]}
                    />
                    <XForm
                      label_color="#2394E5"
                      forms={[
                        {
                          label: 'Kecamatan',

                          key: 'district_id',
                          error: errors['district_id'],
                          placeholder: 'Pilih',
                          required: true,
                          type: 'dropdown',
                          loading: loading_district,
                          options: list_district.map((p: DataKecamatan) => ({
                            label: p.value,
                            value: p.id,
                          })),
                          value: data.personal.district_id,
                          onChange(district_id: any) {
                            const district_name = list_district.find(
                              (p: DataKecamatan) => p.id == district_id,
                            )?.value;
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                district_id,
                                district_name,
                              },
                            });
                          },
                        },
                        {
                          label: 'Kelurahan',

                          key: 'subdistrict_id',
                          error: errors['subdistrict_id'],
                          placeholder: 'Pilih',
                          required: true,
                          type: 'dropdown',
                          loading: loading_subdistrict,
                          options: list_subdistrict.map((p: DataKelurahan) => ({
                            label: p.value,
                            value: p.id,
                          })),
                          value: data.personal.subdistrict_id,
                          onChange(subdistrict_id: any) {
                            const subdistrict_name = list_subdistrict.find(
                              (p: DataKelurahan) => p.id == subdistrict_id,
                            )?.value;
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                subdistrict_id,
                                subdistrict_name,
                              },
                            });
                          },
                        },
                      ]}
                    />
                  </Flex>
                  <Flex mb={'120px'}>
                    <XForm
                      label_color="#2394E5"
                      forms={[
                        {
                          label: 'Alamat',

                          key: 'address',
                          error: errors['address'],
                          placeholder: 'Alamat',
                          required: true,
                          type: 'textarea',
                          value: data.personal.address,
                          onChange(address: any) {
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                address,
                              },
                            });
                          },
                        },
                      ]}
                    />
                  </Flex>
                </Flex>
              </>
            )}
            {/* company : Step 3 */}
            {type === BusinessType.LEGAL_ENTITY ? (
              <>
                <Flex w={'80%'} direction={'column'} gap={'24px'}>
                  <Text alignSelf={'center'} fontSize={'20px'} fontWeight={700}>
                    Your PIC Data
                  </Text>
                  <Flex gap={'24px'}>
                    <Flex flexDirection={'column'} w={'100%'}>
                      <Text mb={5} color={'#666060'} fontWeight={800}>
                        PIC Business
                      </Text>
                      <XForm
                        label_color="#2394E5"
                        forms={[
                          {
                            label: 'Name',

                            key: 'business_staff_name',
                            error: errors['business_staff_name'],
                            placeholder: 'Name',
                            required: true,
                            type: 'text',
                            value: data.company.business_staff_name,
                            onChange(business_staff_name: string) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  business_staff_name,
                                },
                              });
                            },
                          },
                          {
                            label: 'Mobile Number',

                            key: 'business_staff_phone',
                            error: errors['business_staff_phone'],
                            placeholder: 'Mobile Number',
                            required: true,
                            type: 'text',
                            value: data.company.business_staff_phone,
                            onChange(business_staff_phone: string) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  business_staff_phone: business_staff_phone,
                                },
                              });
                              validatePhoneNumberChange(business_staff_phone, 'business_staff_phone')
                            },
                          },
                          {
                            label: 'Email',

                            key: 'business_staff_email',
                            error: errors['business_staff_email'],
                            placeholder: 'Email',
                            required: true,
                            type: 'text',
                            value: data.company.business_staff_email,
                            onChange(business_staff_email: string) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  business_staff_email,
                                },
                              });
                              validateEmail(business_staff_email, 'business_staff_email')
                            },
                          },
                        ]}
                      />
                    </Flex>
                    <Flex flexDirection={'column'} w={'100%'}>
                      <Text mb={5} color={'#666060'} fontWeight={800}>
                        PIC Technic
                      </Text>
                      <XForm
                        label_color="#2394E5"
                        forms={[
                          {
                            label: 'Name',

                            required: true,
                            key: 'technic_staff_name',
                            error: errors['technic_staff_name'],
                            placeholder: 'Name',
                            type: 'text',
                            value: data.company.technic_staff_name,
                            onChange(technic_staff_name: string) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  technic_staff_name,
                                },
                              });
                            },
                          },
                          {
                            label: 'Mobile Number',

                            key: 'technic_staff_phone',
                            error: errors['technic_staff_phone'],
                            placeholder: 'Mobile Number',
                            required: true,
                            type: 'text',
                            value: data.company.technic_staff_phone,
                            onChange(technic_staff_phone: string) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  technic_staff_phone: technic_staff_phone,
                                },
                              });
                              validatePhoneNumberChange(technic_staff_phone, 'technic_staff_phone')
                            },
                          },
                          {
                            label: 'Email',

                            key: 'technic_staff_email',
                            error: errors['technic_staff_email'],
                            placeholder: 'Email',
                            required: true,
                            type: 'text',
                            value: data.company.technic_staff_email,
                            onChange(technic_staff_email: string) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  technic_staff_email,
                                },
                              });
                              validateEmail(technic_staff_email, 'technic_staff_email')
                            },
                          },
                        ]}
                      />
                    </Flex>
                  </Flex>
                  <Divider color={'#DBD7D7'} />
                  <Flex gap={'24px'}>
                    <Flex flexDirection={'column'} w={'100%'}>
                      <Text mb={5} color={'#666060'} fontWeight={800}>
                        PIC Finance
                      </Text>
                      <XForm
                        label_color="#2394E5"
                        forms={[
                          {
                            label: 'Name',

                            key: 'finance_staff_name',
                            error: errors['finance_staff_name'],
                            placeholder: 'Name',
                            required: true,
                            type: 'text',
                            value: data.company.finance_staff_name,
                            onChange(finance_staff_name: string) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  finance_staff_name,
                                },
                              });
                            },
                          },
                          {
                            label: 'Mobile Number',

                            key: 'finance_staff_phone',
                            error: errors['finance_staff_phone'],
                            placeholder: 'Mobile Number',
                            required: true,
                            type: 'text',
                            value: data.company.finance_staff_phone,
                            onChange(finance_staff_phone: string) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  finance_staff_phone: finance_staff_phone,
                                },
                              });
                              validatePhoneNumberChange(finance_staff_phone, 'finance_staff_phone')
                            },
                          },
                          {
                            label: 'Email',

                            key: 'finance_staff_email',
                            error: errors['finance_staff_email'],
                            placeholder: 'Email',
                            required: true,
                            type: 'text',
                            value: data.company.finance_staff_email,
                            onChange(finance_staff_email: string) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  finance_staff_email,
                                },
                              });
                              validateEmail(finance_staff_email, 'finance_staff_email')
                            },
                          },
                        ]}
                      />
                      <br />
                      <br />
                    </Flex>
                  </Flex>
                </Flex>
              </>
            ) : undefined}
            {/* company : Step 4 / personal : step 3 / Business Document */}
            {type === BusinessType.LEGAL_ENTITY ? (
              <>
                <Flex w={'80%'} direction={'column'} gap={'24px'}>
                  <Text alignSelf={'center'} fontSize={'20px'} fontWeight={700}>
                    Your Business Documents
                  </Text>
                  <Flex gap={'24px'}>
                    <XForm
                      label_color="#2394E5"
                      forms={[
                        {
                          label: 'Akta Pendirian',

                          hint: 'Must be smaller than 10 MB and only accept pdf, jpg or jpeg or png.',
                          key: 'akta_pendirian',
                          error: errors['akta_pendirian'],
                          placeholder: 'Akta Pendirian',
                          required: true,
                          type: 'file',
                          accept: 'application/pdf',
                          loading: loading_akta_pendirian,
                          value: data.company.akta_pendirian,
                          async onChange(file: any) {
                            if (!file) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  akta_pendirian: '',
                                },
                              });
                              return;
                            }
                            const akta_pendirian: string = (await uploadFile(
                              file,
                              setLoadingAktaPendirian,
                            ))!;
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                akta_pendirian,
                              },
                            });
                          },
                        },
                        {
                          label: 'NIB Perusahaan',

                          hint: 'Must be smaller than 10 MB and only accept pdf, jpg or jpeg or png.',
                          key: 'nib_perusahaan',
                          error: errors['nib_perusahaan'],
                          placeholder: 'NIB Perusahaan',
                          required: true,
                          type: 'file',
                          accept: 'application/pdf',
                          loading: loading_nib_perusahaan,
                          value: data.company.nib_perusahaan,
                          async onChange(file: any) {
                            if (!file) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  nib_perusahaan: '',
                                },
                              });
                              return;
                            }
                            const nib_perusahaan: string = (await uploadFile(
                              file,
                              setLoadingNibPerusahaan,
                            ))!;
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                nib_perusahaan,
                              },
                            });
                          },
                        },
                        {
                          label: 'Nomor NIB/TDB/SIUP',

                          key: 'nomor_nib_tdp_siup',
                          error: errors['nomor_nib_tdp_siup'],
                          placeholder: 'Nomor NIB/TDB/SIUP',
                          required: true,
                          type: 'text',
                          value: data.company.nomor_nib_tdp_siup,
                          onChange(nomor_nib_tdp_siup: string) {
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                nomor_nib_tdp_siup,
                              },
                            });
                            validateOnlyNumber(nomor_nib_tdp_siup, 'nomor_nib_tdp_siup')
                          },
                        },
                        {
                          label: 'Identitas Pribadi Komisaris / Direksi',

                          hint: 'Must be smaller than 10 MB and only accept pdf, jpg or jpeg or png.',
                          key: 'identitas_pribadi_komisaris_direksi',
                          error: errors['identitas_pribadi_komisaris_direksi'],
                          placeholder: 'Identitas Pribadi Komisaris / Direksi',
                          required: true,
                          type: 'file',
                          accept: 'application/pdf',
                          loading: loading_identitas_pribadi_komisaris_direksi,
                          value: data.company.identitas_pribadi_komisaris_direksi,
                          async onChange(file: any) {
                            if (!file) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  identitas_pribadi_komisaris_direksi: '',
                                },
                              });
                              return;
                            }
                            const identitas_pribadi_komisaris_direksi: string =
                              (await uploadFile(
                                file,
                                setLoadingIdentitasPribadiKomisarisDireksi,
                              ))!;
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                identitas_pribadi_komisaris_direksi,
                              },
                            });
                          },
                        },
                        {
                          label: 'Nama Lengkap',

                          key: 'nama_lengkap_komisaris',
                          error: errors['nama_lengkap_komisaris'],
                          placeholder: 'Nama Lengkap',
                          required: true,
                          type: 'text',
                          value: data.company.nama_lengkap_komisaris,
                          onChange(nama_lengkap_komisaris: string) {
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                nama_lengkap_komisaris,
                              },
                            });
                          },
                        },
                        {
                          label: 'NIK',

                          key: 'nomor_nik_komisaris',
                          error: errors['nomor_nik_komisaris'],
                          placeholder: 'NIK',
                          required: true,
                          type: 'text',
                          maxLength: 16,
                          value: data.company.nomor_nik_komisaris,
                          onChange(nomor_nik_komisaris: string) {
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                nomor_nik_komisaris,
                              },
                            });
                            validateOnlyNumber(nomor_nik_komisaris, 'nomor_nik_komisaris')
                          },
                        },
                        {
                          label: 'NPWP Komisaris / Direksi',

                          hint: 'Must be smaller than 10 MB and only accept pdf, jpg or jpeg or png.',
                          key: 'npwp_komisaris_direksi',
                          error: errors['npwp_komisaris_direksi'],
                          placeholder: 'NPWP Komisaris / Direksi',
                          required: true,
                          type: 'file',
                          accept: 'application/pdf',
                          loading: loading_npwp_komisaris_direksi,
                          value: data.company.npwp_komisaris_direksi,
                          async onChange(file: any) {
                            if (!file) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  npwp_komisaris_direksi: '',
                                },
                              });
                              return;
                            }
                            const npwp_komisaris_direksi: string =
                              (await uploadFile(
                                file,
                                setLoadingNpwpKomisarisDireksi,
                              ))!;
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                npwp_komisaris_direksi,
                              },
                            });
                          },
                        },
                      ]}
                    />
                    <XForm
                      label_color="#2394E5"
                      forms={[
                        {
                          label: 'Surat Izin Operasional',

                          hint: 'Must be smaller than 10 MB and only accept pdf, jpg or jpeg or png.',
                          key: 'surat_izin_operasional',
                          error: errors['surat_izin_operasional'],
                          placeholder: 'Surat Izin Operasional',
                          required: true,
                          type: 'file',
                          accept: 'application/pdf',
                          loading: loading_surat_izin_operasional,
                          value: data.company.surat_izin_operasional,
                          async onChange(file: any) {
                            if (!file) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  surat_izin_operasional: '',
                                },
                              });
                              return;
                            }
                            const surat_izin_operasional: string =
                              (await uploadFile(
                                file,
                                setLoadingSuratIzinOperasional,
                              ))!;
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                surat_izin_operasional,
                              },
                            });
                          },
                        },
                        {
                          label: 'NPWP Perusahaan',

                          hint: 'Must be smaller than 10 MB and only accept pdf, jpg or jpeg or png.',
                          key: 'npwp_perusahaan',
                          error: errors['npwp_perusahaan'],
                          placeholder: 'NPWP Perusahaan',
                          required: true,
                          type: 'file',
                          accept: 'application/pdf',
                          loading: loading_npwp_perusahaan,
                          value: data.company.npwp_perusahaan,
                          async onChange(file: any) {
                            if (!file) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  npwp_perusahaan: '',
                                },
                              });
                              return;
                            }
                            const npwp_perusahaan: string = (await uploadFile(
                              file,
                              setLoadingNpwpPerusahaan,
                            ))!;
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                npwp_perusahaan,
                              },
                            });
                          },
                        },
                        {
                          label: 'Nomor Pokok Wajib Pajak Perusahaan',

                          key: 'nomor_npwp_perusahaan',
                          error: errors['nomor_npwp_perusahaan'],
                          placeholder: 'Nomor Pokok Wajib Pajak Perusahaan',
                          required: true,
                          type: 'text',
                          maxLength: 15,
                          value: data.company.nomor_npwp_perusahaan,
                          onChange(nomor_npwp_perusahaan: string) {
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                nomor_npwp_perusahaan,
                              },
                            });
                            validateOnlyNumber(nomor_npwp_perusahaan, 'nomor_npwp_perusahaan')
                          },
                        },
                        {
                          label: 'Surat Kuasa',

                          hint: 'Must be smaller than 10 MB and only accept pdf, jpg or jpeg or png.',
                          key: 'surat_kuasa',
                          error: errors['surat_kuasa'],
                          placeholder: 'Surat Kuasa',
                          required: true,
                          type: 'file',
                          accept: 'application/pdf',
                          loading: loading_surat_kuasa,
                          value: data.company.surat_kuasa,
                          async onChange(file: any) {
                            if (!file) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  surat_kuasa: '',
                                },
                              });
                              return;
                            }
                            const surat_kuasa: string = (await uploadFile(
                              file,
                              setLoadingSuratKuasa,
                            ))!;
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                surat_kuasa,
                              },
                            });
                          },
                        },
                        {
                          label: 'Akta Perubahan',

                          hint: 'Must be smaller than 10 MB and only accept pdf, jpg or jpeg or png.',
                          key: 'akta_perubahan',
                          error: errors['akta_perubahan'],
                          placeholder: 'Akta Perubahan',
                          type: 'file',
                          accept: 'application/pdf',
                          loading: loading_akta_perubahan,
                          value: data.company.akta_perubahan,
                          async onChange(file: any) {
                            if (!file) {
                              setData({
                                ...data,
                                company: {
                                  ...data.company,
                                  akta_perubahan: '',
                                },
                              });
                              return;
                            }
                            const akta_perubahan: string = (await uploadFile(
                              file,
                              setLoadingAktaPerubahan,
                            ))!;
                            setData({
                              ...data,
                              company: {
                                ...data.company,
                                akta_perubahan,
                              },
                            });
                          },
                        },
                      ]}
                    />
                  </Flex>
                </Flex>
                <br />
                <br />
              </>
            ) : (
              <>
                <Flex w={'80%'} direction={'column'} gap={'24px'}>
                  <Text alignSelf={'center'} fontSize={'20px'} fontWeight={700}>
                    Your Business Documents
                  </Text>
                  <Flex gap={'24px'}>
                    <XForm
                      label_color="#2394E5"
                      forms={[
                        {
                          label: 'Foto KTP',

                          hint: 'Must be smaller than 3 MB.',
                          key: 'ktp',
                          error: errors['ktp'],
                          placeholder: 'Foto KTP',
                          required: true,
                          type: 'file',
                          accept: 'image/png, image/gif, image/jpeg',
                          loading: loading_ktp,
                          value: data.personal.ktp,
                          async onChange(file: any) {
                            if (!file) {
                              setData({
                                ...data,
                                personal: {
                                  ...data.personal,
                                  ktp: '',
                                },
                              });
                              return;
                            }
                            const ktp: string = (await uploadFile(
                              file,
                              setLoadingKTP,
                            ))!;
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                ktp,
                              },
                            });
                          },
                        },
                        {
                          label: 'Nama Lengkap',

                          key: 'nama_lengkap',
                          error: errors['nama_lengkap'],
                          placeholder: 'Nama Lengkap',
                          required: true,
                          type: 'text',
                          value: data.personal.nama_lengkap,
                          onChange(nama_lengkap: any) {
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                nama_lengkap,
                              },
                            });
                          },
                        },
                        {
                          label: 'Nomor KTP',

                          key: 'nomor_ktp',
                          error: errors['nomor_ktp'],
                          placeholder: 'Nomor KTP',
                          required: true,
                          type: 'text',
                          maxLength: 16,
                          value: data.personal.nomor_ktp,
                          onChange(nomor_ktp: any) {
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                nomor_ktp,
                              },
                            });
                            validateOnlyNumber(nomor_ktp, 'nomor_ktp')
                          },
                        },
                        {
                          label: 'NPWP',

                          hint: 'Must be smaller than 10 MB and only accept pdf, jpg or jpeg or png.',
                          key: 'npwp',
                          error: errors['npwp'],
                          placeholder: 'NPWP',
                          required: true,
                          type: 'file',
                          accept: 'image/png, image/gif, image/jpeg',
                          loading: loading_npwp,
                          value: data.personal.npwp,
                          async onChange(file: any) {
                            if (!file) {
                              setData({
                                ...data,
                                personal: {
                                  ...data.personal,
                                  npwp: '',
                                },
                              });
                              return;
                            }
                            const npwp: string = (await uploadFile(
                              file,
                              setLoadingNpwp,
                            ))!;
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                npwp,
                              },
                            });
                          },
                        },
                        {
                          label: 'Nomor Pokok Wajib Pajak',

                          key: 'nomor_npwp',
                          error: errors['nomor_npwp'],
                          placeholder: 'Nomor Pokok Wajib Pajak',
                          required: true,
                          type: 'text',
                          maxLength: 15,
                          value: data.personal.nomor_npwp,
                          onChange(nomor_npwp: any) {
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                nomor_npwp,
                              },
                            });
                            validateOnlyNumber(nomor_npwp, 'nomor_npwp')
                          },
                        },
                      ]}
                    />
                    <XForm
                      label_color="#2394E5"
                      forms={[
                        {
                          label: 'Selfie with KTP',

                          hint: 'Must be smaller than 3 MB.',
                          key: 'ktp_selfie',
                          error: errors['ktp_selfie'],
                          placeholder: 'Selfie with KTP',
                          required: true,
                          type: 'file',
                          accept: 'image/png, image/gif, image/jpeg',
                          loading: loading_ktp_selfie,
                          value: data.personal.ktp_selfie,
                          async onChange(file: any) {
                            if (!file) {
                              setData({
                                ...data,
                                personal: {
                                  ...data.personal,
                                  ktp_selfie: '',
                                },
                              });
                              return;
                            }
                            const ktp_selfie: string = (await uploadFile(
                              file,
                              setLoadingKTPSelfie,
                            ))!;
                            setData({
                              ...data,
                              personal: {
                                ...data.personal,
                                ktp_selfie,
                              },
                            });
                          },
                        },
                      ]}
                    />
                  </Flex>
                </Flex>
              </>
            )}
            <Flex w={'80%'} direction={'column'} gap={'24px'}>
              <Text alignSelf={'center'} fontSize={'20px'} fontWeight={700}>
                Bank Account
              </Text>
              <Flex gap={'24px'}>
                <XForm
                  label_color="#2394E5"
                  forms={[
                    {
                      label: 'Bank',

                      key: 'bank_name_id',
                      error: errors['bank_name_id'],
                      placeholder: 'Bank',
                      required: true,
                      type: 'dropdown',
                      options: convertToOptions(list_bank_name),
                      value: data.personal.bank_name_id,
                      onChange(bank_name_id: any) {
                        console.log('Selected bank_name_id:', bank_name_id);
                        const selectedBank = list_bank_name.find(
                          (p: MasterChannel) => p.id === bank_name_id, // Match by channel.id
                        );

                        if (selectedBank) {
                          console.log('Selected Bank:', selectedBank);
                          setData({
                            personal: {
                              ...data.personal,
                              bank_name_id: selectedBank.channel_code.toString(),
                              bank_name: selectedBank.name,
                            },
                            company: {
                              ...data.company,
                              bank_name_id: selectedBank.channel_code.toString(),
                              bank_name: selectedBank.name,
                            },
                          });
                        }
                      },
                    },
                    {
                      label: 'Account Number',

                      key: 'bank_account',
                      error: errors['bank_account'],
                      placeholder: 'Account Number',
                      required: true,
                      type: 'text',
                      value: data.company.bank_account,
                      onChange(bank_account: any) {
                        setData({
                          personal: {
                            ...data.personal,
                            bank_account,
                          },
                          company: {
                            ...data.company,
                            bank_account,
                          },
                        });
                        validateOnlyNumber(bank_account, 'bank_account')
                      },
                    },
                    {
                      label: 'Bank Account Name',

                      key: 'bank_account_name',
                      error: errors['bank_account_name'],
                      placeholder: 'Bank Account Name',
                      required: true,
                      type: 'text',
                      value: data.company.bank_account_name,
                      onChange(bank_account_name: any) {
                        setData({
                          personal: {
                            ...data.personal,
                            bank_account_name,
                          },
                          company: {
                            ...data.company,
                            bank_account_name,
                          },
                        });
                      },
                    },
                  ]}
                />
              </Flex>
            </Flex>
          </TabWithStep>
        </Flex>
      }
      {type === BusinessType.LEGAL_ENTITY && (
        <>
          <Flex
            position={'fixed'}
            bottom={0}
            right={0}
            w={'100%'}
            bg={'white'}
            justify={'flex-end'}
            p={'18px 64px'}
            gap={'12px'}
          > {statusMerchant === MerchantStatus.PENDING &&
            <AButton
              isLoading={loading}
              onClick={saveCompany}
              p={'12px 48px !important'}
              color={'#7E8587'}
              borderColor={'#7E8587'}
              borderWidth={'1px'}
              bg={'#FFF'}
            >
              Save & Quit
            </AButton>
            }
            {step <= 4 && step > 0 && (
              <AButton
                variant={'outline'}
                isLoading={loading}
                borderColor={'#7E8587'}
                color={'#7E8587'}
                onClick={() => setStep(step - 1)}
                p={'12px 48px !important'}
              >
                Back
              </AButton>
            )}
            {step < 4 && (
              <AButton
                isLoading={loading}
                onClick={nextStep}
                p={'12px 48px !important'}
                color={'white'}
                bg={'#2394E5'}
                _hover={{
                  bg: '#0161A5',
                  color: 'white'
                }}
              >
                Next
              </AButton>
            )}
            {step === 4 && (
              <>
                <AButton
                  isLoading={loading}
                  onClick={submit}
                  p={'12px 48px !important'}
                  color={'white'}
                  bg={'#2394E5'}
                  _hover={{
                    bg: '#0161A5',
                    color: 'white'
                  }}
                >
                  Submit
                </AButton>
              </>
            )}
          </Flex>
        </>
      )}
      {type === BusinessType.PERSONAL && (
        <>
          <Flex
            position={'fixed'}
            bottom={0}
            right={0}
            w={'100%'}
            bg={'white'}
            justify={'flex-end'}
            p={'18px 64px'}
            gap={'12px'}
          >
            {statusMerchant === MerchantStatus.PENDING &&
              <AButton
                isLoading={loading}
                onClick={savePersonal}
                p={'12px 48px !important'}
                color={'#7E8587'}
                borderColor={'#7E8587'}
                borderWidth={'1px'}
                bg={'#FFF'}
              >
                Save & Quit
              </AButton>
            }
            {step <= 3 && step > 0 && (
              <AButton
                variant={'outline'}
                isLoading={loading}
                borderColor={'#7E8587'}
                color={'#7E8587'}
                onClick={() => setStep(step - 1)}
                p={'12px 48px !important'}
              >
                Back
              </AButton>
            )}
            {step < 3 && (
              <AButton
                isLoading={loading}
                onClick={nextStep}
                p={'12px 48px !important'}
                color={'white'}
                bg={'#2394E5'}
                _hover={{
                  bg: '#0161A5',
                  color: 'white'
                }}
              >
                Next
              </AButton>
            )}
            {step === 3 && (
              <>
                <AButton
                  isLoading={loading}
                  onClick={submit}
                  p={'12px 48px !important'}
                  color={'white'}
                  bg={'#2394E5'}
                  _hover={{
                    bg: '#0161A5',
                    color: 'white'
                  }}
                >
                  Submit
                </AButton>
              </>
            )}
          </Flex>
        </>
      )}
    </StaticSideBackground>
  );
}
