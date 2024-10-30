import {
  createStandaloneToast,
  ToastOptions,
  ToastPosition,
  useToast,
  UseToastOptions,
} from '@chakra-ui/react';

export interface IPagination<T> {
  total: number;
  data: T[];
}

export interface IPaginationDisbursement<T> {
  total: number;
  data: T[];
  total_amount: number;
}

export function openExcelBuffer(
  buffer: any,
  filename: string = new Date().getTime().toString(),
) {
  const blob = new Blob([buffer]);
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.download = `${filename}.xlsx`;
  link.click();
}

export interface AdminLogData {
  headers: {
    host: string;
    connection: string;
    'accesscontrol-allow-origin': string;
    accept: string;
    'secch-ua': string;
    'secch-ua-mobile': string;
    authorization: string;
    useragent: string;
    'secch-ua-platform': string;
    origin: string;
    'secfetch-site': string;
    'secfetch-mode': string;
    'secfetch-dest': string;
    referer: string;
    acceptencoding: string;
    acceptlanguage: string;
    cookie: string;
    'ifnone-match': string;
  };
  method: string;
  url: string;
  httpVersion: string;
  body: object;
  path: string;
  protocol: string;
  query: object;
  hostname: string;
  ip: string;
  originalUrl: string;
  params: object;
}

function fallbackCopyTextToClipboard(text: string) {
  var textArea = document.createElement('textarea');
  textArea.value = text;

  // Avoid scrolling to bottom
  textArea.style.top = '0';
  textArea.style.left = '0';
  textArea.style.position = 'fixed';

  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  try {
    var successful = document.execCommand('copy');
    var msg = successful ? 'successful' : 'unsuccessful';
    console.log('Fallback: Copying text command was ' + msg);
  } catch (err) {
    console.error('Fallback: Oops, unable to copy', err);
  }

  document.body.removeChild(textArea);
}

export function copyTextToClipboard(text: string) {
  if (!navigator.clipboard) {
    fallbackCopyTextToClipboard(text);
    return;
  }

  navigator.clipboard.writeText(text).then(
    function () {
      console.log('Async: Copying to clipboard was successful!');
    },
    function (err) {
      console.error('Async: Could not copy text: ', err);
    },
  );
}

export interface CookieObject {
  [key: string]: string;
}

export function parseCookie(cookieString: string): CookieObject {
  const cookieArray = cookieString.split('; ');
  const cookieObject: CookieObject = {};

  cookieArray.forEach((cookie) => {
    const [key, value] = cookie.split('=');
    cookieObject[key] = value;
  });

  return cookieObject;
}

export const defaultErrorToastProps: UseToastOptions = {
  position: "top" as ToastPosition,
  duration: 5000,
  isClosable: true,
  title: 'Error',
  status: 'error',
};

export const defaultSuccessToastProps: UseToastOptions = {
  position: "top" as ToastPosition,
  duration: 5000,
  isClosable: true,
  title: 'Success',
  status: 'success',
};
