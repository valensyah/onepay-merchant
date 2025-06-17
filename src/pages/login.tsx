import { AButton } from "@/components/button/AButton";
import { XForm } from "@/components/form/XForm";
import { ModalInfo, OnModalReady } from "@/components/modal/ModalInfo";
import { ModalLoginNotVerified } from "@/components/modal/ModalLoginNotVerified";
import { StaticBackground } from "@/components/StaticBackground";
import { setup } from "@/csrf";
import { defaultErrorToastProps } from "@/util";
import {
  Box,
  Button,
  Card,
  CardBody,
  Center,
  Checkbox,
  Fade,
  Flex,
  FormControl,
  FormLabel,
  Image,
  Link,
  SimpleGrid,
  Switch,
  Text,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import axios from "axios";
import { useEffect, useState } from "react";
import { parseCookie } from "@/util";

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

export namespace LoginDTO {
  export interface LoginRequestData {
    merchant_id: string;
    email: string;
    password: string;
  }
}

export default function LoginPage() {
  const [login_data, setLoginData] = useState<LoginDTO.LoginRequestData>({
    merchant_id: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  const { isOpen, onToggle } = useDisclosure();
  const [modal, setModal] = useState<OnModalReady>();
  const toast = useToast();

  async function login() {
    setLoading(true);
    if (login_data.email.length == 0 && login_data.password.length == 0) {
      toast({
        description: "Email dan password tidak boleh kosong",
        ...defaultErrorToastProps,
      });
      setLoading(false);
      return;
    } else {
      if (login_data.email.length == 0) {
        toast({
          description: "Email tidak boleh kosong",
          ...defaultErrorToastProps,
        });
        setLoading(false);
        return;
      } else if (login_data.password == "") {
        toast({
          description: "Password tidak boleh kosong",
          ...defaultErrorToastProps,
        });
        setLoading(false);
        return;
      }
    }
    if (login_data.merchant_id.length == 0 && isOpen) {
      toast({
        description: "Merchant Code tidak boleh kosong",
        ...defaultErrorToastProps,
      });
      setLoading(false);
      return;
    }
    try {
      const token = (await axios.post("/login", login_data)).data;
      window.location.href = `/otp-auth?token=${token}&email=${login_data.email}`;
    } catch (err: any) {
      console.log(err);
      if (err.response.data.toString() == "Email anda belum terverifikasi") {
        modal?.open();
      } else {
        toast({
          description: err.response.data.toString(),
          ...defaultErrorToastProps,
        });
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!isOpen) {
      setLoginData({
        ...login_data,
        merchant_id: "",
      });
    }
  }, [isOpen])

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
          <Text fontWeight={700} fontFamily={"Arial"} fontSize="3xl">
            Sign in to your account
          </Text>
          <Text fontWeight={400} fontFamily={"Arial"} fontSize="lg" mb={"4%"}>
            Welcome back, have a nice day!
          </Text>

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

          <Flex alignItems={"center"} gap="2">
            <Switch colorScheme="blue" onChange={onToggle} id="pic"></Switch>
            <FormLabel htmlFor="pic" my={"auto"} cursor={"pointer"}>
              Login as PIC
            </FormLabel>
          </Flex>
          {/* <Button borderRightRadius="0">Button 1</Button> */}
          {isOpen && (
            <XForm
              forms={[
                {
                  label: "Merchant Code",
                  key: "merchant_code",
                  placeholder: "Merchant Code",
                  type: "text",
                  value: login_data.merchant_id,
                  onChange(merchant_id: string) {
                    setLoginData({
                      ...login_data,
                      merchant_id,
                    });
                  },
                  onKeyDown(e: any) {
                    if (e.key === "Enter") {
                      login();
                    }
                  },
                },
              ]}
            />
          )}
          <XForm
            forms={[
              {
                label: "Email",
                key: "email",
                placeholder: "Your email address..",
                type: "text",
                value: login_data.email,
                onChange(email: string) {
                  setLoginData({
                    ...login_data,
                    email,
                  });
                },
                onKeyDown(e: any) {
                  if (e.key === "Enter") {
                    login();
                  }
                },
              },
              {
                label: "Password",
                key: "password",
                placeholder: "Type your secret password..",
                type: "password",
                value: login_data.password,
                onChange(password: string) {
                  setLoginData({
                    ...login_data,
                    password,
                  });
                },
                onKeyDown(e: any) {
                  if (e.key === "Enter") {
                    login();
                  }
                },
              },
            ]}
          />
          <Link
            alignSelf={"flex-end"}
            fontWeight={600}
            fontSize={15}
            color={"#2394E5"}
            href={
              login_data.email
                ? `/forgot-password?email=${login_data.email}`
                : "/forgot-password"
            }
          >
            Forgot Password ?
          </Link>
          <AButton
            isLoading={loading}
            onClick={login}
            color={"white"}
            bg={"#2394E5"}
            _hover={{
              bg: "#0161A5",
            }}
            borderRadius={"8px"}
          >
            Sign in
          </AButton>
          <Flex mt={"48px"} alignItems={"center"} justify={"center"}>
            <Text alignSelf={"flex-end"} fontWeight={600} fontSize={15}>
              Don't have an account?
            </Text>
            <Link
              fontWeight={600}
              fontSize={15}
              color={"#2394E5"}
              href={"/register"}
              ml={"1%"}
            >
              Sign Up
            </Link>
          </Flex>
        </Flex>
      </Flex>
      <Flex flex={1} hideBelow={"991px"} zIndex={-1} height={"100vh"}>
        <Flex flex={1} bg={"white"} flexDirection={"column"}>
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
      <ModalInfo
        title={""}
        setOnModalReady={setModal}
        borderRadius={"32px"}
        mdWidth={550}
      >
        <ModalLoginNotVerified
          email={login_data.email}
          onClose={modal?.close}
        />
      </ModalInfo>
    </SimpleGrid>
  );
}
