import moment from "moment";
import { IPFS_BANNERS } from "./data";
import { BigNumber, utils } from "ethers";
import makeBlockie from "ethereum-blockies-base64";
import { ADDRESS_ZERO } from "web3/constants";
import { uploadFiles } from "api/uploadApi";

export const MILLISECONDS_MINUTE = 60 * 1000;
export const MILLISECONDS_HOUR = MILLISECONDS_MINUTE * 60;
export const MILLISECONDS_DAY = MILLISECONDS_HOUR * 24;
export const MILLISECONDS_WEEK = MILLISECONDS_DAY * 7;
export const MILLISECONDS_MONTH = MILLISECONDS_DAY * 30;
export const MILLISECONDS_YEAR = MILLISECONDS_MONTH * 12;

export const calculatePercentageChange = (
  last: number | string,
  first: number | string,
): number => {
  // Convert to number and default to zero if undefined
  first = +first || 0;
  last = +last || 0;
  if (!first && !last) {
    return 0;
  }
  if (!first) {
    first = last > 1 ? 1 : 0.01;
  }
  return ((last - first) / first) * 100;
};

export const roundTimeUp = (timestamp: number, hourly: boolean): number => {
  const date = new Date(timestamp * 1000);
  if (hourly) {
    date.setHours(date.getHours() + Math.round(date.getMinutes() / 60));
    date.setMinutes(0, 0, 0);
    return (date.getTime() + MILLISECONDS_HOUR) / 1000;
  }
  date.setDate(date.getDate());
  date.setHours(0, 0, 0, 0);
  return date.getTime() / 1000;
};

export const TIMEFRAME_TO_SECONDS: { [key: string]: number } = {
  "24HR": Math.round((Date.now() - MILLISECONDS_DAY) / 1000),
  DAY: Math.round((Date.now() - MILLISECONDS_DAY) / 1000),
  "1W": Math.round((Date.now() - MILLISECONDS_WEEK) / 1000),
  WEEK: Math.round((Date.now() - MILLISECONDS_WEEK) / 1000),
  "1M": Math.round((Date.now() - MILLISECONDS_MONTH) / 1000),
  MONTH: Math.round((Date.now() - MILLISECONDS_MONTH) / 1000),
  "1Y": Math.round((Date.now() - MILLISECONDS_YEAR) / 1000),
  YEAR: Math.round((Date.now() - MILLISECONDS_YEAR) / 1000),
  // TODO: Figure out urql pagination technique to include all. Make all same as year for now
  ALL: Math.round((Date.now() - MILLISECONDS_YEAR) / 1000),
};

export const getShortenedAddress = (address: string, len = 6): string => {
  const shortenedAddress =
    address.substring(0, len + 2) + "..." + address.substring(address.length - len - 1);
  return shortenedAddress;
};

export const formatLargeNumber = (num: number | string): string => {
  num = Number(num);
  if (num >= 10 ** 12) {
    return `${formatNumber(num / 10 ** 12)}t`;
  }
  if (num >= 10 ** 9) {
    return `${formatNumber(num / 10 ** 9)}b`;
  }
  if (num >= 10 ** 6) {
    return `${formatNumber(num / 10 ** 6)}m`;
  }
  if (num >= 10 ** 5) {
    return `${formatNumber(num / 10 ** 3)}k`;
  }
  return formatNumber(num);
};

export const formatNumber = (num: number | string, decimals?: number): string => {
  if (typeof num === "string") num = num.replace(/,/g, "");
  if (!Number(num)) return "0"; // Don't append decimals to 0
  // If number contains 5 decimals than format with appropriate suffix
  if (+num >= 10 ** 5) return formatLargeNumber(Math.abs(+num));
  return (Math.floor(Math.abs(Number(num)) * 1_00) / 1_00).toLocaleString(undefined, {
    minimumFractionDigits: decimals ?? 2,
    maximumFractionDigits: decimals ?? 2,
  });
};

export const formatTickDate = (val: Date, timeframe: string): string => {
  if (timeframe === "24HR") {
    return moment(val).format("H:MM");
  } else if (timeframe === "1W" || timeframe === "1M") {
    return moment(val).format("M/D");
  } else if (timeframe === "1Y") {
    return moment(val).format("MMM");
  } else {
    moment(val).format("MM/YY");
  }
  return "";
};

export const base64ToFile = (file: {
  content: string;
  file_name: string;
  mime_type: string;
}): File => {
  let { content, file_name, mime_type } = file;
  content = content || "random.png";
  file_name = file_name || "random.png";
  mime_type = mime_type || "image.png";
  const bstr = atob(content);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);

  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }

  return new File([u8arr], file_name, { type: mime_type });
};

export const getFileDimensions = async (file: File): Promise<{ height: number; width: number }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    //Read the contents of Image File.
    reader.readAsDataURL(file);
    reader.onload = function (e) {
      //Initiate the JavaScript Image object.
      const image = new Image();

      //Set the Base64 string return from FileReader as source.
      image.src = e?.target?.result?.toString() || "";

      image.onload = function () {
        resolve({ height: image.height, width: image.width });
      };
    };
  });
};

export const formatCurrency = (value: string, currency: string): string => {
  if (currency.includes("USDC")) {
    return utils.formatUnits(value, 6).toLocaleString();
  } else {
    return utils.formatEther(value).toLocaleString();
  }
};

export const getRandomIpfsBanner = (): {
  height: number;
  width: number;
  mimeType: string;
  src: string;
} => {
  const random_index = Math.floor(Math.random() * 5);
  return IPFS_BANNERS[random_index];
};

type FileObject = {
  image: {
    original: {
      src: string;
      height: number;
      width: number;
      mimeType: string;
      size: number;
    };
  };
};

export const loadImage = async (blob: Blob): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    function onError() {
      reject(new Error("Failed to load image"));
    }

    const image = new Image();
    image.onerror = onError;
    image.onload = function () {
      resolve(image);
    };

    const reader = new FileReader();
    reader.onerror = onError;
    reader.onload = function (readerEvent) {
      if (readerEvent.target?.result == null) {
        onError();
      } else {
        image.src = readerEvent.target.result as string;
      }
    };
    reader.readAsDataURL(blob);
  });
};

export const handleDefaultImageUpload = async (
  file: File,
  onUpdateBasicProfile: (image: FileObject) => void,
): Promise<string | undefined> => {
  if (file) {
    let size = file.size;
    size = size / 1024 / 1024;
    if (size > 0.2) {
      alert("File too large. Image must be less than 200 KB.");
      return undefined;
    }
    const image = await loadImage(file);
    const uploadedFiles = await uploadFiles([file]);
    if (uploadedFiles.length === 0) {
      return undefined;
    }
    const fileObject = {
      original: {
        src: uploadedFiles[0].ipfsUri,
        height: image.height,
        width: image.width,
        mimeType: file.type,
        size: file.size,
      },
    };
    onUpdateBasicProfile({ image: fileObject });
    return fileObject.original.src;
  }

  return undefined;
};

export const getRandomAvatar = async (
  address: string,
): Promise<{
  height: number;
  width: number;
  mimeType: string;
  src: string;
}> => {
  const file_content = {
    content: makeBlockie(address || ADDRESS_ZERO).split(",")[1],
    file_name: "random_blockie",
    mime_type: "image.png",
  };
  const file = base64ToFile(file_content);
  const { height, width } = await getFileDimensions(file);
  const res = await handleDefaultImageUpload(file, () => null);
  return {
    height,
    width,
    mimeType: file.type,
    src: res || "",
  };
};
