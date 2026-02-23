


export interface ITutorInfo {
    teachingType: string;
    provinceId?: number;
    districtId?: number;
    wardId?: number;
    incomePerLesson?: number;
    feePerLesson?: number;
    actualIncomePerLesson?: number;
    sessionDurations?: Array<any>;
    provinceCode?: number;
    districtCode?: number;
    wardCode?: number;
}

export interface IFreeSchedule {
    timezone?: string;
    startAt?: string;
    endAt?: string;
    dailyFreeTimes?: Array<any>;
}

export interface ICreateTeacherProfile {
    name: string;
    avatar: string;
    headline: string;
    description?: string;
    experiences?: string;
    videoIntro?: string;
    videoThumbnailUrl?: string;
    languages: Array<any>;
    categoryIds: Array<any>;
    certificates?: Array<any>;
    isTutor: boolean;
    tutorInfo: ITutorInfo;
    freeSchedule: IFreeSchedule;
}

export interface IUpdateTeacherProfile {
    name: string;
    avatar: string;
    headline: string;
    description?: string;
    experiences?: string;
    videoIntro?: string;
    videoThumbnailUrl?: string;
    languages: Array<any>;
    categoryIds: Array<any>;
    certificates?: Array<any>;
    isTutor: boolean;
    tutorInfo: ITutorInfo;
    freeSchedule: IFreeSchedule;
}