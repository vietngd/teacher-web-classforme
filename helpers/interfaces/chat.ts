export interface ChatGroup {
  app: string;
  channelLastMessageId: any;
  chatLastMessageId: any;
  createdAt: number;
  id: any;
  lastMessageId: any;
  myLastSeen: any;
  name: string;
  type: string;
  lastMsg: LastMsg;
  members: Array<MemberItem>;
  uai?: string;
  refId?: string;
  avatar?: string;
}

export interface LastMsg {
  id: any;
  content: any;
  memberId: string;
  refId: string;
  refType: string;
  type: string;
  createdAt: number;
}

export interface Content {
  text: string;
}

export interface MemberItem {
  id: number;
  groupId: number,
  memberId: string,
  alias: any,
  refId: string,
  refType: string,
  role: string,
  lastSeenId: any
}

export interface AttachmentByGroupProps {
  groupId: number;
  limit: number;
  lastId?: number;
}

export interface Lesson {
  classId: number,
  lessonId: number,
  name: string,
  title: string,
  days: Array<DayInLesson>,
  completedLessons: number,
  totalLessons: number,
  classStatus: string,
  category: Category,
  endDate?: string,
  hasCommentRateClass: boolean;
  hasCommentRateLesson: boolean;
}

export interface DayInLesson {
  dayOfWeek: string,
  startTime: string,
  endTime: string
}

export interface Category {
  code: string;
  id: number;
  name: string;
}

export interface Teacher {
  id: number,
  name: string,
  avatar: string,
  description: string,
  averageRating: any,
  totalReviews: number,
}
