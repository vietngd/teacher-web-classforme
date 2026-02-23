import Customer from "@mfc/assests/icons/notification/Customer_noti.svg";
import Product from "@mfc/assests/icons/notification/Product_noti.svg";
import Recommendation from "@mfc/assests/icons/notification/Recommendation_noti.svg";
import Warning from "@mfc/assests/icons/notification/Warning_noti.svg";
import Advertising from "@mfc/assests/icons/notification/advertising_noti.svg";
import General from "@mfc/assests/icons/notification/general_noti.svg";
import Transaction from "@mfc/assests/icons/notification/transaction_noti.svg";
import { deleteCookie } from "cookies-next";
import { MenuProps } from "../interfaces";

interface IObjectKeys {
  [key: string]: string | number | undefined;
}

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "";
export const CLIENT_ID = process.env.NEXT_PUBLIC_CLIENT_ID || "";
export const DOMAIN_URL = process.env.NEXT_PUBLIC_DOMAIN_URL || "";
export const ZOOM_DOMAIN_URL = process.env.NEXT_PUBLIC_ZOOM_DOMAIN_URL || "";
export const ZALO_TOKEN = process.env.NEXT_PUBLIC_ZALO_LOGIN_TOKEN || "";
export const FCM_TOKEN = "fcm_token";

export const TEACHER_TOKEN = "teacher-token";
export const TEACHER_REFRESH_TOKEN = "teacher-refresh-token";
export const TEACHER_ID_TOKEN = "teacher-id-token";

export const COUNTDOWN_TIME = 60;
export const MAX_COUNTER_OTP = 3;
export const LINK_SHARE = "https://classforme.edu.vn/";
export const AVATAR_DEFAULT =
  "https://storage.googleapis.com/mfc-public/icons/chat-sdk/ic_avatar.png";
export const START_INDEX = 999999999;

export const TIME_BEFORE_GO_TO_CLASS = 15 * 60 * 1000;

export const PATTERN_REGEX = {
  Number: /^[0-9\b]+$/,
  NumberRange: /^[0-9-\b]*$/,
  NumberRangeRule: /^\d+(?:-\d+)?$/,
  PHONE: /^(0[3|5|7|8|9])+([0-9]{8})\b/,
  EMAIL: /^[\w-\\.]+@([\w-]+\.)+[\w-]{2,4}$/,
  From0To100: /^(100|[1-9]?\d)$/,
};

export const STATUS = {
  PENDING: "PENDING",
  DONE: "DONE",
  CANCEL: "CANCEL",
  UPCOMING: "UPCOMING",
  DOING: "DOING",
  CONFIRM: "CONFIRM",
  REJECT: "REJECT",
};

export const PAGINATION = {
  size: 10,
  page: 1,
};

export const ACCOUNT_TYPES = {
  STUDENT: "STUDENT",
  PARENT: "PARENT",
};

export const GUIDE_MEE_STATUS = {
  SUCCESS: "SUCCESS",
  PENDING: "PENDING",
  FAIL: "FAIL",
  DRAFT: "DRAFT",
};

export const SIGN_UP_TYPES = {
  PHONE: "PHONE",
  OTP: "OTP",
  PASSWORD: "PASSWORD",
  ZALO: "ZALO",
  SUCCESS: "SUCCESS",
};

export const daysOfWeek = [
  "THỨ 2",
  "THỨ 3",
  "THỨ 4",
  "THỨ 5",
  "THỨ 6",
  "THỨ 7",
  "CHỦ NHẬT",
];
export const daysOfWeekMini = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
export const daysOfWeekSorted = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

export type DayInCalendar = {
  dateString: string;
  dayOfMonth: number;
  isNextMonth?: boolean;
  isCurrentMonth?: boolean;
  isPreviousMonth?: boolean;
  eventList?: any[];
  isBeforeDate?: boolean | null;
  isAfterDate?: boolean | null;
};

export const DateTimeFormat = {
  YEAR_MONTH_DAY: "yyyy-MM-dd",
  HOUR_MIN: "HH:mm",
  TIME_DATE: "HH:mm - dd/MM/yyy",
  HOUR_MIN_DAY_MONTH_YEAR: "HH:mm dd/MM/yyyy",
  DAY_MONTH_YEAR: "dd/MM/yyyy",
};

export const MenuSettings: Array<MenuProps> = [
  {
    name: "IDS_SETUP",
    url: "/account/setting",
    subMenu: [
      { name: "IDS_ACCOUNT", url: `/account/settings/profile` },
      { name: "IDS_PASSWORD", url: `/account/settings/password` },
      { name: "IDS_PAYMENT_INFO", url: `/account/settings/payment-info` },
      { name: "IDS_CONTRACT_INFO", url: `/account/settings/contract-info` },
      { name: "IDS_NOTIFICATION", url: `/account/settings/notification` },
    ],
  },
  {
    name: "IDS_HELP",
    url: "/account/supports",
    subMenu: [],
  },
  // {
  //   name: "IDS_INVITE_TEACHER",
  //   url: "/account/affiliate",
  //   subMenu: [],
  // },
  // {
  //   name: "IDS_INCOME",
  //   url: "/account/income",
  //   subMenu: [
  //     { name: "IDS_ALL", url: `/account/income/all` },
  //     {
  //       name: "IDS_RECEIVED_MONEY_HISTORY",
  //       url: `/account/income/transaction-history`,
  //     },
  //     {
  //       name: "IDS_WITHDRAWAL_HISTORY",
  //       url: `/account/income/withdrawal-history`,
  //     },
  //   ],
  // },
  // {
  //   name: "IDS_REWARD_POINT",
  //   url: "/account/exchange-points",
  //   subMenu: [
  //     { name: "IDS_ALL", url: `/account/exchange-points/all` },
  //     {
  //       name: "IDS_POINTS_EARNED",
  //       url: `/account/exchange-points/accumulated-points`,
  //     },
  //     { name: "IDS_POINTS_USED", url: `/account/exchange-points/used-points` },
  //     {
  //       name: "IDS_POINTS_WILL_RECEIVED",
  //       url: `/account/exchange-points/receive-points`,
  //     },
  //     { name: "IDS_MY_GIFT", url: `/account/exchange-points/my-gift` },
  //   ],
  // },
];

export const MenuSettingsMyCourses: Array<MenuProps> = [
  {
    name: "IDS_COURSE_CLASSES",
    url: "/account/my-courses",
    subMenu: [
      {
        name: "IDS_ALL",
        url: "/account/my-courses/all",
      },
      {
        name: "IDS_NOT_HELD",
        url: "/account/my-courses/pending",
      },
      {
        name: "IDS_ONGOING",
        url: "/account/my-courses/in-progress",
      },
      {
        name: "IDS_COMPLETED",
        url: "/account/my-courses/completed",
      },
    ],
  },
  {
    name: "IDS_TUTORING_CLASS",
    url: "/account/my-courses/tutors",
    subMenu: [
      {
        name: "IDS_ALL",
        url: "/account/my-courses/tutors/all",
      },
      {
        name: "IDS_NOT_HELD",
        url: "/account/my-courses/tutors/pending",
      },
      {
        name: "IDS_ONGOING",
        url: "/account/my-courses/tutors/in-progress",
      },
      {
        name: "IDS_COMPLETED",
        url: "/account/my-courses/tutors/completed",
      },
    ],
  },
  {
    name: "IDS_STUDENT_LIST",
    url: "/account/my-courses/student",
  },
];

export const MenuSettingsTeachingPlan: Array<MenuProps> = [
  {
    name: "IDS_TEACHING_SCHEDULE",
    url: "/account/teaching-plan/schedule",
    subMenu: [],
  },
  {
    name: "IDS_TODO",
    url: "/account/teaching-plan/todo",
    subMenu: [],
  },
  {
    name: "IDS_COURSE_CLASSES",
    url: "/account/teaching-plan/document",
    subMenu: [
      {
        name: "IDS_ONGOING",
        url: "/account/teaching-plan/document/in-progress",
        subMenu: [],
      },
      {
        name: "IDS_NOT_HELD",
        url: "/account/teaching-plan/document/upcoming",
        subMenu: [],
      },
      {
        name: "IDS_COMPLETED",
        url: "/account/teaching-plan/document/completed",
        subMenu: [],
      },
    ],
  },
  {
    name: "IDS_TUTORING_CLASS",
    url: "/account/teaching-plan/document",
    subMenu: [
      {
        name: "IDS_ALL",
        url: "/account/teaching-plan/tutors/all",
        subMenu: [],
      },
      {
        name: "IDS_ONGOING",
        url: "/account/teaching-plan/tutors/in-progress",
        subMenu: [],
      },

      {
        name: "IDS_COMPLETED",
        url: "/account/teaching-plan/tutors/completed",
        subMenu: [],
      },
    ],
  },
];

export const MenuSettingsTeachingProfile: Array<MenuProps> = [
  {
    name: "IDS_TEACHER_PROFILE",
    url: "/account/teaching-profile/teacher-profile",
    subMenu: [],
  },
  {
    name: "IDS_MY_COURSES",
    url: "/account/teaching-profile/my-courses/all",
    subMenu: [
      // {
      //   name: "Tất cả",
      //   url: "/account/teaching-profile/my-courses/all",
      //   subMenu: [],
      // },
      // {
      //   name: "Bản nháp",
      //   url: "/account/teaching-profile/my-courses/draft",
      //   subMenu: [],
      // },
      // {
      //   name: "Đã phê duyệt",
      //   url: "/account/teaching-profile/my-courses/approved",
      //   subMenu: [],
      // },
      // {
      //   name: "Chờ xét duyệt",
      //   url: "/account/teaching-profile/my-courses/waiting-approval",
      //   subMenu: [],
      // },
      // {
      //   name: "Đang duyệt",
      //   url: "/account/teaching-profile/my-courses/approving",
      //   subMenu: [],
      // },
      // {
      //   name: "Bị từ chối",
      //   url: "/account/teaching-profile/my-courses/declined",
      //   subMenu: [],
      // },
    ],
  },
];

export const CACHE_USERS = "users";
export const CHAT_SDK_WRAPPER = "chat_sdk_wrapper";
export const CHAT_SDK_SOURCE = "source";
export const GROUP_TYPES = {
  P2P: "P2P",
  ROOM: "ROOM",
  SUPPORT: "SUPPORT",
};

export const CHAT_STATUS_TABS = {
  ALL: "IDS_ALL",
  UNREAD: "IDS_UNREAD",
  ARCHIVE: "IDS_ARCHIVE",
  LIST: ["IDS_ALL", "IDS_UNREAD", "IDS_ARCHIVE"],
};

export const ACTION_ARCHIVE = {
  ARCHIVE: "ARCHIVE",
  UNARCHIVE: "UNARCHIVE",
};

export const CHAT_TYPE = {
  P2P: "P2P",
  P2P_LABEL: "Học viên",
  ROOM: "ROOM",
  ROOM_LABEL: "Lớp",
  SUPPORT: "SUPPORT",
};

export const CHAT_TYPE_LABEL = {
  P2P: "Học viên",
  ROOM: "Lớp",
  SUPPORT: "Hỗ trợ",
};

export const OAuthProviders = {
  Google: "google",
  Facebook: "facebook",
  Zalo: "zalo",
};

export const clearTokenLogout = () => {
  deleteCookie(TEACHER_TOKEN, { domain: DOMAIN_URL });
  deleteCookie(TEACHER_REFRESH_TOKEN, { domain: DOMAIN_URL });
  deleteCookie(TEACHER_TOKEN);
  deleteCookie(TEACHER_REFRESH_TOKEN);
};

export const COLORS = [
  "#FF5883",
  "#0474D3",
  "#FD9725",
  "#059341",
  "#D14356",
  "#39A9FC",
  "#A95EDB",
  "#07BAC6",
  "#FECB29",
  "#4D67FF",
  "#F96855",
  "#2CCE8C",
];

export const MY_COURSE_STATUS = {
  IN_PROGRESS: "IN_PROGRESS",
  ENDED: "ENDED",
  FINISHED: "FINISHED",
  UPCOMING: "UPCOMING",
};

export const EXERCISE_STATUS = {
  FINISHED: "FINISHED",
  FINISH_LATE: "FINISH_LATE",
  UNFINISHED: "UNFINISHED",
  NOT_SUBMITTED: "NOT_SUBMITTED",
  SUBMITTED: "SUBMITTED",
  UN_SUBMIT: "UN_SUBMIT",
  SUBMIT_LATE: "SUBMIT_LATE",
};

export const COURSES_STATUS = {
  FINISHED: "FINISHED",
  UPCOMING: "UPCOMING",
  CANCELED: "CANCELED",
  IN_PROGRESS: "IN_PROGRESS",
  DONE: "DONE",
};

export const LESSON_CATEGORY = {
  SUBMISSION_DEADLINE: "SUBMISSION_DEADLINE", // hạn nộp bài, giáo viên k dùng
  REMINDER: "REMINDER", // nhắc lịch, sự kiện cá nhân
  LESSON: "LESSON", // buổi học
  SUBMISSION_EVALUATION: "SUBMISSION_EVALUATION", // hạn chấm bài
};

export const CURRENCY = {
  VND: "VND",
  CCXU: "CCXU",
};
export const TRANSACTIONS_STATUS = {
  SUCCESS: "SUCCESS",
  IN_PROGRESS: "IN_PROGRESS",
  FAILED: "FAILED",
};

export const TRANSACTIONS_TYPE = {
  TU: "TU",
  WD: "WD",
};

export const SORT = {
  ASC: "ASC",
  DESC: "DESC",
};
export const MENU_PROFILE = [
  {
    name: "IDS_SETUP",
    type: "/account/settings/profile",
  },
  {
    name: "IDS_REWARD_POINT",
    type: "/account/exchange-points/all",
  },
  {
    name: "IDS_HELP",
    type: "/account/supports",
  },
];

export const MY_TEACHER_COURSES_STATUS = {
  PUBLISHED: "PUBLISHED", // Thành công
  DRAFT: "DRAFT", // Bản nháp
  WAITING_APPROVAL: "WAITING_APPROVAL", // Chờ xét duyệt
  APPROVAL_IN_PROCESS: "APPROVAL_IN_PROCESS", // Đang duyệt
  REJECTED: "REJECTED", // Bị từ chối
};

export const WEEKDAYS_CONSTANT = [
  {
    label: "IDS_MONDAY",
    code: "MONDAY",
    value: "MONDAY",
  },
  {
    label: "IDS_TUESDAY",
    code: "TUESDAY",
    value: "TUESDAY",
  },
  {
    label: "IDS_WEDNESDAY",
    code: "WEDNESDAY",
    value: "WEDNESDAY",
  },
  {
    label: "IDS_THURSDAY",
    code: "THURSDAY",
    value: "THURSDAY",
  },
  {
    label: "IDS_FRIDAY",
    code: "FRIDAY",
    value: "FRIDAY",
  },
  {
    label: "IDS_SATURDAY",
    code: "SATURDAY",
    value: "SATURDAY",
  },
  {
    label: "IDS_SUNDAY",
    code: "SUNDAY",
    value: "SUNDAY",
  },
];

export const TEACHING_TYPE_CONSTANT = {
  ONLINE: {
    label: "IDS_ONLINE_TEACHING",
    value: "ONLINE",
  },
  OFFLINE: {
    label: "IDS_OFFLINE_TEACHING",
    value: "OFFLINE",
  },
  BOTH: {
    label: "IDS_ALL",
    value: "BOTH",
  },
};

export const TEACHER_PROFILE_STATUS = {
  DRAFT: {
    label: "Bản nháp",
    value: "DRAFT",
  },
  WAITING_APPROVAL: {
    label: "Chờ duyệt",
    value: "WAITING_APPROVAL",
  },
  APPROVAL_IN_PROCESS: {
    label: "Đang duyệt",
    value: "APPROVAL_IN_PROCESS",
  },
  REJECTED: {
    label: "Từ chối",
    value: "REJECTED",
  },
  PUBLISHED: {
    label: "Đã duyệt",
    value: "PUBLISHED",
  },
};

// export const TEACHER_SESSION_DURATIONS = {
//   TWENTY_FIVE: {
//     label: "25 phút",
//     value: "TWENTY_FIVE",
//   },
//   FIFTY: {
//     label: "50 phút",
//     value: "FIFTY",
//   },
//   ONE_HUNDRED: {
//     label: "100 phút",
//     value: "ONE_HUNDRED",
//   },
//   ONE_HUNDRED_FIFTY: {
//     label: "150 phút",
//     value: "ONE_HUNDRED_FIFTY",
//   },
// };

export const TEACHER_SESSION_DURATIONS = {
  FIRST_DURATION: {
    label: "30",
    value: 30,
  },
  SECOND_DURATION: {
    label: "60",
    value: 60,
  },
  FIFTH_DURATION: {
    label: "90",
    value: 90,
  },
  THIRD_DURATION: {
    label: "120",
    value: 120,
  },
  FOURTH_DURATION: {
    label: "180",
    value: 180,
  },
};

export const SUBMISSION_STATUS = {
  DRAFT: "DRAFT", //bản nháp
  WAITING_APPROVAL: "WAITING_APPROVAL", //Chờ xét duyệt
  APPROVAL_IN_PROCESS: "APPROVAL_IN_PROCESS", //Đang duyệt
  REJECTED: "REJECTED", //Từ chối
  DECLINED: "DECLINED", //Từ chối
  CANCELED: "CANCELED", //Huỷ
  PUBLISHED: "PUBLISHED", //Thành Công
  ACCEPTED: "ACCEPTED", //Hoàn thành
  PENDING: "PENDING", //Chờ xét duyệt
};

export type some = { [key: string]: any };

export const REGEX_PHONE = /^\d{10,11}$/;

export const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(remainingSeconds).padStart(2, "0");

  return `${formattedMinutes}:${formattedSeconds}`;
};

export const checkTextValidity = (text: string) => {
  const regex =
    /^(?=.*[a-zA-Z])(?=.*[0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?])|(?=.*[a-zA-Z])(?=.*[0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).+$/;
  return regex.test(text);
};

export const COURSES_LEVEL = [
  { label: "IDS_BASIC", value: "BEGINNER" },
  { label: "IDS_MEDIUM", value: "INTERMEDIATE" },
  { label: "IDS_ADVANCED", value: "ADVANCED" },
];

export const getRoleByUai = (id: string) => {
  const pretext = id.slice(-2);
  switch (pretext) {
    case "TC":
      return "teacher";
    case "ST":
      return "student";
    default:
      return "student";
  }
};
export const EXCLUDEDTYPE = [
  "image/png", //PNG
  "image/jpeg",
  "image/jpg",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/pdf",
  "application/msword",
];

export const EXCLUDED_TYPE_ASSIGNMENT = [
  "application/x-msdownload",
  "application/x-msi",
  "application/bat",
  "application/cmd",
  "application/x-sh",
  "application/x-shellscript",
  "application/x-iso9660-appimage",
  "application/vnd.debian.binary-package",
  "application/x-apple-diskimage",
  "application/x-rpm",
  "application/java-archive",
  "text/x-php",
  "application/x-httpd-php",
  "application/x-php",
  "text/php",
  "text/javascript",
];

export const NOTIFY_CATEGORIES: IObjectKeys = {
  ADS: "Advertisement",
  CS: "Customer service",
  RMD: "Recommendations",
  WARN: "Warning",
  PROD: "Product",
  TRANS: "Transaction",
  GENERAL: "General",
};
export const NOTI_LIST: any[] = [
  {
    name: "IDS_ADS",
    value: "ADS",
    icon: Advertising,
  },
  {
    name: "IDS_RECOMMENDATION",
    value: "RMD",
    icon: Recommendation,
  },
  {
    name: "IDS_CSKH",
    value: "CS",
    icon: Customer,
  },
  {
    name: "IDS_WARN",
    value: "WARN",
    icon: Warning,
  },
  {
    name: "IDS_PRODUCT",
    value: "PROD",
    icon: Product,
  },
  {
    name: "IDS_TRANSACTIONS",
    value: "TRANS",
    icon: Transaction,
  },
  {
    name: "IDS_GENERAL",
    value: "GENERAL",
    icon: General,
  },
];

export const MY_TEACHER_REVIEWS_STATUS = {
  PROCESSED: "PROCESSED",
  NEW: "NEW",
  COMPLETED: "COMPLETED",
};

export const MY_TEACHER_REVIEWS_STATUS_FM = [
  {
    id: MY_TEACHER_REVIEWS_STATUS?.COMPLETED,
    name: "IDS_ADMIN_COMPLETED",
  },
  {
    id: MY_TEACHER_REVIEWS_STATUS?.NEW,
    name: "IDS_ADMIN_NEW",
  },
  {
    id: MY_TEACHER_REVIEWS_STATUS?.PROCESSED,
    name: "IDS_ADMIN_PROCESSED",
  },
];

export const MY_TEACHER_REVIEWS_TYPE = [
  {
    id: "TEACHER",
    name: "IDS_TEACHER",
  },
  {
    id: "LESSON,CLASS,COURSE",
    name: "IDS_COURSES",
  },
];

export const RATE_LIST = [
  {
    id: 5,
    name: "5 Điểm",
  },
  {
    id: 4,
    name: "4 Điểm",
  },
  {
    id: 3,
    name: "3 Điểm",
  },
  {
    id: 2,
    name: "2 Điểm",
  },
  {
    id: 1,
    name: "1 Điểm",
  },
];
export const STATUS_CONFIRM_LESSON: Record<string, any> = {
  UNCONFIRMED: {
    name: "Chưa xác nhận",
    color: "#FB9F21",
    bgColor: "#FFF6E9",
  },
  CONFIRMED: {
    name: "Đã xác nhận",
    color: "#2178FB",
    bgColor: "#DDE9FF",
  },
  NOT_CONFIRMED: {
    name: "Không xác nhận",
    color: "#EC3A39",
    bgColor: "#FEF1F1",
  },
  EXPIRED: {
    name: "Hết hạn xác nhận",
    color: "#6D6D6D",
    bgColor: "#F5F5F5",
  },
};

export const REASONS_NOT_CONFIRM = [
  "Việc cá nhân đột xuất (tập huấn, dạy ở trường...)",
  "Đã xin nghỉ từ trước",
  "Bất khả kháng (mất điện, mất mạng, máy hỏng...)",
  "Vấn đề sức khoẻ cá nhân",
  "PH/HS báo nghỉ/xin đổi lịch",
  "Trung tâm huỷ lớp",
];
