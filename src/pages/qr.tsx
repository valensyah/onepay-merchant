import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import NotFoundPage from "./404";
import { useQRCode } from 'next-qrcode';
import { Flex, Image as ImageChakra, Spinner } from "@chakra-ui/react";
import axios from "axios";

const qr_sandbox = process.env.QR_SANDBOX;

export async function getServerSideProps(context: any) {
    let trans_id;
    try {
        trans_id = context.query.id;
    } catch (err: any) {
      console.log(err);
      return {
        notFound: true,
      };
    } finally {
        if (trans_id === undefined) {
            return {
                notFound: true,
            };
        } else {
            return {
                props: {
                    trans_id,
                    qr_sandbox
                }
            };
        }
    }
  }

export default function qr (props: any) {
    const { Image } = useQRCode();
    const [loading, setLoading] = useState<boolean>(false);
    const [qrString, setQrString] = useState<string>(' ' as any);
    const [isFound, setIsFound] = useState<boolean>(false);

    console.log(props.trans_id)
    console.log(props.qr_sandbox)

    async function getQrText() {
        setLoading(true);
        try {
            if (props.trans_id === 'test') {
                setQrString(props.qr_sandbox);
                setIsFound(true);
            } else {
                setQrString((await axios.get(`/qr/${props.trans_id}`)).data.qris_text);
                setIsFound(true);
            }   
        } catch (error) {
            window.location.href = '/404'
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getQrText();
    }, []);

    return (
                <Flex 
                    gap={'12px'}
                    direction={'column'}
                    alignItems={'center'}>
                    <ImageChakra 
                        src={'/payment_logos/qris.png'}
                        objectFit={'contain'}
                        w={'170px'}
                        mx={'auto'}
                    />
                    {loading && (
                        <Flex
                        w={'100%'}
                        h={'100%'}
                        align={'center'}
                        justify={'center'}
                        position={'absolute'}
                        bg={'#FFF9'}
                        >
                        <Spinner mt={'30px'} color="blue" />
                        </Flex>
                    )}
                    {isFound &&  <Image
                        text={qrString}
                        options={{
                            type: 'image/jpeg',
                            quality: 0.3,
                            errorCorrectionLevel: 'M',
                            margin: 3,
                            scale: 4,
                            width: 450,
                            color: {
                                dark: '#000000',
                                light: '#FFFFFF',
                            },
                        }}
                    />}
                   
                </Flex>
            
    )
}