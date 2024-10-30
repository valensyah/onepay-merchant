import { parseCookie } from "@/util";

const cookies_name = process.env.KUE_NAME ?? 'e-gate-cookies';

export async function getServerSideProps(context: any) {
  console.log(context.req.headers);
  if (context.req.headers.cookie) {
    const objCookie = parseCookie(context.req.headers.cookie);
    if (objCookie[cookies_name]) {
        return {
            redirect: {
              destination: '/main',
              permanent: false
            }
        }
    } else {
        return {
            redirect: {
              destination: '/login',
              permanent: false
            }
          }
    }
  } else {
    return {
        redirect: {
          destination: '/login',
          permanent: false
        }
      }
  }
}

export default function Home() {
    return (
        <></>
    )
}