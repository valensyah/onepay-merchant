import { EmotionCacheProvider } from '@/EmotionCacheProvider'
import { DateRangeProvider } from '@/hooks/useDateRange'
import '@/styles/globals.css'
// pages/_app.js
import { ChakraProvider } from '@chakra-ui/react'

// 1. Import the extendTheme function
import { extendTheme } from '@chakra-ui/react'
import axios from 'axios'
import Head from 'next/head'

// 2. Extend the theme to include custom colors, fonts, etc
const colors = {
    brand: {
        900: '#1a365d',
        800: '#153e75',
        700: '#2a69ac',
    },
    tableStrip: {
        100: "#F7F7FC",
    },
    lime: {
        50: '#f2ffde',
        100: '#defcb2',
        200: '#caf884',
        300: '#b5f554',
        400: '#a1f226',
        500: '#88d90d',
        600: '#69a905',
        700: '#4a7801',
        800: '#2b4800',
        900: '#0b1900',
    }
}

const fonts = {
    heading: `'Manrope', sans-serif`,
    body: `'Manrope', sans-serif`,
}

const components = {
    Popover: {
        variants: {
            responsive: {
                content: { width: "unset", marginLeft: "2.3em", marginRight: "2.3em" },
            },
        },
    },
}

const theme = extendTheme({ colors, fonts, components });

axios.defaults.baseURL = process.env.NEXT_PUBLIC_BACKEND_URL;
axios.defaults.headers.post['Content-Type'] = 'application/json';
axios.defaults.headers.put['Content-Type'] = 'application/json';
axios.defaults.withCredentials = true;
axios.defaults.headers.common['Access-Control-Allow-Origin'] = '*';

// 3. Pass the `theme` prop to the `ChakraProvider`
function MyApp({ Component, pageProps }: any) {
    return (
        <EmotionCacheProvider nonce='57512c2269b24147b5305b4ea9cdcda2'>
            <ChakraProvider theme={theme}>
                <Head>
                    <title>
                        {process.env.NEXT_PUBLIC_SYSTEM_NAME ?? 'Payment Gateway Merchant'}
                    </title>
                    <meta name="viewport" content="width=device-width, initial-scale=1" />
                    <link rel="icon" href={'/icons/favicon.svg'} type="image/icon type"></link>
                </Head>
                <DateRangeProvider>
                    <Component {...pageProps} />
                </DateRangeProvider>
            </ChakraProvider>
        </EmotionCacheProvider>
    )
}

export default MyApp;
