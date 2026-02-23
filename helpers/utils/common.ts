import { deleteCookie, getCookie, setCookie } from "cookies-next";
import moment from "moment";
import {
  DOMAIN_URL,
  FCM_TOKEN,
  some,
  TEACHER_REFRESH_TOKEN,
  TEACHER_TOKEN,
} from "../constants/constants";
import { logout } from "../api/account";

const has = Object.prototype.hasOwnProperty;
export const isEmpty = (prop: any) => {
  return (
    prop === null ||
    prop === undefined ||
    (has.call(prop, "length") && prop.length === 0) ||
    (prop.constructor === Object && Object.keys(prop).length === 0)
  );
};
export function getRandomInt(min: number, max: number, except?: number[]) {
  let result = Math.floor(Math.random() * (max - min)) + min;
  while (except?.includes(result)) {
    result = Math.floor(Math.random() * (max - min)) + min;
  }
  return result;
}
export const isMobileDevice = (UA?: any) => {
  try {
    const userAgent =
      UA || navigator.userAgent || navigator.vendor || (window as any).opera;
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|WPDesktop/i.test(
      userAgent
    );
  } catch (e) {
    return false;
  }
};
export function isEmailValid(email: string) {
  // let re = /^[a-zA-Z0-9_\\.\\+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-\\.]+$/
  let re = /^[\w-\\.]+@([\w-]+\.)+[\w-]{2,4}$/;
  return re.test(email);
}

export function convertMiniSecond(time: number, type: string) {
  const result = moment.utc(time).format(type);
  return result;
}
export const secToHHMMSS = (secs: number) => {
  const hours = Math.floor(secs / 3600);
  const minutes = Math.floor(secs / 60) % 60;
  const seconds = secs % 60;

  return [hours, minutes, seconds]
    .map((v) => (v < 10 ? "0" + v : v))
    .filter((v, i) => v !== "00" || i > 0)
    .join(":");
};
export const removeDuplicate = (arr: any[], key?: string) => {
  return [...new Map(arr.map((item) => [item[key || "id"], item])).values()];
};
export const removeDuplicateString = (arr: string[]) => {
  return [...new Set(arr)];
};
export const addSpellCheck = (answer: string, errors: Array<any>) => {
  let result: Array<any> = [];
  if (!isEmpty(errors)) {
    errors.forEach((el: any, index: number) => {
      if (index === 0) {
        result.push({
          text: answer.substring(0, Number(el?.fromIndex)),
          isCorrect: true,
        });
      } else {
        const prevText = answer.substring(
          Number(errors[index - 1]?.toIndex) + 1,
          Number(el?.fromIndex)
        );
        result.push({ text: prevText, isCorrect: true });
      }
      result.push({
        ...el,
        text: el?.error,
        isCorrect: false,
        color:
          el.type === "grammar"
            ? "#F01843"
            : el.type === "vocabulary" || el.type === "spelling"
            ? "#0CB0F0"
            : "#F09530",
      });
      if (index === errors.length - 1)
        result.push({
          text: answer.substring(Number(el?.toIndex) + 1, answer.length),
          isCorrect: true,
        });
    });
  } else {
    result.push({
      text: answer,
      isCorrect: true,
    });
  }
  return result;
};

export const joinArrayOfString = (
  stringArr: Array<string> = [],
  splitStr: string = ""
) => {
  return stringArr.join(splitStr);
};
export const isScrolledIntoView = (el: HTMLElement) => {
  const rect = el.getBoundingClientRect();
  const elemTop = rect.top;
  const elemBottom = rect.bottom;
  return elemTop >= 0 && elemBottom <= window.innerHeight;
};
export const isNumber = (str: string) => {
  const numberRegex = /^[0-9]+$/;
  return str.match(numberRegex);
};
export const isMobileTablet = (userAgent: any) => {
  return /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Windows Phone/i.test(
    userAgent
  );
};
export const replaceAll = (str: any, find: string, replace: string) => {
  if (isEmpty(str)) return str;
  return str.replace(new RegExp(find, "g"), replace);
};

export function debounce<F extends (...args: any[]) => any>(
  func: F,
  delay: number
): (...args: Parameters<F>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null;

  return function debouncedFunction(...args: Parameters<F>) {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
}
export const removeEmptyFields = (obj: some) => {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, v]) => !isEmpty(v))
  );
};

export const stringNoSign = (str: string) => {
  if (str) {
    str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
    str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
    str = str.replace(/ì|í|ị|ỉ|ĩ/g, "i");
    str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
    str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
    str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
    str = str.replace(/đ/g, "d");
    str = str.replace(/À|Á|Ạ|Ả|Ã|Â|Ầ|Ấ|Ậ|Ẩ|Ẫ|Ă|Ằ|Ắ|Ặ|Ẳ|Ẵ/g, "A");
    str = str.replace(/È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ/g, "E");
    str = str.replace(/Ì|Í|Ị|Ỉ|Ĩ/g, "I");
    str = str.replace(/Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ/g, "O");
    str = str.replace(/Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|Ự|Ử|Ữ/g, "U");
    str = str.replace(/Ỳ|Ý|Ỵ|Ỷ|Ỹ/g, "Y");
    str = str.replace(/Đ/g, "D");
  }
  return str;
};

export const formatPrice = (price: string | number, currency?: string) => {
  const priceStr = String(price);
  // Use regular expression to match groups of 3 digits
  const regex = /(\d{1,3})(?=(\d{3})+(?!\d))/g;

  // Replace each group with the group followed by a period
  return priceStr.replace(regex, "$1,") + `${currency || "đ"}`;
};

export const handleDownload = (url: string) => {
  const link = document.createElement("a");
  link.download = "Download-File";

  // 👇️ set to relative path
  link.href = url;
  link.click();
};
export const formatNumber = (number: string | number) => {
  const priceStr = String(number);
  return priceStr.replace(/\D/g, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

export const convertFileSize = (file: number) => {
  if (file >= 1024 * 1024) {
    return `${(file / (1024 * 1024)).toFixed(2)} MB`;
  }
  if (file >= 1024) {
    return `${(file / 1024).toFixed(2)} KB`;
  }
  return `${Number(file)?.toFixed(2)} B`;
};

export const showDatePicker = (dateFrom: Date, dateTo: Date) => {
  return `${dateFrom.getDate()}/${
    dateFrom.getMonth() + 1
  }/${dateFrom.getFullYear()} - ${dateTo.getDate()}/${
    dateTo.getMonth() + 1
  }/${dateTo.getFullYear()}`;
};
export const convertDataSelect = (lst: any) => {
  let arr: any = [];
  if (lst && lst.length) {
    lst.map((it: any, idx: any) => {
      arr.push({
        ...it,
        value: it.id,
        title: it.name,
      });
    });
  }
  return arr;
};
//valueSearch1 data key 3 chart in overview and statistic, valueSearch2 + valueSearch3: data key last chart
export const lengthData = (
  dataChart: any,
  valueSearch1: string,
  valueSearch2?: string,
  valueSearch3?: string
) => {
  let maxLengthData: number = 1;
  (dataChart ?? []).forEach((element: any) => {
    let keysArray = Object.keys(element);
    keysArray.forEach((key: string) => {
      if (
        typeof element[key] === "number" &&
        (key === valueSearch1 || key === valueSearch2 || key === valueSearch3)
      ) {
        let lengthDigit: number = Math.abs(element[key]).toString().length;
        maxLengthData =
          lengthDigit > maxLengthData ? lengthDigit : maxLengthData;
      }
    });
  });
  return maxLengthData;
};
export const saveCookie = (key: string, value: any, hasDomain?: boolean) => {
  if (hasDomain) {
    setCookie(key, value, {
      domain: DOMAIN_URL,
      maxAge: 31536000,
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });
  } else setCookie(key, value);
};
export const userLogout = () => {
  const fcmToken = getCookie(FCM_TOKEN);
  // if (fcmToken) unregisterNotification(fcmToken as string);
  logout();
  deleteCookie(FCM_TOKEN);
  clearTokenLogout();
};
export const clearTokenLogout = () => {
  deleteCookie(TEACHER_TOKEN, { domain: DOMAIN_URL });
  deleteCookie(TEACHER_REFRESH_TOKEN, { domain: DOMAIN_URL });
  deleteCookie(TEACHER_TOKEN);
  deleteCookie(TEACHER_REFRESH_TOKEN);
};

const convertNotificationHighLight = (data: any[]) => {
  let result: any[] = [];
  data.forEach((el: any) => {
    if (!isEmpty(el.ranges)) {
      el.ranges.forEach((it: any) => {
        result.push({ ...it, type: el.type });
      });
    }
  });
  return result.sort((a: any, b: any) => a.offset - b.offset);
};
const convertStrAddTag = (text: string, type: string) => {
  let startTag = "",
    endTag = "";
  switch (type) {
    case "BOLD_TAG":
      startTag = "<b>";
      endTag = "</b>";
      break;
    case "ITALIC_TAG":
      startTag = "<i>";
      endTag = "</i>";
      break;
    case "UNDERLINE_TAG":
      startTag = `<span style="text-decoration: underline;">`;
      endTag = "</span>";
      break;
    // Add more cases for other formatting types if needed
  }
  return `${startTag}${text}${endTag}`;
};

export const applyFormatting = (text: string, conditions: Array<any>) => {
  let result: Array<string> = [];
  let originalText = text;
  if (!isEmpty(conditions)) {
    const highLightConvert = convertNotificationHighLight(conditions);
    highLightConvert?.forEach((el: any, index: number) => {
      const { type, offset, length } = el;
      const prevEl = index === 0 ? null : highLightConvert[index - 1];
      const afterEl =
        index === highLightConvert.length - 1
          ? null
          : highLightConvert[index + 1];
      const firstStr = originalText.substring(
        prevEl ? prevEl?.offset + prevEl?.length : 0,
        offset
      );
      const secondStr = originalText.substring(offset, offset + length);
      const endStr = originalText.substring(
        offset + length,
        afterEl ? afterEl.offset : text.length
      );
      if (!isEmpty(firstStr)) result.push(firstStr);
      result.push(convertStrAddTag(secondStr, type));
      if (!isEmpty(endStr)) result.push(endStr);
    });
    return removeDuplicateString(result).join("");
  }
  return text;
};
export const isURL = (url: string) => {
  const expression =
    /(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})/gi;
  const regex = new RegExp(expression);
  return url.match(regex);
};
export const isUserSpecial = (uid: number) => {
  const specialUserid = [3010854, 3010110, 385, 100550];
  return specialUserid.includes(uid);
};
export const showFileSize = (bytes: number) => {
  const toKB = bytes / 1024;
  if (toKB >= 1024) {
    const toMB = bytes / (1024 * 1024);
    return toMB.toFixed(2) + " MB";
  }
  return toKB.toFixed(2) + " KB";
};
export const detectLinkStr = (content: any) => {
  const words = content?.split(" ");
  const message = words?.map((word: string, i: number) => {
    if (isURL(word)) {
      const url = word.replace(/(<([^>]+)>)/gi, "");
      return `<a href="${url}" target="_blank">${word}</a>`;
    } else {
      return word;
    }
  });
  return message?.join(" ");
};
