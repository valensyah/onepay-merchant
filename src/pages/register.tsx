import { AButton } from "@/components/button/AButton";
import { XForm } from "@/components/form/XForm";
import { StaticBackground } from "@/components/StaticBackground";
import { setup } from "@/csrf";
import {
  Box,
  Card,
  CardBody,
  Checkbox,
  Flex,
  Image,
  Link,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Portal,
  SimpleGrid,
  Text,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import axios from "axios";
import { useEffect, useState } from "react";
import { defaultErrorToastProps } from "@/util";
import { parseCookie } from "@/util";
import { COLORS } from "@/constant";

const { PRIMARY, PRIMARY_DARK } = COLORS;
const cookies_name = process.env.KUE_NAME ?? "e-gate-cookies";

export const getServerSideProps = setup(async (context: any) => {
  let is_login = false;
  try {
    if (context.cookies[cookies_name]) {
      is_login = true;
    }
  } catch (error) {
    return { props: { token: "" } };
  } finally {
    if (is_login === true) {
      return {
        redirect: {
          destination: "/main",
          permanent: false,
        },
      };
    } else {
      return { props: { token: "" } };
    }
  }
});

export namespace RegisterDTO {
  export interface RegisterRequestData {
    pic_name: string;
    business_name: string;
    pic_email: string;
    password: string;
  }
}

export default function RegisterPage() {
  const [login_data, setRegisterData] =
    useState<RegisterDTO.RegisterRequestData>({
      pic_name: "",
      business_name: "",
      pic_email: "",
      password: "",
    });
  const [loading, setLoading] = useState<boolean>(false);
  const [tick, setTick] = useState<boolean>(false);

  const is_contain_character = login_data.password.length > 7;
  const is_contain_lowercase = login_data.password.match(/[a-z]/);
  const is_contain_uppercase = login_data.password.match(/[A-Z]/);
  const is_contain_number = login_data.password.match(/[0-9]/);
  const is_contain_specialchar = login_data.password.match(
    /[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/
  );
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [reconfirmPassword, setReconfirmPassword] = useState("");

  const termModal = useDisclosure();
  const termModalPP = useDisclosure();
  const toast = useToast();

  // const TNC_INDONESIA: Tnc = (await axios.get(`/tnc/${TncType.TNC_INDONESIA}`)).data;
  // const TNC_ENGLISH: Tnc = (await axios.get(`/tnc/${TncType.TNC_ENGLISH}`)).data;

  async function register() {
    setErrors({});
    if (!login_data.pic_name) {
      const current_errors: { [key: string]: string } = {};
      current_errors["pic_name"] = "PIC Name can not be empty";
      setErrors(current_errors);
      return;
    }
    if (!login_data.business_name) {
      const current_errors: { [key: string]: string } = {};
      current_errors["business_name"] = "Business Name can not be empty";
      setErrors(current_errors);
      return;
    }
    if (!login_data.pic_email) {
      const current_errors: { [key: string]: string } = {};
      current_errors["pic_email"] = "PIC Email can not be empty";
      setErrors(current_errors);
      return;
    } else {
      if (
        !String(login_data.pic_email)
          .toLowerCase()
          .match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
          )
      ) {
        const current_errors: { [key: string]: string } = {};
        current_errors["pic_email"] = "Please enter a valid email address";
        setErrors(current_errors);
        return;
      }
    }
    if (
      !(
        is_contain_character &&
        is_contain_lowercase &&
        is_contain_uppercase &&
        is_contain_number &&
        is_contain_specialchar
      )
    ) {
      const current_errors: { [key: string]: string } = {};
      current_errors["create_password"] = "Please check your password";
      setErrors(current_errors);
      return;
    }
    if (!tick) {
      toast({
        description:
          "Anda harus menyetujui Syarat & Ketentuan dan Kebijakan Privasi sebelum melanjutkan pendaftaran",
        ...defaultErrorToastProps,
      });
      return;
    }
    if (reconfirmPassword !== login_data.password) {
      const current_errors: { [key: string]: string } = {};
      current_errors["reconfirm_password"] =
        "Please check your reconfirm password";
      setErrors(current_errors);
      console.log("current error", current_errors);
      return;
    }
    setLoading(true);
    try {
      await axios.post("/register", login_data);
      window.location.href = `/email-register-sent?email=${login_data.pic_email}`;
    } catch (err: any) {
      toast({
        description: err.response.data.toString(),
        ...defaultErrorToastProps,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <SimpleGrid columns={{ base: 1, lg: 2 }} maxW={"1920px"}>
      <Flex flex={1} height={"100%"}>
        <Flex
          bg="white"
          flex={1}
          p={{ base: "1em 1em", lg: "6% 20%" }}
          gap={{ base: "12px", lg: "18px" }}
          flexDirection={"column"}
        >
          <Flex>
            <AButton
              onClick={() => window.history.back()}
              variant={"outline"}
              leftIcon={
                <Image
                  transform={"rotate(180deg)"}
                  src={"/icons/arrow-right.svg"}
                />
              }
            >
              Back
            </AButton>
          </Flex>
          <Flex justify={"left"} mt={{ base: "0", lg: "0" }}>
            <Image
              objectFit={"contain"}
              boxSize={{ base: "120px", lg: "140px" }}
              src={"/icons/logo.svg"}
            />
          </Flex>
          <Card
            bg="#FEF4F0"
            border="1px solid #FFEBDC"
            borderRadius="md"
            mb={4}
          >
            <CardBody display="flex" alignItems="center">
              <Box as="span" color="#F97316" fontSize="xl" mr={3}>
                ⚠️
              </Box>
              <Text color="#F97316" fontSize="xs" fontWeight="bold">
                Semua sumber dana terhadap transaksi adalah menjadi tanggung
                merchant.
              </Text>
            </CardBody>
          </Card>
          <Text fontWeight={700} fontFamily={"Arial"} fontSize="3xl">
            Create new account
          </Text>
          <Text fontWeight={400} fontFamily={"Arial"} fontSize="lg" mb={"4%"}>
            Let's get create new account for your merchant!
          </Text>
          <XForm
            forms={[
              {
                label: "PIC Name",
                key: "pic_name",
                placeholder: "Type your full PIC name...",
                required: true,
                error: errors["pic_name"],
                type: "text",
                value: login_data.pic_name,
                onChange(pic_name: string) {
                  setRegisterData({
                    ...login_data,
                    pic_name,
                  });
                },
              },
              {
                label: "Business Name",
                key: "business_name",
                placeholder: "Type your full business name...",
                error: errors["business_name"],
                required: true,
                type: "text",
                value: login_data.business_name,
                onChange(business_name: string) {
                  setRegisterData({
                    ...login_data,
                    business_name,
                  });
                },
              },
              {
                label: "PIC Email",
                key: "pic_email",
                placeholder: "Type your full PIC email...",
                error: errors["pic_email"],
                required: true,
                type: "text",
                value: login_data.pic_email,
                onChange(pic_email: string) {
                  setRegisterData({
                    ...login_data,
                    pic_email,
                  });
                },
              },
              {
                label: "Create Password",
                key: "create_password",
                placeholder: "Type your secret password...",
                error: errors["create_password"],
                required: true,
                displayError: false,
                type: "password",
                value: login_data.password,
                onChange(password: string) {
                  setRegisterData({
                    ...login_data,
                    password,
                  });
                },
              },
              {
                label: "Reconfirm Password",
                key: "reconfirm_password",
                placeholder: "Type your password again...",
                error: errors["reconfirm_password"],
                required: true,
                type: "reconfirm-password",
                value: reconfirmPassword,
                displayError: true,
                onChange(password: string) {
                  setReconfirmPassword(password);
                },
              },
            ]}
          />
          <Flex
            width={"100%"}
            justifyContent={"space-between"}
            hidden={errors["create_password"] ? false : true}
          >
            <Flex direction={"column"} fontSize={"12px"}>
              <Flex>
                <Image
                  h={"18px"}
                  objectFit={"contain"}
                  src={
                    is_contain_character
                      ? "/icons/success-check.svg"
                      : "/icons/failed-check.svg"
                  }
                  mr={1}
                />
                <Text color={is_contain_character ? "#000000" : "#808080"}>
                  Minimum 8 characters
                </Text>
              </Flex>
              <Flex>
                <Image
                  h={"18px"}
                  objectFit={"contain"}
                  src={
                    is_contain_uppercase
                      ? "/icons/success-check.svg"
                      : "/icons/failed-check.svg"
                  }
                  mr={1}
                />
                <Text color={is_contain_uppercase ? "#000000" : "#808080"}>
                  contain minimal 1 uppercase
                </Text>
              </Flex>
              <Flex>
                <Image
                  h={"18px"}
                  objectFit={"contain"}
                  src={
                    is_contain_lowercase
                      ? "/icons/success-check.svg"
                      : "/icons/failed-check.svg"
                  }
                  mr={1}
                />
                <Text color={is_contain_lowercase ? "#000000" : "#808080"}>
                  contain minimal 1 lowercase
                </Text>
              </Flex>
            </Flex>
            <Flex direction={"column"} fontSize={"12px"}>
              <Flex>
                <Image
                  h={"18px"}
                  objectFit={"contain"}
                  src={
                    is_contain_number
                      ? "/icons/success-check.svg"
                      : "/icons/failed-check.svg"
                  }
                  mr={1}
                />
                <Text color={is_contain_number ? "#000000" : "#808080"}>
                  contain minimal 1 number
                </Text>
              </Flex>
              <Flex>
                <Image
                  h={"18px"}
                  objectFit={"contain"}
                  src={
                    is_contain_specialchar
                      ? "/icons/success-check.svg"
                      : "/icons/failed-check.svg"
                  }
                  mr={1}
                />
                <Text color={is_contain_specialchar ? "#000000" : "#808080"}>
                  contain minimal 1 symbol/character
                </Text>
              </Flex>
            </Flex>
          </Flex>
          <Checkbox
            onChange={(e) => setTick(e.target.checked)}
            isChecked={tick}
          >
            Saya telah membaca
            <Link
              color={"#2394e5"}
              target={"_blank"}
              href={"/terms-and-condition"}
            >
              {" "}
              Syarat & Ketentuan
            </Link>{" "}
            dan{" "}
            <Link color={"#2394e5"} target={"_blank"} href={"/privacy-policy"}>
              Kebijakan Privasi
            </Link>
            .
          </Checkbox>
          <AButton
            isLoading={loading}
            onClick={register}
            color={"white"}
            bg={PRIMARY}
            _hover={{
              bg: PRIMARY_DARK,
            }}
            borderRadius={"8px"}
          >
            Register
          </AButton>
          <Flex alignItems={"center"} justify={"center"}>
            <Text alignSelf={"flex-end"} fontWeight={600} fontSize={15}>
              Already have an account?
            </Text>
            <Link
              fontWeight={600}
              fontSize={15}
              color={"#2394e5"}
              href={"/login"}
              ml={"1%"}
            >
              Sign In
            </Link>
          </Flex>
        </Flex>
      </Flex>
      <Flex flex={1} hideBelow={"991px"} zIndex={-1} height={"100vh"}>
        <Flex bg="white" flex={1} flexDirection={"column"}>
          <Flex justify={"right"}>
            <Image
              objectFit={"cover"}
              position={"fixed"}
              height={"100vh"}
              src={"/auth-background-new.png"}
            />
          </Flex>
        </Flex>
      </Flex>
    </SimpleGrid>
  );
}

function TMC_ID() {
  return (
    <div>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ fontFamily: "Calibri,sans-serif" }}>
            <strong>
              <span style={{ fontSize: "12.0pt" }}>SYARAT DAN KETENTUAN</span>
            </strong>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ fontFamily: "Calibri,sans-serif" }}>
            <span style={{ fontSize: "12.0pt" }}>
              Dengan menggunakan, mendownload atau menginstal elemen produk
              (“Layanan”), pengguna menyatakan bahwa pengguna telah membaca,
              memahami, dan setuju untuk terikat dengan ketentuan penggunaan
              Layanan ini (“Ketentuan”). Ketentuan ini mengatur penggunaan
              Layanan dan berlaku sebagai ketentuan hukum yang mengikat antara
              PT. Inovasi Pembayaran Digital (“OnePay”) sebagai pemilik
              platform dengan pengguna (“Merchant”). Merchant menyatakan tunduk
              sepenuhnya pada{" "}
            </span>
            <span style={{ fontSize: "12.0pt" }}>
              <span style={{ fontFamily: '"Times New Roman",serif' }}>
                Ketentuan
              </span>
            </span>
            <span style={{ fontSize: "12.0pt" }}>
              {" "}
              yang berlaku tanpa bantahan apapun.
            </span>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ fontFamily: "Calibri,sans-serif" }}>
            <span style={{ fontSize: "12.0pt" }}>
              HARAP MEMBACA DAN MEMPELAJARI DENGAN SEKSAMA KETENTUAN LAYANAN
              INI. MERCHANT HARUS MEMAHAMI, MENERIMA, DAN MENYETUJUI SEMUA
              PERSYARATAN DALAM KETENTUAN LAYANAN INI SEBELUM MENGGUNAKAN
              PLATFORM OnePay.
            </span>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ fontFamily: "Calibri,sans-serif" }}>
            <span style={{ fontSize: "12.0pt" }}>PENDAHULUAN</span>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <ol>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Dalam Ketentuan ini yang dimaksud dengan Merchant adalah
                    orang perseorangan, baik warga negara Indonesia, warga
                    negara asing, maupun suatu badan hukum yang telah
                    mendaftarkan diri pada platform OnePay dan membayar{" "}
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>t</span>
                  <span style={{ fontSize: "12.0pt" }}>
                    untuk layanan tertentu yang mungkin disediakan oleh platform
                    OnePay.
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Dalam Ketentuan ini yang dimaksud dengan Layanan OnePay
                    adalah semua layanan, software, dan platform yang disediakan
                    oleh OnePay untuk memberikan fasilitas payment channel
                    kepada Merchant
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Dengan mengakses dan menggunakan layanan platform OnePay,
                    Merchant secara sadar dan tanpa paksaan dari pihak manapun
                    menyatakan diri setuju untuk terikat dan menerima semua
                    syarat dan ketentuan yang tercantum dalam Ketentuan ini.
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
      </ol>
      <p style={{ marginLeft: "48px", textAlign: "justify" }}>&nbsp;</p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ backgroundColor: "white" }}>
            <span style={{ fontFamily: "Calibri,sans-serif" }}>
              <span style={{ fontSize: "12.0pt" }}>
                <span style={{ color: "#212529" }}>
                  PENDAFTARAN DAN VERIFIKASI MERCHANT
                </span>
              </span>
            </span>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <ol>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  Saat melakukan pendaftaran, Merchant diwajibkan untuk
                  melengkapi informasi data diri dan/atau badan usaha yang
                  sesuai dengan ketentuan dalam platform OnePay.
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  Pihak OnePay dan/atau pihak lainnya yang ditunjuk oleh
                  OnePay akan melakukan verifikasi terhadap informasi yang
                  diberikan oleh Merchant. Dalam proses verifikasi, Merchant
                  memberikan kekuasaan sepenuhnya kepada OnePay untuk melakukan
                  pemeriksaan latar belakang terhadap informasi mengenai
                  Merchant baik secara langsung maupun melalui pihak ketiga.
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  Merchant tidak akan melakukan gugatan apapun terhadap hasil
                  akhir dari verifikasi yang dilakukan oleh OnePay atau pihak
                  ketiga.
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  Dalam hal Merchant berhasil melalui proses verifikasi yang
                  dilakukan oleh OnePay, Merchant akan menerima akun dan sandi
                  untuk melakukan transaksi di platform OnePay. Merchant
                  bertanggung jawab sepenuhnya untuk menjaga kerahasiaan dan
                  keamanan atas akun dan sandi tersebut.
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  Untuk mendapatkan akses penuh terhadap Layanan OnePay,
                  OnePay membutuhkan Merchant untuk melakukan peningkatan akun
                  dengan melengkapi informasi tambahan sesuai dengan ketentuan
                  yang ditetapkan oleh OnePay.
                </span>
              </span>
            </span>
          </span>
        </li>
      </ol>
      <p style={{ marginLeft: "48px", textAlign: "justify" }}>&nbsp;</p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ backgroundColor: "white" }}>
            <span style={{ fontFamily: "Calibri,sans-serif" }}>
              <span style={{ fontSize: "12.0pt" }}>
                <span style={{ color: "#212529" }}>PENGGUNAAN LAYANAN </span>
              </span>
            </span>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <ol>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Dengan membuka website OnePay,{" "}
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>Merchant </span>
                  <span style={{ fontSize: "12.0pt" }}>dapat</span>
                  <span style={{ fontSize: "12.0pt" }}>
                    {" "}
                    mengakses dan menggunakan Layanan OnePay sesuai dengan
                    Ketentuan.{" "}
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Layanan OnePay memberikan akses dan kemudahan bagi Merchant
                    untuk melakukan penagihan dan menerima pembayaran melalui{" "}
                    <em>channel </em>yang telah tersedia
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    <span style={{ fontFamily: '"Times New Roman",serif' }}>
                      ,
                    </span>
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    {" "}
                    dimana Merchant dapat menggunakan fasilitas ini selama 24
                    jam sehari
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>, 7 hari seminggu</span>
                  <span style={{ fontSize: "12.0pt" }}>.</span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Dalam menggunakan fasilitas yang diberikan oleh OnePay,
                    Merchant wajib untuk memberikan deskripsi barang atau produk
                    dengan benar dan sesuai dengan keadaan barang atau produk
                    yang dijual.{" "}
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Segala kerugian yang diakibatkan oleh kesalahan Merchant
                    dalam kegiatan penjualan barang atau produk, baik materiil
                    maupun imateriil, merupakan resiko yang ditanggung
                    sepenuhnya oleh Merchant.{" "}
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>Hak penggunaan </span>
                  <span style={{ fontSize: "12.0pt" }}>terhadap </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    <span style={{ fontFamily: '"Times New Roman",serif' }}>
                      L
                    </span>
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>ayanan </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    OnePay adalah eksklusif, tidak dapat dipindahtangankan, dan
                    tidak dapat di-sublisensikan. Merchant tidak diperkenankan
                    untuk:
                  </span>
                </span>
              </span>
            </span>
          </span>
          <ol style={{ listStyleType: "lower-roman" }}>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ fontFamily: "Calibri,sans-serif" }}>
                    <span style={{ color: "#212529" }}>
                      Menyewakan, mereproduksi, memodifikasi, membuat karya
                      turunan dari, mendistribusikan atau mentransfer Layanan
                      OnePay;{" "}
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ fontFamily: "Calibri,sans-serif" }}>
                    <span style={{ color: "#212529" }}>
                      Menggunakan Layanan OnePay untuk kepentingan pihak ketiga
                      atau memasukkan Layanan OnePay ke dalam produk atau
                      layanan lain;
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ fontFamily: "Calibri,sans-serif" }}>
                    <span style={{ color: "#212529" }}>
                      Mekanisme yang menghalangi dalam Layanan OnePay yang
                      dimaksudkan untuk membatasi penggunaan{" "}
                    </span>
                    <span style={{ color: "#212529" }}>Merchant</span>
                    <span style={{ color: "#212529" }}>; </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ fontFamily: "Calibri,sans-serif" }}>
                    <span style={{ color: "#212529" }}>
                      Merekayasa balik, membongkar, mendekompilasi, atau
                      menerjemahkan Layanan OnePay atau mencoba mendapatkan
                      kode sumber Perangkat Lunak atau API non-publik;
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ fontFamily: "Calibri,sans-serif" }}>
                    <span style={{ color: "#212529" }}>
                      Menyebarkan informasi tentang{" "}
                    </span>
                    <span style={{ color: "#212529" }}>
                      sistematika IT dibalik{" "}
                    </span>
                    <span style={{ color: "#212529" }}>
                      OnePay secara terbuka;
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ fontFamily: "Calibri,sans-serif" }}>
                    <span style={{ color: "#212529" }}>
                      Mengakses Layanan OnePay untuk membangun produk atau
                      layanan yang kompetitif;
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ fontFamily: "Calibri,sans-serif" }}>
                    <span style={{ color: "#212529" }}>
                      Mengirimkan virus, worm atau kode berbahaya lainnya ke
                      Layanan OnePay atau mengganggu atau membahayakan Layanan
                      OnePay;
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ fontFamily: "Calibri,sans-serif" }}>
                    <span style={{ color: "#212529" }}>
                      Berusaha mengakses informasi atau data pelanggan OnePay
                      lainnya;
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ fontFamily: "Calibri,sans-serif" }}>
                    <span style={{ color: "#212529" }}>
                      Menggunakan Layanan OnePay untuk mengirimkan spam atau
                      email yang tidak diminta lainnya; atau
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ fontFamily: "Calibri,sans-serif" }}>
                    <span style={{ color: "#212529" }}>
                      Menggunakan Layanan OnePay{" "}
                    </span>
                    <span style={{ color: "#212529" }}>
                      untuk perbuatan illegal.
                    </span>
                  </span>
                </span>
              </span>
            </li>
          </ol>
        </li>
      </ol>
      <p style={{ marginLeft: "48px", textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ backgroundColor: "white" }}>
            <span style={{ fontFamily: "Calibri,sans-serif" }}>
              <em>
                <span style={{ fontSize: "12.0pt" }}>
                  <span style={{ color: "#212529" }}>
                    Segala bentuk percobaan maupun kegiatan yang disebutkan
                    diatas akan diproses secara hukum oleh pihak OnePay.
                  </span>
                </span>
              </em>
            </span>
          </span>
        </span>
      </p>
      <ol start={6}>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Merchant bertanggung jawab sepenuhnya atas segala kegiatan
                    yang mengatasnamakan akun Merchant dan dilarang menggunakan{" "}
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>L</span>
                  <span style={{ fontSize: "12.0pt" }}>
                    ayanan OnePay untuk:
                  </span>
                </span>
              </span>
            </span>
          </span>
          <ol style={{ listStyleType: "lower-roman" }}>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ fontFamily: "Calibri,sans-serif" }}>
                    <span style={{ color: "#212529" }}>
                      Melakukan kegiatan yang bertentangan dengan hukum yang
                      berlaku dan termasuk tetapi tidak terbatas pada peraturan
                      mengenai{" "}
                    </span>
                    <span style={{ color: "#212529" }}>pencucian uang, </span>
                    <span style={{ color: "#212529" }}>
                      pengawasan ekspor, perlindungan konsumen, persaingan tidak
                      sehat, anti diskriminasi atau iklan palsu, hak-hak pihak
                      lain baik hak intelektual, asasi, dan lainnya, dan
                      aturan-aturan yang diatur pada Ketentuan ini;
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ fontFamily: "Calibri,sans-serif" }}>
                    <span style={{ color: "#212529" }}>
                      Menyebarkan barang, informasi, dan jasa yang tidak akurat,
                      bersifat menyesatkan, bersifa
                    </span>
                    <span style={{ color: "#212529" }}>t</span>
                    <span style={{ color: "#212529" }}>
                      {" "}
                      memfitnah, bersifat asusila, mengandung pornografi,
                      bersifat diskriminasi atau rasis
                    </span>
                    <span style={{ color: "#212529" }}>
                      , atau hal-hal lain yang diatur dalam Undang Undang
                      Informasi dan Transaksi Elektronik (UU ITE)
                    </span>
                    <span style={{ color: "#212529" }}>; </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ fontFamily: "Calibri,sans-serif" }}>
                    <span style={{ color: "#212529" }}>
                      Menyebarkan <em>spam</em>, hal-hal yang melanggar
                      kesusilaan, atau pesan elektronik yang berjumlah besar,
                      dan pesan bersambung;
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ fontFamily: "Calibri,sans-serif" }}>
                    <span style={{ color: "#212529" }}>
                      Memperjual-belikan barang-barang atau produk-produk yang
                      dilarang di dalam peraturan-peraturan dan hukum yang
                      berlaku di Republik Indonesia termasuk tapi tidak terbatas
                      pada barang tiruan dan/atau barang imitasi, barang
                      selundupan, narkotika serta obat-obatan terlarang dan zat
                      adiktif disertai turunan derivatifnya, minuman keras,
                      barang-barang atau produk-produk yang mengandung
                      pornografi dan/atau vandalisme dan/atau kekerasan dan/atau
                      terorisme, barang-barang atau produk-produk yang
                      mengandung unsur SARA (Suku, Ras, Agama, Antar Golongan),
                      senjata api dan senjata tajam, barang curian, tanaman dan
                      hewan yang dilindungi oleh undang-undang, perdagangan
                      manusia, kendaraan bergerak seperti kendaraan roda dua dan
                      roda empat yang dimodifikasi secara ilegal, produk
                      kesehatan dan/atau bahan farmasi yang dilarang diperjual
                      belikan secara umum tanpa ijin tertulis dari pihak
                      berwenang.
                    </span>
                  </span>
                </span>
              </span>
            </li>
          </ol>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Merchant harus segera memberitahukan kepada OnePay jika
                    terdapat dugaan aktifitas yang tidak sah yang mengatas
                    namakan akun Merchant.
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    OnePay tidak bertanggung jawab atas kerugian yang diderita
                    pihak lain sebagai akibat baik dari kelalaian Merchant
                    maupun kegiatan yang dilakukan dengan kesadaran penuh oleh
                    Merchant yang menimbulkan kerugian pada pihak ketiga.
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Barang-barang atau produk-produk yang dijual oleh Merchant
                    merupakan tanggung jawab Merchant sepenuhnya.
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Dalam hal terdapat suatu pelanggaran yang melibatkan akun
                    Merchant, OnePay akan berupaya untuk mengidentifikasi
                    pelanggaran yang terjadi tersebut. OnePay hanya akan
                    memberikan bantuan identifikasi pelanggaran sementara segala
                    akibat dan resiko yang timbul dari pelanggaran tersebut
                    menjadi tanggungan Merchant.
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Merchant dapat menghentikan ketentuan layanan ini dengan
                    menghentikan semua bentuk penggunaan layanan OnePay dan
                    penghapusan platform atau software.
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
      </ol>
      <p style={{ marginLeft: "48px", textAlign: "justify" }}>&nbsp;</p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ backgroundColor: "white" }}>
            <span style={{ fontFamily: "Calibri,sans-serif" }}>
              <span style={{ fontSize: "12.0pt" }}>
                <span style={{ color: "#212529" }}>TRANSAKSI PEMBAYARAN</span>
              </span>
            </span>
          </span>
        </span>
      </p>
      <p style={{ marginLeft: "48px", textAlign: "justify" }}>&nbsp;</p>
      <ol>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  Platform OnePay menyediakan Layanan bagi Merchant agar
                  pembeli dapat melakukan transaksi pembayaran elektronik secara
                  online maupun offline menggunakan beberapa metode pembayaran
                  yang sudah disediakan. Metode Pembayaran platform OnePay
                  merupakan transaksi pembayaran degan menggunakan pranala
                  (hyperlink) untuk mengarahkan salah satu fasilitias Metode
                  Pembayaran yang sudah disediakan.
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  Setiap transaksi menggunakan Metode Pembayaran OnePay
                  dikenakan sejumlah biaya yang besarnya akan ditentukan oleh
                  OnePay.{" "}
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  OnePay bertanggung jawab atas keamanan dan kehandalan proses
                  transaksi pembayaran online yang disediakan.
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  OnePay akan melakukan pengiriman/pencairan dana hasil
                  transaksi milik Merchant. Merchant akan menerima pencairan
                  dana hasil transaksi pembayaran dari OnePay setelah dilakukan
                  rekonsiliasi sesuai denga ketentuan <em>settlement</em> dari
                  masing-masing metode pembayaran.
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  Dalam hal terdapat perbedaan perhitungan antara OnePay dengan
                  Merchant, maka Merchant sepakat bahwa perhitungan yang
                  dianggap sah dan benar adalah perhitungan milik OnePay.
                </span>
              </span>
            </span>
          </span>
        </li>
      </ol>
      <p style={{ marginLeft: "48px", textAlign: "justify" }}>&nbsp;</p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ backgroundColor: "white" }}>
            <span style={{ fontFamily: "Calibri,sans-serif" }}>
              <span style={{ fontSize: "12.0pt" }}>
                <span style={{ color: "#212529" }}>REFUND DAN CHARGEBACK</span>
              </span>
            </span>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <ol>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Dalam hal terdapat perselisihan antara Merchant dengan
                    pembeli karena tidak sesuainya barang dan/atau jasa yang
                    diterima pembeli, atau barang dan/atau jasa tidak pernah
                    diterima pembeli,{" "}
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    atau pembeli merasa tidak puas dengan barang dan/jasa yang
                    diterima,{" "}
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    dimana pembayaran oleh pembeli telah dilakukan, maka
                    Merchant wajib melakukan pengembalian dana (<em>refund</em>)
                    terhadap biaya yang sudah dibayarkan pembeli
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    <span style={{ fontFamily: '"Times New Roman",serif' }}>
                      .
                    </span>
                  </span>
                  <span style={{ fontSize: "12.0pt" }}> Merchant</span>
                  <span style={{ fontSize: "12.0pt" }}>
                    <span style={{ fontFamily: '"Times New Roman",serif' }}>
                      {" "}
                      berhak untuk
                    </span>
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    {" "}
                    menarik kembali barang dan/atau jasa yang dibeli.
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  Apabila terjadi permintaan pengembalian dana (
                  <em>chargeback</em>) oleh pembeli yang dikarenakan oleh adanya
                  kebijakan khusus dari principal dan/atau acquirer, penipuan,
                  tindak pidana lainnya atau terbukti pembeli tidak pernah
                  melakukan transaksi tersebut, maka Merchant memiliki tanggung
                  jawab penuh atas transaksi yang dikenakan <em>chargeback</em>{" "}
                  tersebut dan bersedia untuk membayar kerugian tersebut serta
                  melepaskan OnePay dari tanggung jawab apapun dari permintaan{" "}
                  <em>chargeback</em> tersebut dalam jangka waktu maksimal 14
                  (empat belas) hari kalender.
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  Dalam hal Merchant lalai terhadap kewajibannya untuk
                  membayarkan kembali <em>chargeback </em>tersebut, maka OnePay
                  dapat menempuh langkah-langkah hukum yang dibutuhkan
                </span>
              </span>
            </span>
          </span>
        </li>
      </ol>
      <p style={{ marginLeft: "48px", textAlign: "justify" }}>&nbsp;</p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ backgroundColor: "white" }}>
            <span style={{ fontFamily: "Calibri,sans-serif" }}>
              <span style={{ fontSize: "12.0pt" }}>
                <span style={{ color: "#212529" }}>KEWENANGAN OnePay</span>
              </span>
            </span>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <ol>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    OnePay mempunyai kewenangan untuk menentukan ruang lingkup{" "}
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>L</span>
                  <span style={{ fontSize: "12.0pt" }}>
                    ayanan yang disediakan termasuk, namun tidak terbatas pada
                    penghentian dan perubahan setiap{" "}
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    <span style={{ fontFamily: '"Times New Roman",serif' }}>
                      L
                    </span>
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>ayanan maupun </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    <span style={{ fontFamily: '"Times New Roman",serif' }}>
                      TnC
                    </span>
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    {" "}
                    tanpa adanya pemberitahuan kepada Merchant
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>.</span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    OnePay dapat mengubah atau memperbarui{" "}
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>k</span>
                  <span style={{ fontSize: "12.0pt" }}>
                    etentuan ini setiap waktu dengan mencantumkan pembaharuan{" "}
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>k</span>
                  <span style={{ fontSize: "12.0pt" }}>
                    etentuan pada platform OnePay dan berlaku efektif semenjak
                    dicantumkan. Selama Merchant menggunakan Layanan OnePay,
                    maka Merchant dianggap memahami dan menundukan diri pada{" "}
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>k</span>
                  <span style={{ fontSize: "12.0pt" }}>etentuan baru.</span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    OnePay berhak melakukan perubahan ataupun membatasi akses
                    maupun fitur pada setiap Merchant tanpa pemberitahuan
                    sebelumnya.
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    OnePay berhak untuk membatasi, memblokir, memperlambat,
                    menghapus atau mengakhiri pelayanan dari suatu akun,
                    melarang akses ke platform OnePay dan mengambil
                    langkah-langkah hukum untuk menjaga Merchant terdaftar atau
                    Merchant lain jika OnePay menganggap Merchant terdaftar
                    atau Merchant lain melanggar hukum-hukum yang berlaku,
                    melanggar hak milik intelektual dari pihak terkait, atau
                    melakukan suatu pelanggaran terhadap Ketentuan.
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Dalam hal Merchant diketahui dan terbukti menjual
                    barang-barang yang tidak sesuai Ketentuan
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    {" "}
                    dan/atau perundang-undangan yang berlaku
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    , maka OnePay selaku pemilik dan pengelola platform berhak
                    untuk menon-aktifkan kegiatan Merchant dengan atau tanpa
                    pemberitahuan sebelumnya.
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    OnePay dapat menggunakan nama dan logo Merchant dalam
                    materi pemasaran OnePay.
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    OnePay dapat menempuh jalur hukum yang tersedia apabila
                    terdapat suatu kegiatan atau tindakan Merchant yang dianggap
                    merugikan OnePay.{" "}
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
      </ol>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ backgroundColor: "white" }}>
            <span style={{ fontFamily: "Calibri,sans-serif" }}>
              <span style={{ fontSize: "12.0pt" }}>
                <span style={{ color: "#212529" }}>
                  KEPEMILIKAN LISENSI DAN KEKAYAAN INTELEKTUAL
                </span>
              </span>
            </span>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <ol>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  OnePay memiliki hak eksklusif terhadap hak atau lisensi atas
                  segala materi yang dimuat di dalam platform OnePay.
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Materi kekayaan intelektual platform OnePay termasuk, namun
                    tidak terbatas pada logo, teks, isi, foto-foto, video, audio
                    dan grafik-grafik, barang-barang dilindungi oleh hak cipta,
                    merek dagang, merek jasa, perjanjian internasional, dan/atau
                    hak kepemilikan lain dan undang-undang Republik Indonesia.
                    Platform OnePay juga dilindungi sebagai hasil karya
                    kolektif atau kompilasi berdasarkan Undang-undang Hak Cipta
                    Republik Indonesia atau Undang-undang dan perjanjian
                    lainnya. Semua artikel, kolom dan elemen lain yang merupakan
                    bagian dari layanan situs platform OnePay merupakan hasil
                    karya yang diberikan hak cipta.
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Penyerahan materi oleh Merchant ke layanan situs platform
                    OnePay menyebabkan timbulnya pengalihan hak yang bersifat
                    non-eksklusif, bebas-royalti, terus-menerus, tidak dapat
                    dibatalkan, dan sepenuhnya dapat di-sublisensi-kan oleh
                    OnePay untuk menggunakan, memperbanyak, mengubah,
                    mengadaptasi, mempublikasikan, menerjemahkan, menciptakan
                    hasil karya turunan dari, mendistribusikan, menyalin, dan
                    menampilkan isi materi tersebut di seluruh dunia dalam
                    bentuk media atau teknologi apapun yang diketahui saat ini
                    atau dikembangkan nanti. Merchant juga mengijinkan setiap
                    pihak ketiga untuk mengakses, menyimpan, memperbanyak materi
                    tersebut untuk digunakan sendiri oleh pihak ketiga. Merchant
                    memberikan hak kepada OnePay untuk menggunakan nama yang
                    diserahkan oleh Merchant terkait dengan materi yang telah
                    diserahkan.{" "}
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Merchant menyatakan dan menjamin bahwa Merchant memiliki
                    atau dengan cara lain mengendalikan semua hak atas materi
                    yang Merchant serahkan, bahwa materi yang diserahkan adalah
                    benar dan akurat, bahwa penggunaan materi yang diserahkan
                    tidak melanggar Ketentuan dan tidak akan menyebabkan
                    kerugian bagi setiap pihak ketiga dan bahwa Merchant akan
                    menjamin OnePay dan para pemasok, agen, direktur, pejabat,
                    karyawan, perwakilan, penerus, dan penerima pengalihannya
                    dari semua klaim yang disebabkan oleh materi yang Merchant
                    serahkan. OnePay dan para pemasok, agen, direktur, pejabat,
                    karyawan, perwakilan, penerus, dan penerima pengalihannya
                    tidak bertanggung jawab atas setiap materi yang diserahkan
                    oleh Merchant atau pihak ketiga manapun.
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
      </ol>
      <p style={{ marginLeft: "48px", textAlign: "justify" }}>&nbsp;</p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ backgroundColor: "white" }}>
            <span style={{ fontFamily: "Calibri,sans-serif" }}>
              <span style={{ fontSize: "12.0pt" }}>
                <span style={{ color: "#212529" }}>
                  PEMBATASAN KEWAJIBAN DAN TANGGUNG JAWAB
                </span>
              </span>
            </span>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <ol>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  Merchant setuju bahwa penggunaan OnePay oleh Merchant
                  dilakukan atas risiko sendiri dan mengakui apapun yang dimuat
                  dalam Ketentuan, termasuk tetapi tidak terbatas pada isi,
                  layanan-layanan, barang-barang, iklan-iklan yang disediakan
                  sebagaimana adanya dan sebagaimana tersedia dan bahwa OnePay
                  tidak membuat jaminan apapun jenisnya, baik secara tegas
                  maupun tersirat, sehubungan dengan Layanan termasuk tapi tidak
                  terbatas pada kelayakan jual, tidak adanya pelanggaran, hak
                  kepemilikan atau kelayakan untuk tujuan atau penggunaan
                  tertentu. OnePay tidak menjamin bahwa layanan situs platform
                  OnePay kompatibel dengan peralatan Merchant atau bahwa
                  layanan atau surel yang dikirimkan oleh OnePay atau
                  perwakilannya bebas dari kesalahan atau virus, worms atau
                  “Trojan horse,” atau setiap file berbahaya atau merusak
                  lainnya dan tidak bertanggung jawab atas setiap kerusakan yang
                  mungkin dialami Merchant sebagai akibat dari hal-hal tersebut.
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  Merchant setuju bahwa OnePay dan para pemasok, agen,
                  direktur, pejabat, karyawan, perwakilan, penerus, dan penerima
                  pengalihannya tidak bertanggung jawab atas: (i) setiap
                  kerugian atau kerusakan, baik yang disebabkan oleh kelalaian
                  OnePay, perusahaan induknya, atau afiliasinya, para pemasok,
                  agen, direktur, pejabat, karyawan, perwakilan, penerus, dan
                  penerima pengalihannya, atau dengan cara lain yang timbul
                  sehubungan dengan Layanan situs platform OnePay dan tidak
                  bertanggung jawab atas setiap hilangnya laba, kerugian,
                  kerugian karena hukuman, yang tidak disengaja atau yang
                  bersifat konsekuensial atau setiap klaim terhadap OnePay oleh
                  pihak lain atau; (ii) setiap kesalahan, kelalaian,
                  keterlambatan, atau setiap kegagalan lain dalam layanan situs
                  platform OnePay yang disebabkan oleh peralatan unitive
                  Merchant atau yang timbul dari penggunaan layanan oleh
                  Merchant pada peralatan tersebut. Isi situs web lain, layanan,
                  barang, atau iklan yang bisa dihubungkan atau diintegrasikan
                  ke layanan situs platform OnePay tidak dipelihara atau
                  dikendalikan oleh OnePay. OnePay tidak bertanggung jawab
                  atas ketersediaan, isi, atau akurasi situs web, layanan, atau
                  barang lain yang bisa dihubungkan / diintegrasikan /
                  diiklankan pada platform OnePay.
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  OnePay tidak:
                </span>
              </span>
            </span>
          </span>
          <ol style={{ listStyleType: "lower-alpha" }}>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ fontFamily: "Calibri,sans-serif" }}>
                    <span style={{ color: "#212529" }}>
                      membuat jaminan, baik secara tegas maupun tersirat,
                      sehubungan dengan penggunaan penghubung-penghubung atau
                      integrasi yang disediakan pada atau ke layanan situs
                      platform OnePay;
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ fontFamily: "Calibri,sans-serif" }}>
                    <span style={{ color: "#212529" }}>
                      menjamin ketepatan, kelengkapan, kegunaan atau kecukupan
                      setiap situs web, layanan, barang, atau iklan lain yang
                      bisa dihubungkan ke layanan situs platform OnePay atau;
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ fontFamily: "Calibri,sans-serif" }}>
                    <span style={{ color: "#212529" }}>
                      membuat setiap persetujuan atau dukungan, baik secara
                      tegas maupun tersirat, untuk setiap situs web, layanan,
                      barang, atau iklan lain yang bisa dihubungkan ke platform
                      OnePay
                    </span>
                    <span style={{ color: "#212529" }}>.</span>
                  </span>
                </span>
              </span>
            </li>
          </ol>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  OnePay tidak bertanggung jawab atas keandalan atau
                  keberlanjutan ketersediaan saluran telepon, layanan nirkabel,
                  media komunikasi, dan peralatan yang digunakan Merchant untuk
                  mengakses platform OnePay.
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  OnePay, para pemasok, agen, direktur, pejabat, karyawan,
                  perwakilan, penerus, dan penerima pengalihannya bertanggung
                  jawab kepada Merchant terhadap:{" "}
                </span>
              </span>
            </span>
          </span>
          <ol>
            <li style={{ listStyleType: "none" }}>
              <ol style={{ listStyleType: "lower-alpha" }}>
                <li style={{ textAlign: "justify" }}>
                  <span style={{ fontSize: "11pt" }}>
                    <span style={{ backgroundColor: "white" }}>
                      <span style={{ fontFamily: "Calibri,sans-serif" }}>
                        <span style={{ color: "#212529" }}>
                          ketidaktepatan atau kesalahan dalam atau peniadaan
                          dari platform OnePay termasuk pernyataan harga dan
                          data keuangan;
                        </span>
                      </span>
                    </span>
                  </span>
                </li>
                <li style={{ textAlign: "justify" }}>
                  <span style={{ fontSize: "11pt" }}>
                    <span style={{ backgroundColor: "white" }}>
                      <span style={{ fontFamily: "Calibri,sans-serif" }}>
                        <span style={{ color: "#212529" }}>
                          keterlambatan, kesalahan, atau gangguan dalam
                          transmisi situs platform OnePay atau;
                        </span>
                      </span>
                    </span>
                  </span>
                </li>
                <li style={{ textAlign: "justify" }}>
                  <span style={{ fontSize: "11pt" }}>
                    <span style={{ backgroundColor: "white" }}>
                      <span style={{ fontFamily: "Calibri,sans-serif" }}>
                        <span style={{ color: "#212529" }}>
                          kehilangan atau kerusakan yang timbul dari atau
                          disebabkan oleh keterlambatan, kesalahan, atau
                          gangguan tersebut, atau oleh setiap alasan kegagalan
                          lainnya.
                        </span>
                      </span>
                    </span>
                  </span>
                </li>
              </ol>
            </li>
          </ol>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  Pengetahuan OnePay, para pemasok, agen, direktur, pejabat,
                  karyawan, perwakilan, penerus dan penerima pengalihannya
                  terhadap adanya kemungkinan kerusakan langsung, tidak langsung
                  / konsekuensial, khusus atau tidak menyebabkan OnePay
                  bertanggung jawab terhadap kerugian Merchant, seperti tetapi
                  tidak terbatas pada hilangnya pendapatan atau laba yang
                  diperkirakan akan diperoleh atau hilangnya bisnis. OnePay
                  hanya bertanggung jawab atas jumlah kerugian nyata yang
                  dialami Merchant.
                </span>
              </span>
            </span>
          </span>
        </li>
      </ol>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ backgroundColor: "white" }}>
            <span style={{ fontFamily: "Calibri,sans-serif" }}>
              <span style={{ fontSize: "12.0pt" }}>
                <span style={{ color: "#212529" }}>
                  PENCUCIAN UANG DAN PENCEGAHAN PENDANAAN TERORISME
                </span>
              </span>
            </span>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <ol>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  Merchant dengan ini menyatakan dan menjamin dalam melakukan
                  kerjasama sebagaimana diatur dalam Ketentuan ini, Merchant
                  akan tunduk pada seluruh ketentuan dalam (i) Undang-undang No.
                  8 tahun 2010 tentang Pencegahan dan Pemberantasan Tindak
                  Pidana Pencucian Uang; (ii) Undang-undang No 9 tahun 2013
                  tentang Pencegahan dan Pemberantasan Tindak Pidana Pendanaan
                  Terorisme; dan (iii) Peraturan Bank Indonesia No.
                  19/10/PBI/2017 tentang Penerapan Anti Pencucian Uang dan
                  Pencegahan Pendanaan Terorisme bagi Penyelenggara Jasa Sistem
                  Pembayaran Selain Bank dan Penyelenggara Kegiatan Usaha
                  Penukaran Valuta Asing Bukan Bank beserta seluruh perubahannya
                  dari waktu ke waktu (“APU PPT”).
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  Apabila ditemukan dugaan bahwa Merchant melanggar ketentuan
                  dalam APU PPT, maka OnePay berhak untuk memutuskan Layanan
                  OnePay saat itu juga dan Merchant akan membebaskan OnePay
                  dari tuntutan apapun terkait dengan pelanggaran APU PPT
                  tersebut.
                </span>
              </span>
            </span>
          </span>
        </li>
      </ol>
      <p style={{ marginLeft: "48px", textAlign: "justify" }}>&nbsp;</p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ backgroundColor: "white" }}>
            <span style={{ fontFamily: "Calibri,sans-serif" }}>
              <span style={{ fontSize: "12.0pt" }}>
                <span style={{ color: "#212529" }}>GUGATAN HUKUM</span>
              </span>
            </span>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <ol>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  Dalam hal terdapat gugatan terhadap OnePay yang disebabkan
                  gangguan atau kesalahan penggunaan akun Merchant, maka
                  Merchant akan membebaskan OnePay, para pemasok, agen,
                  direktur, pejabat, karyawan, perwakilan, penerus, dan penerima
                  pengalihan OnePay dari setiap klaim, kerusakan,
                  pertanggungjawaban, segala biaya dan pengeluaran yang mungkin
                  timbul dari gangguan atau kesalahan penggunaan tersebut yang
                  termasuk namun tidak terbatas pada:
                </span>
              </span>
            </span>
          </span>
          <ol style={{ listStyleType: "lower-alpha" }}>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ color: "#212529" }}>
                    <span style={{ fontFamily: "Calibri,sans-serif" }}>
                      Penggunaan platform OnePay oleh Merchant atau seseorang
                      yang menggunakan akun Merchant.
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ color: "#212529" }}>
                    <span style={{ fontFamily: "Calibri,sans-serif" }}>
                      Pelanggaran terhadap Ketentuan oleh Merchant atau siapapun
                      yang menggunakan akun Merchant;
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ color: "#212529" }}>
                    <span style={{ fontFamily: "Calibri,sans-serif" }}>
                      Pelanggaran hak kekayaan intelektual terhadap pihak
                      ketiga;
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ color: "#212529" }}>
                    <span style={{ fontFamily: "Calibri,sans-serif" }}>
                      Pelanggaran terhadap privasi atau publisitas, nama baik
                      atau dengan cara lain menyebabkan kerugian atau kerusakan
                      kepada pihak ketiga;
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ color: "#212529" }}>
                    <span style={{ fontFamily: "Calibri,sans-serif" }}>
                      Pelanggaran terhadap segala bentuk ijin layanan situs
                      platform OnePay oleh Merchant atau seseorang yang
                      menggunakan akun Merchant;
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ color: "#212529" }}>
                    <span style={{ fontFamily: "Calibri,sans-serif" }}>
                      &nbsp;Kesalahan penafsiran atau pelanggaran atas
                      pernyataan atau jaminan yang dibuat oleh Merchant yang
                      dimuat dalam Ketentuan, dan;
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li style={{ textAlign: "justify" }}>
              <span style={{ fontSize: "11pt" }}>
                <span style={{ backgroundColor: "white" }}>
                  <span style={{ color: "#212529" }}>
                    <span style={{ fontFamily: "Calibri,sans-serif" }}>
                      Pelanggaran atas perjanjan atau kesepakatan yang harus
                      dilaksanakan oleh Merchant berdasarkan Ketentuan.{" "}
                    </span>
                  </span>
                </span>
              </span>
            </li>
          </ol>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  Merchant bertanggung jawab penuh terhadap segala tuntutan yang
                  mungkin timbul dan dengan ini membebaskan OnePay dari
                  tuntutan pihak ketiga
                </span>
              </span>
            </span>
          </span>
        </li>
      </ol>
      <p style={{ marginLeft: "48px", textAlign: "justify" }}>&nbsp;</p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ backgroundColor: "white" }}>
            <span style={{ fontFamily: "Calibri,sans-serif" }}>
              <span style={{ fontSize: "12.0pt" }}>
                <span style={{ color: "#212529" }}>FORCE MAJEURE</span>
              </span>
            </span>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ backgroundColor: "white" }}>
            <span style={{ fontFamily: "Calibri,sans-serif" }}>
              <span style={{ fontSize: "12.0pt" }}>
                <span style={{ color: "#212529" }}>
                  OnePay tidak bertanggung jawab kepada{" "}
                </span>
              </span>
              <span style={{ fontSize: "12.0pt" }}>
                <span style={{ color: "#212529" }}>Merchant dan p</span>
              </span>
              <span style={{ fontSize: "12.0pt" }}>
                <span style={{ color: "#212529" }}>
                  elanggan dengan cara apa pun atas kegagalan atau keterlambatan
                  dalam menjalankan kewajibannya berdasarkan persyaratan yang
                  timbul dari kejadian atau keadaan apa pun di luar kendali
                  OnePay yang wajar.
                </span>
              </span>
            </span>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ backgroundColor: "white" }}>
            <span style={{ fontFamily: "Calibri,sans-serif" }}>
              <span style={{ fontSize: "12.0pt" }}>
                <span style={{ color: "black" }}>DATA MERCHANT</span>
              </span>
            </span>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ backgroundColor: "white" }}>
            <span style={{ fontFamily: "Calibri,sans-serif" }}>
              <span style={{ fontSize: "12.0pt" }}>
                <span style={{ color: "black" }}>
                  Perihal hak dan tanggung jawab atas pengumpulan, penyimpanan,
                  dan penggunaan data Merchant yang dilakukan dalam lingkup
                  Layanan OnePay diatur dalam Kebijakan Privasi
                </span>
              </span>
            </span>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ backgroundColor: "white" }}>
            <span style={{ fontFamily: "Calibri,sans-serif" }}>
              <span style={{ fontSize: "12.0pt" }}>
                <span style={{ color: "black" }}>PENYELESAIAN SENGKETA</span>
              </span>
            </span>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <ol>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>Ketentuan</span>
                  <span style={{ fontSize: "12.0pt" }}> ini </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    dibuat sesuai dengan
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    {" "}
                    Hukum Republik Indonesia
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    {" "}
                    dan oleh karenanya para pihak yang disebutkan dalam
                    Ketentuan ini tunduk pada ketentuan hukum yang berlaku di
                    Republik Indonesia
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>.</span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Setiap kegiatan terkait dengan penggunaan platform OnePay;
                    baik penyelenggara
                  </span>
                  <span style={{ fontSize: "12.0pt" }}> maupun</span>
                  <span style={{ fontSize: "12.0pt" }}> Merchant</span>
                  <span style={{ fontSize: "12.0pt" }}>,</span>
                  <span style={{ fontSize: "12.0pt" }}>
                    {" "}
                    dilindungi secara hukum melalui Undang - Undang Republik
                    Indonesia No. 11 Tahun 2008 tentang Informasi dan Teknologi
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    {" "}
                    yang diubah melalui Undang-Undang Republik Indonesia No. 19
                    Tahun 2016
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>, </span>
                  <span style={{ fontSize: "12.0pt" }}>dan </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    Undang-Undang Republik Indonesia No. 19 Tahun 2002 tentang
                    Hak Cipta.
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>Apabila </span>
                  <span style={{ fontSize: "12.0pt" }}>terdapat</span>
                  <span style={{ fontSize: "12.0pt" }}>
                    {" "}
                    perbedaan pendapat dan/atau penafsiran maupun terjadi
                    perselisihan di antara{" "}
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    OnePay dan Merchant
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>, maka </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    para pihak tersebut
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    {" "}
                    sepakat untuk senantiasa menempuh penyelesaian secara
                    musyawarah dengan itikad baik untuk mencapai mufakat.
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>Apabila </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    OnePay dan Merchant
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    {" "}
                    tidak dapat menyelesaikan perselisihan melalui musyawarah
                    mufakat sebagaimana disebutkan dalam ayat sebelumnya, maka{" "}
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>
                    para pihak sepakat untuk menyelesaikan sengketa melalui
                  </span>{" "}
                  <span style={{ fontSize: "12.0pt" }}>
                    Badan Arbitrase Nasional Indonesia
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>.</span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ fontFamily: "Calibri,sans-serif" }}>
                <span style={{ color: "#212529" }}>
                  Ketentuan layanan ini dibuat dalam bahasa Indonesia dan bahasa
                  Inggris. Jika ada ketidakkonsistenan antara versi bahasa
                  Indonesia dan bahasa Inggris, maka versi Bahasa Indonesia akan
                  berlaku
                </span>
                <span style={{ color: "#212529" }}>.</span>
              </span>
            </span>
          </span>
        </li>
      </ol>
      <p style={{ marginLeft: "48px", textAlign: "justify" }}>&nbsp;</p>
      <p style={{ textAlign: "justify" }}>
        <span style={{ fontSize: "11pt" }}>
          <span style={{ backgroundColor: "white" }}>
            <span style={{ fontFamily: "Calibri,sans-serif" }}>
              <span style={{ fontSize: "12.0pt" }}>
                <span style={{ color: "black" }}>HAL-HAL UMUM</span>
              </span>
            </span>
          </span>
        </span>
      </p>
      <p style={{ textAlign: "justify" }}>&nbsp;</p>
      <ol>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    Merchant menerima Ketentuan ini serta tambahan atau setiap
                    perubahan atau pembaharuannya. Merchant memahami dan
                    mengetahui secara sadar bahwa{" "}
                  </span>
                  <span style={{ fontSize: "12.0pt" }}>OnePay</span>
                  <span style={{ fontSize: "12.0pt" }}>
                    {" "}
                    dapat mengubah Ketentuan sewaktu-waktu.
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
        <li style={{ textAlign: "justify" }}>
          <span style={{ fontSize: "11pt" }}>
            <span style={{ backgroundColor: "white" }}>
              <span style={{ color: "#212529" }}>
                <span style={{ fontFamily: "Calibri,sans-serif" }}>
                  <span style={{ fontSize: "12.0pt" }}>
                    OnePay dapat melakukan pembaruan fitur maupun software
                    platform sewaktu-waktu tanpa memberitahukan Merchant.{" "}
                  </span>
                </span>
              </span>
            </span>
          </span>
        </li>
      </ol>
      <p>&nbsp;</p>
    </div>
  );
}
