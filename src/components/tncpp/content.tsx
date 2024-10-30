import { ChakraProvider, CSSReset, Box, Flex, Image, Text, Link, Button, Heading } from '@chakra-ui/react';
import { Navbar } from '../navbar/Navbar';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Tnc, TncType } from 'data-design/src/entity/TNC.entity';
enum SwitchOptions {
    OPTION1 = 'Indonesia',
    OPTION2 = 'English',
}
export default function content(tnc: boolean) {
    const [activeOption, setActiveOption] = useState<SwitchOptions>(
        SwitchOptions.OPTION1,
    );
    const [showIDN, setShowIDN] = useState(true);
    const [showENG, setShowENG] = useState(false);
    const [Indonesia, setIndonesia] = useState<Tnc>();
    const [English, setEnglish] = useState<Tnc>();
    
    const handleSwitchClick = async (option: SwitchOptions) => {
        setActiveOption(option);
        if (option === 'Indonesia') {
          setShowIDN(true);
          setShowENG(false);
        } else if (option === 'English') {
          setShowIDN(false);
          setShowENG(true);
        }
      };
    const boxStyle = {
        boxShadow: '5px 5px 10px rgba(0, 0, 0, 0.5)',
        padding: '15px',
        margin: '0px 30px',
    };
    async function init() {
        try {
            setIndonesia((await axios.get(`/tnc/${tnc ? TncType.TNC_INDONESIA : TncType.PRIVACY_POLICY_INDONESIA}`)).data);
            setEnglish((await axios.get(`/tnc/${tnc ? TncType.TNC_ENGLISH : TncType.PRIVACY_POLICY_ENGLISH}`)).data);
        } catch (err: any) {
            // alert(err.response.data.toString());
        } finally {

        }
    }
    useEffect(() => {
        init();
    }, []);
    return (
        <>
        <style global jsx>
        {`
          .SwitchContainer {
            display: flex;
            background-color: white;
            border-style: solid;
            border-width: 1px;
            border-color: #d8d7d7;
            align-items: center;
            border-radius: 35px;
            width: max-content;
            height: max-content;
            margin-bottom: 2em;
          }
          .ToggleItem {
            height: 40px;
            width: 80px;
            display: flex;
            border-radius: 35px;
            align-items: center;
            justify-content: center;
            padding: 8px 64px;
            cursor: pointer;
          }
          .Text {
            font-family: Manrope;
            font-size: 16px;
            font-weight: 700;
          }
          h1 {
            color: #000000;
            font-family: Manrope;
            font-weight: 700;
          }
          p {
            font-family: Manrope;
            font-weight: 400;
          }
        `}
        </style>
        <div>
            <Navbar></Navbar>
            {/* <div className="SwitchContainer">
                <div
                    className="ToggleItem"
                    style={{
                            backgroundColor:
                                activeOption === SwitchOptions.OPTION1 ? '#E5F0FF' : 'white',
                        }}
                        onClick={() => handleSwitchClick(SwitchOptions.OPTION1)}
                        >
                    <div
                        className={'Text'}
                        style={{
                            color:
                            activeOption === SwitchOptions.OPTION1
                            ? '#005BD4'
                            : '#A6A0A0',
                        }}
                        >
                        Indonesia
                    </div>
                </div>
                <div
                    className="ToggleItem"
                    style={{
                        backgroundColor:
                        activeOption === SwitchOptions.OPTION2 ? '#E5F0FF' : 'white',
                    }}
                    onClick={() => handleSwitchClick(SwitchOptions.OPTION2)}
                    >
                    <div
                        className={'Text'}
                        style={{
                            color:
                            activeOption === SwitchOptions.OPTION2
                            ? '#005BD4'
                            : '#A6A0A0',
                        }}
                        >
                        English
                    </div>
                </div>
            </div> */}
            <Flex align={'center'} gap={'16px'} padding={'30px'}>
                <Image src={'/icons/' + (tnc ? 'icon-tnc' : 'icon-pp') + '.png'} width={'100px'} />
                <Text color={'#E70000'} fontSize={'45px'} fontWeight={'bold'}>{tnc ? 'Syarat dan Ketentuan' : 'Kebijakan Privasi'}</Text>
            </Flex>
            <div className='box' style={boxStyle}>
                <div
                    style={{
                        display: showIDN ? 'block' : 'none',
                    }}
                    dangerouslySetInnerHTML={{ __html: Indonesia?.text || '' }}
                    >
                </div>
                <div
                    style={{
                        display: showENG ? 'block' : 'none',
                    }}
                    dangerouslySetInnerHTML={{ __html: English?.text || '' }}
                    >
                </div>
            </div>
            {/* {tnc ? tnc_content() : pp_content()} */}
        </div>
                    </>
    )
}