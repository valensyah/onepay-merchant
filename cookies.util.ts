import { csrf, setup } from "@/csrf";
import { Merchant } from "data-design/src/entity/Merchant.entity";
import axios from "axios";
import cookie from "cookie"
import { GetServerSidePropsContext, GetServerSidePropsResult } from "next";
import { useCookies } from "react-cookie";
import { MerchantUser } from "data-design/src/entity/MerchantUser.entity";
import { LegalEntityPICDataType } from "data-design/src/entity/LegalEntityPIC.entity";

const cookies_name = process.env.KUE_NAME ?? 'e-gate-cookies';

export function getServerTokenCookie(req: any): string | undefined {
  return req.cookies[cookies_name];
}

async function checkRole(access: string[], profile: GetProfile) {
  console.log('Role:', profile.merchantUser.role);
  console.log('Access:', access);
  if (!access.includes(profile.merchantUser.role)) {
    return "UNAUTHORIZED";
  }

  return "AUTHORIZED";
}

export interface GetProfile {
  merchant: Merchant,
  merchantUser: MerchantUser
}

async function _getServerSideProps(req: any, page_name: any): Promise<GetServerSidePropsResult<WithMerchantPageProps>> {
  let profile: GetProfile;

  try {
    profile = (await axios.get('/profile', {
      headers: {
        Cookie: JSON.stringify(req.cookies).replace(/[{}]/g, '').replace(/,/g, '; ').replace(/[{}"]/g, '').replace(/:/g, "=")
      }
    })).data;
  } catch (err: any) {
    console.log(err);
    return NEXT_ERROR_RETURN;
  }

  if (page_name === 'Onboarding') {
    if (profile.merchant.status === 'VERIFIED' || profile.merchant.status === 'WAITING' || profile.merchant.status === 'ON_MERCHANT_OPERATION' || profile.merchant.status === 'ON_RISK_APU_PPT' || profile.merchant.status === 'ON_IT') {
      return {
          redirect: {
            destination: '/main',
            permanent: false
          }
      }
    }
  } else if (page_name === 'Setting-User-Management') {
    const access = ["ADMIN"];
    const roleCheck = await checkRole(access, profile);
    if (roleCheck === "UNAUTHORIZED") {
      return {
        redirect: {
          destination: '/main',
          permanent: false
        }
      }
    }
  } else if (page_name === 'Transaction') {
    const access = ["ADMIN", LegalEntityPICDataType.FINANCE, LegalEntityPICDataType.BUSINESS];
    const roleCheck = await checkRole(access, profile);
    if (roleCheck === "UNAUTHORIZED") {
      return {
        redirect: {
          destination: '/main',
          permanent: false
        }
      }
    }
  } else if (page_name === 'Finance') {
    const access = ["ADMIN", LegalEntityPICDataType.FINANCE, LegalEntityPICDataType.BUSINESS];
    const roleCheck = await checkRole(access, profile);
    if (roleCheck === "UNAUTHORIZED") {
      return {
        redirect: {
          destination: '/main',
          permanent: false
        }
      }
    }

    if (profile.merchant.type === "SANDBOX") {
      return {
        redirect: {
          destination: '/main',
          permanent: false
        }
      }
    }
  } else if (page_name === 'Integrations') {
    const access = ["ADMIN", LegalEntityPICDataType.TECHNICAL];
    const roleCheck = await checkRole(access, profile);
    if (roleCheck === "UNAUTHORIZED") {
      return {
        redirect: {
          destination: '/main',
          permanent: false
        }
      }
    }
  } else if (page_name === 'Fee-Schema') {
    const access = ["ADMIN", LegalEntityPICDataType.FINANCE, LegalEntityPICDataType.BUSINESS];
    const roleCheck = await checkRole(access, profile);
    if (roleCheck === "UNAUTHORIZED") {
      return {
        redirect: {
          destination: '/main',
          permanent: false
        }
      }
    }
  } else if (page_name === 'Settlement') {
    const access = ["ADMIN", LegalEntityPICDataType.FINANCE];
    const roleCheck = await checkRole(access, profile);
    if (roleCheck === "UNAUTHORIZED") {
      return {
        redirect: {
          destination: '/main',
          permanent: false
        }
      }
    }

    if (profile.merchant.type === "SANDBOX") {
      return {
        redirect: {
          destination: '/main',
          permanent: false
        }
      }
    }
  } else if (page_name.toLowerCase() === 'withdraw') {
    const access = ["ADMIN"];
    const roleCheck = await checkRole(access, profile);
    if (roleCheck === "UNAUTHORIZED") {
      return {
        redirect: {
          destination: '/main',
          permanent: false
        }
      }
    }
    if (profile.merchant.type === "SANDBOX") {
      return {
        redirect: {
          destination: '/main',
          permanent: false
        }
      }
    }
  }
  return {
    props: {
      merchant: profile.merchant,
      merchantUser: profile.merchantUser,
      cookie: req.headers.cookie
    }
  }
}

export const getServerSideProps = setup(async (context: any, page_name: any) => {
  return _getServerSideProps(context, page_name);
});

function getIpFromRequest(req: any): string{
  const forwardedFor = req.headers['x-forwarded-for']

  if (forwardedFor) {
    const ipList = forwardedFor.split(',')
    return ipList[0].trim()
  } else if (req.socket && req.socket.remoteAddress) {
    return req.socket.remoteAddress
  } else {
    return ''
  }
}

export const generateGetServerSideProps = (page_name: string) => setup(async (context: any) => {
  const token = getServerTokenCookie(context);
  console.log(token)
  console.log('Page Name:',page_name)

  if (token) {
    try {
      const ipAddress = getIpFromRequest(context);
      const userAgent = context.headers['user-agent'];
      await axios.post('/activity-log', {
        page_name,
        ipAddress,
        userAgent
      }, {
        headers: {
          // 'Authorization': `Bearer ${token}`,
          Cookie: JSON.stringify(context.cookies).replace(/[{}]/g, '').replace(/,/g, '; ').replace(/[{}"]/g, '').replace(/:/g, "=")
        }
      });
    } catch (err: any) {
      console.log(err);
      return NEXT_ERROR_RETURN;
    }
  }
  return _getServerSideProps(context, page_name);
});

export const NEXT_ERROR_RETURN = {
  redirect: {
    destination: '/login',
    permanent: false
  }
};

export interface WithMerchantPageProps {
  merchant: Merchant
  merchantUser: MerchantUser
  cookie: string
}
