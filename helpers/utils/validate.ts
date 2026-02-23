import { RulesReg } from "../interfaces";

export function validateReg(value: any, rules: Array<RulesReg>) {
  for (let i = 0; i < rules.length; ++i) {
    if (rules[i].pattern != undefined && !rules[i].pattern?.test(value)) {
      return {
        error: true,
        message: rules[i].message,
        checkRules: true,
      };
    }
  }
  return {
    error: false,
    message: "",
    checkRules: false,
  };
}

//common function validate input
export const validateFields = (props: {
  isImplicitChange: boolean;
  label: string;
  key: string;
  value: any;
  isRequired?: boolean;
  setError: Function;
  error: any;
  rules?: Array<RulesReg>;
}) => {
  let message: any = {
    error: false,
    message: "",
    checkRules: false,
  };

  if (props.rules && props.rules.length) {
    message = validateReg(props.value, props.rules);
  }

  if (props.isRequired) {
    if (props.value == null || !props.value?.trim()?.length) {
      message = {
        error: true,
        message: `Nhập ${props.label}`,
        checkRules: false,
      };
    }
  }

  if (props.isImplicitChange) {
    props.error[props.key] = {
      isError: message.error,
      message: message.message,
      checkRules: message.checkRules,
    };
    return;
  }

  props.setError({
    ...props.error,
    [props.key]: {
      isError: message.error,
      message: message.message,
      checkRules: message.checkRules,
    },
  });
};

export function isPhoneNumberValid(val: string) {
  let reg = /^(0[3|5|7|8|9])+([0-9]{8})\b/;
  return val && reg.test(val);
}

export function isEmailValid(email: string) {
  let re = /^[\w-\\.]+@([\w-]+\.)+[\w-]{2,4}$/;
  return re.test(email);
}

export function isMaxInputValid(text: string, max: number = 255) {
  if (text?.length > max) {
    return false;
  }
  return true;
}

//// start: dùng để check time overlap trong hồ sơ sinh viên
export function customDate(hour: number, minute: number) {
  const now = new Date();
  return new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDay(),
    hour,
    minute,
    0
  );
}
export function doDateRangesOverlap(
  range1Start: any,
  range1End: any,
  range2Start: any,
  range2End: any
) {
  return range1Start < range2End && range2Start < range1End;
}

export function doListsOverlap(
  range1Start: any,
  range1End: any,
  list: Array<any>,
  currentIdx: number
) {
  const convertList = [...list];
  convertList && convertList.length && convertList.splice(currentIdx, 1);

  for (const range2 of convertList) {
    const range2Start = customDate(
      range2["startTime"].hour,
      range2["startTime"].minute
    );
    const range2End = customDate(
      range2["endTime"].hour,
      range2["endTime"].minute
    );
    // console.log("range2End ",range2End)
    if (doDateRangesOverlap(range1Start, range1End, range2Start, range2End)) {
      return true; // Overlap found
    }
  }
  return false; // No overlap found
}

//check file type
export const checkFileType = (file: any, exclude: string[]) => {
  const type = file?.type;
  const isExclude = exclude.includes(type);
  return isExclude;
};
//// end: dùng để check time overlap trong hồ sơ sinh viên
