import { setup } from '@/csrf';
import { Flex, Spinner } from '@chakra-ui/react';
import axios from 'axios';
import { Tnc, TncType } from 'data-design/src/entity/TNC.entity';
import { useEffect, useState } from 'react';

enum SwitchOptions {
  OPTION1 = 'Indonesia',
  OPTION2 = 'English',
}

export default function tnc_content() {
  const [activeOption, setActiveOption] = useState<SwitchOptions>(
    SwitchOptions.OPTION1,
  );
  const [showIDN, setShowIDN] = useState(true);
  const [showENG, setShowENG] = useState(false);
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

  const [tncIndonesia, setTncIndonesia] = useState<Tnc>();
  const [tncEnglish, setTncEnglish] = useState<Tnc>();

  async function init() {
    try {
      setTncIndonesia((await axios.get(`/tnc/${TncType.TNC_INDONESIA}`)).data);
      setTncEnglish((await axios.get(`/tnc/${TncType.TNC_ENGLISH}`)).data);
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
          .box{
            box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.5);
            padding: 15px;
          }
        `}
      </style>
      <div id="content">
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
        <></>
        <div style={{ display: 'flex', marginBottom: '20px' }}>
          <img src='/icons/icon-pp.png' width='45px' />
          <h1 style={{ color: '#e70000', paddingLeft: '10px', fontSize:'30px' }}>Syarat dan Ketentuan</h1><br />
        </div>
        <div className='box'>
          <div
            style={{
              display: showIDN ? 'block' : 'none',
            }}
            dangerouslySetInnerHTML={{ __html: tncIndonesia?.text || '' }}
          >
          </div>
          <div
            style={{
              display: showENG ? 'block' : 'none',
            }}
            dangerouslySetInnerHTML={{ __html: tncEnglish?.text || '' }}
          >
          </div>
        </div>
      </div>
    </>
  );
}
