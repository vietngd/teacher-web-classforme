export interface ServerResponse {
  success?: boolean;
  data?: any;
  result?: any;
  status?: any;
  [propsName: string]: any;
}
export interface MenuProps {
  name: string;
  url: string;
  icon?: any;
  subMenu?: MenuProps[];
}
export interface FormError {
  show: boolean;
  message: string;
}
export type WatcheMeeType = "favourite" | "video" | "playlist";
export type FavouriteType = "videos" | "playlist";
export interface WatcheMeeTypesProps {
  FAVOURITE: "favourite";
  VIDEO: "video";
  PLAYLIST: "playlist";
}
export interface QuestionInfoProps {
  appearanceTime: number;
  questionId: number;
  skipAfterTime: number;
  skipAble: boolean;
}
export interface ItemContentSendMessageProps {
  name: string;
  url: string;
  type: string;
}
export interface ContentSendMessageProps {
  text: string;
  type?: string;
  files?: ItemContentSendMessageProps[];
  photos?: ItemContentSendMessageProps[];
  event?: {
    actorId: string;
    actor: string;
    action: string;
  };
}
export interface SpellDataProps {
  id?: number;
  language: string;
  format: string;
  title: string;
  question: string;
  answer: string;
}

export interface LoginQuestionProps {
  code: string;
  type: string;
  value?: string | null;
  label?: Array<string> | null;
}

export interface BoxFilterProps {
  title: string;
  color: string;
  icon: any;
  param: string;
  menu: MenuSelect[];
  value: any;
  type?: any;
  isClear?: boolean;
  sub?: boolean;
}

export interface MenuSelect {
  id: string | number | null;
  name: string | React.ReactNode | React.ReactElement;
  subCategories?: any[];
  sub?: string;
}
export interface CourseCategoryParams {
  term?: string;
  page?: number | string;
  size?: number | string;
  name?: string;
  ratings?: number;
  tagNames?: string[];
  timeOfDays?: string[];
  dayOfWeeks?: string[];
  levels?: string[];
  languages?: string[];
  categoryIds?: Array<number | string>;
  subCategoryIds?: Array<number | string>;
  ageRanges?: string[];
  sort?: string;
}
export interface OpenClassesCategoryParams {
  term?: string;
  page?: number | string;
  size?: number | string;
  statuses?: string;
  subCategoryIds?: Array<number | string>;
  dayOfWeeks?: string[];
  timeOfDays?: string[];
  ratings?: number;
  languages?: string[];
  ageRanges?: string[];
  from?: string;
  to?: string;
  isFree?: boolean;
  sort?: string;
}

export interface TabItem {
  title: string;
  value: string;
}

export type RulesReg = {
  pattern: any;
  message?: string;
};

export type Bank = {
  id: number;
  code: string;
  bin: string;
  name: string;
  swiftCode: string;
  shortName: string;
  logo: string;
};

export type BankTransfer = {
  id: number;
  bank: Bank;
  accountNo: string;
  accountName: string;
  isDefault: boolean;
  amount?: number;
  content?: string;
};
