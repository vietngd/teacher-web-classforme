import { isEmpty, removeDuplicate } from "@mfc/helpers/utils/common";
import { getGroupDetail, getUserPublicInfo } from "@mfc/helpers/api/chat";
import { CACHE_USERS } from "@mfc/helpers/constants/constants";
import moment from "moment";
import { createUploadUrlChat } from "@mfc/helpers/api/chat";
import { createSnackBar } from "@mfc/helpers/utils/snackbar";
import { setToast } from "@mfc/redux/slices/common";
import { store } from "@mfc/redux/store";

export const getConfigsChat = (source: string) => {
  if (source === "TEACHER") {
    return {
      clientId: "c9a21722-4580-4ff8-ba94-e62f1343193c",
      userType: source,
      tokenKey: "teacher-token",
      refreshTokenKey: "teacher-refresh-token",
    };
  }
  // student
  return {
    clientId: "ecb8bbf1-a250-4db6-888d-782bf3c2e6ff",
    userType: source,
    tokenKey: "student-token",
    refreshTokenKey: "student-refresh-token",
  };
};

export const fetchUsers = async (
  userIds: Array<string | number>,
  callback: any
) => {
  try {
    const res: any = await getUserPublicInfo(userIds);
    if (res?.data?.data) {
      const userList = (res?.data?.data?.items || []).map((v: any) => ({
        ...v,
        id: v?.uai,
      }));
      const localUsers =
        JSON.parse(localStorage.getItem(CACHE_USERS) || "") || [];
      const newCacheUsers = removeDuplicate([...userList, ...localUsers]);
      localStorage.setItem(CACHE_USERS, JSON.stringify(newCacheUsers));
      callback(userList);
    }
  } catch (error: any) {}
};

export const cacheUsers = (
  listUser: any[],
  users: any,
  setUsers: any,
  needFetch?: boolean
) => {
  if (!isEmpty(listUser)) {
    const ids = Array.from(new Set(listUser.map((v) => v.refId)));
    const idsUser = ids.filter(
      (id) => !users.find((v: any) => Number(v.id) === Number(id))
    );
    if (!isEmpty(idsUser)) {
      if (needFetch) {
        if (setUsers) fetchUsers(idsUser, setUsers);
      } else {
        const userData = listUser.filter((user: any) => {
          return idsUser.includes(user?.id);
        });
        const localUsers =
          JSON.parse(localStorage.getItem(CACHE_USERS) || "") || [];
        const newCacheUsers = removeDuplicate([...userData, ...localUsers]);
        localStorage.setItem(CACHE_USERS, JSON.stringify(newCacheUsers));
        setUsers(userData);
      }
    }
  }
};

export const cacheUsersFromGroups = (
  groupData: any[],
  users: any,
  setUsers: any
) => {
  let allMembers: any[] = [];
  if (!isEmpty(groupData)) {
    groupData.forEach((el: any) => {
      const memberInGroup = (el?.members || []).filter(
        (v: any) => v.refType === "NORMAL"
      );
      allMembers = [...allMembers, ...memberInGroup];
    });
  }
  if (!isEmpty(allMembers)) {
    const ids = Array.from(new Set(allMembers.map((v) => v.refId)));
    const idsUser = ids.filter(
      (id) => !(users ?? []).find((v: any) => Number(v.id) === Number(id))
    );
    if (!isEmpty(idsUser)) fetchUsers(idsUser, setUsers);
  }
};

export const renderDate = (timeStamp: number, formatInDay?: boolean) => {
  const currentDate = moment();
  const messageDate = moment.unix(timeStamp);

  // Date today
  if (currentDate.isSame(messageDate, "day")) {
    if (formatInDay) {
      return "Hôm nay";
    }
    return messageDate.format("HH:mm");
  }

  return messageDate.format("DD/MM/YYYY");
};

export const validateFileSize = (
  file: File | null,
  msgErr: string = "Tệp bạn chọn đã vượt quá dung lượng tối đa 25MB."
) => {
  if (!file) throw new Error("Không tìm thấy file");
  const fileSizeInMB = file?.size / (1024 * 1024);
  const maxSizeInMB = 25;
  if (fileSizeInMB > maxSizeInMB) {
    createSnackBar({
      message: msgErr,
    });
    throw new Error(msgErr);
  }
};

const uploadToGoogleStorage = async (
  file: File,
  uploadUrl: string,
  headers: any
) => {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const binaryData = new Uint8Array(arrayBuffer);

    const response = await fetch(uploadUrl, {
      method: "PUT",
      headers: {
        ...headers,
        "Content-Type": file.type,
      },
      body: binaryData,
    });

    if (!response.ok) {
      throw new Error("Upload failed");
    }

    return response;
  } catch (error) {
    console.error("Error uploading to Google Storage:", error);
    throw error;
  }
};

export const getUrlFile = async (
  file: any,
  fileType: "files" | "medias",
  groupId: string
) => {
  try {
    validateFileSize(file);

    const { data } = await createUploadUrlChat(
      {
        originalFileName: file.name,
        contentType: file.type,
        size: file.size.toString(),
        location: groupId,
      },
      fileType
    );
    if (data?.data?.url) {
      const { headers, uploadUrl, url } = data?.data;
      await uploadToGoogleStorage(file, uploadUrl, headers);
      return url;
    }
  } catch (error: any) {
    store.dispatch(
      setToast({
        message: "Tệp bạn chọn sai định dạng cho phép.",
        type: "error",
        show: true,
      })
    );
    // createSnackBar({ message: "Tệp bạn chọn sai định dạng cho phép." });
  }
};

export const EmojiConst = [
  {
    icon: "👻",
    name: "con ma",
    nameEnglish: "ghost",
  },
  {
    icon: "😬",
    name: "mặt nhăn",
    nameEnglish: "grimacing face",
  },
  {
    icon: "😸",
    name: "mèo cười",
    nameEnglish: "smiling cat",
  },
  {
    icon: "😀",
    name: "Mặt cười",
    nameEnglish: "grinning face",
  },
  {
    icon: "🤪",
    name: "mặt cười ngốc",
    nameEnglish: "zany face",
  },
  {
    icon: "😁",
    name: "mặt cười rạng rỡ",
    nameEnglish: "beaming face",
  },
  {
    icon: "🤩",
    name: "mặt cười ngôi sao",
    nameEnglish: "star face",
  },
  {
    icon: "🤗",
    name: "ôm mặt",
    nameEnglish: "hugging face",
  },
  {
    icon: "😯",
    name: "mặt im lặng",
    nameEnglish: "hushed face",
  },
  {
    icon: "👿",
    name: "mặt giận dữ",
    nameEnglish: "angry face",
  },
  {
    icon: "🥵",
    name: "mặt nóng",
    nameEnglish: "hot face",
  },
  {
    icon: "👺",
    name: "yêu tinh",
    nameEnglish: "goblin",
  },
  {
    icon: "👹",
    name: "yêu quái",
    nameEnglish: "ogry",
  },
  {
    icon: "😽",
    name: "mèo hôn",
    nameEnglish: "kissing cat",
  },
  {
    icon: "😗",
    name: "mặt hôn",
    nameEnglish: "kissing face",
  },
  {
    icon: "😚",
    name: "mặt hôn nhắm mắt",
    nameEnglish: "kissing face closed eyes",
  },
  {
    icon: "😙",
    name: "mặt hôm mắt cười",
    nameEnglish: "kissing face smiling eyes",
  },
  {
    icon: "😭",
    name: "mặt khóc to",
    nameEnglish: "loudly crying face",
  },
  {
    icon: "🤥",
    name: "mặt dối trá",
    nameEnglish: "lying face",
  },
  {
    icon: "🤑",
    name: "mặt mồm hám tiền",
    nameEnglish: "money mouth face",
  },
  {
    icon: "🤢",
    name: "mặt buồn nôn",
    nameEnglish: "nauseated face",
  },
  {
    icon: "🤓",
    name: "mặt mọt sách",
    nameEnglish: "nerd face",
  },
  {
    icon: "😐",
    name: "mặt trung lập",
    nameEnglish: "neutral face",
  },
  {
    icon: "😔",
    name: "mặt trầm ngâm",
    nameEnglish: "pensive face",
  },
  {
    icon: "😣",
    name: "mặt kiên trì",
    nameEnglish: "persevering face",
  },
  {
    icon: "💩",
    name: "đống phân cứt",
    nameEnglish: "pile of poo",
  },
  {
    icon: "😾",
    name: "mèo bĩu môi",
    nameEnglish: "pouting cat",
  },
  {
    icon: "😡",
    name: "mặt bĩu môi",
    nameEnglish: "pouting face",
  },
  {
    icon: "😌",
    name: "mặt nhẹ nhõm",
    nameEnglish: "relieved face",
  },
  {
    icon: "🤖",
    name: "mặt robot",
    nameEnglish: "robot",
  },
  {
    icon: "🤣",
    name: "mặt cười lăn lộn",
    nameEnglish: "rolling smiley face",
  },
  {
    icon: "🙈",
    name: "khỉ không nhìn",
    nameEnglish: "monkey don't see",
  },
  {
    icon: "🤬",
    name: "khuôn mặt gắt gỏng càu nhàu",
    nameEnglish: "grumpy face grumbled",
  },
  {
    icon: "🤯",
    name: "đầu nổ",
    nameEnglish: "exploding head",
  },
  {
    icon: "💀",
    name: "đầu lâu",
    nameEnglish: "skull",
  },
  {
    icon: "☠",
    name: "hộp sọ xương chéo",
    nameEnglish: "skull crossbones",
  },
  {
    icon: "😴",
    name: "mặt ngủ",
    nameEnglish: "sleeping face",
  },
  {
    icon: "😪",
    name: "mặt buôn ngủ",
    nameEnglish: "sleepy face",
  },
  {
    icon: "🙁",
    name: "mặt hơi buồn",
    nameEnglish: "slightly sad face",
  },
  {
    icon: "🙂",
    name: "mặt hơi cười",
    nameEnglish: "slightly smiling face",
  },
  {
    icon: "😻",
    name: "mặt mèo trái tim",
    nameEnglish: "heart cat face",
  },
  {
    icon: "😺",
    name: "met mèo cười tươi",
    nameEnglish: "grinning cat",
  },
  {
    icon: "😇",
    name: "mặt cười thiên thần hào quang",
    nameEnglish: "smiling halo face",
  },
  {
    icon: "😍",
    name: "mặt cười mắt trái tim",
    nameEnglish: "smiling headt eyes face",
  },
  {
    icon: "😈",
    name: "mặt cười có sừng",
    nameEnglish: "smiley face with horns",
  },
  {
    icon: "😃",
    name: "mặt cười tươi mắt to",
    nameEnglish: "grinning face big eyes",
  },
  {
    icon: "😅",
    name: "mặt cười đổ mồ hôi",
    nameEnglish: "sweaty smiley face",
  },
  {
    icon: "😄",
    name: "mặt cười tươi mắt biết cười",
    nameEnglish: "grinning face smiling eyes",
  },
  {
    icon: "😆",
    name: "mặt cười nhăn nhó",
    nameEnglish: "grinning squinting face",
  },
  {
    icon: "😊",
    name: "mặt cười thân thiện",
    nameEnglish: "friendly smiley face",
  },
  {
    icon: "🤭",
    name: "mặt cười che miệng",
    nameEnglish: "smiley face covering mouth",
  },
  {
    icon: "😎",
    name: "mặt cười đeo kính râm",
    nameEnglish: "smiley face wearing sunglasses",
  },
  {
    icon: "😏",
    name: "mặt cười nhếch mép",
    nameEnglish: "smirking face",
  },
  {
    icon: "🤧",
    name: "mặt hắt hơi",
    nameEnglish: "sneezing face",
  },
  {
    icon: "🙊",
    name: "mặt khỉ không nói",
    nameEnglish: "monkeys don't speak",
  },
  {
    icon: "🤔",
    name: "mặt suy nghĩ",
    nameEnglish: "thinking face",
  },
  {
    icon: "😫",
    name: "mặt mệt",
    nameEnglish: "tired face",
  },
  {
    icon: "😒",
    name: "mặt không vui",
    nameEnglish: "unamused face",
  },
  {
    icon: "🙃",
    name: "mặt cười lộn ngược",
    nameEnglish: "upside down smiling face",
  },
  {
    icon: "🙀",
    name: "mặt mèo mệt mỏi hốt hoảng",
    nameEnglish: "panic weary face cat",
  },
  {
    icon: "😩",
    name: "mặt mệt mỏi",
    nameEnglish: "weary face",
  },
  {
    icon: "🥳",
    name: "mặt tiệc tùng",
    nameEnglish: "partying face",
  },
  {
    icon: "😛",
    name: "mặt lè lưỡi",
    nameEnglish: "face with tongue",
  },
];

export const checkUserOnline = (time: any) => {
  if (time) {
    let THREE_HOUR = 3 * 60 * 60;
    let currentTimestamp = Math.floor(new Date().getTime() / 1000);
    return currentTimestamp - time < THREE_HOUR;
  }
  return false;
};
export const covnvertUserOnline = (users: any[], memberOnline: any) => {
  if (isEmpty(users)) {
    return [];
  }
  let arr: any = [];
  (users ?? []).map((it) => {
    arr = [
      ...arr,
      {
        ...it,
        checkOnline: checkUserOnline(memberOnline[it.uai]),
      },
    ];
  });
  return arr;
};

export const convertVietnamese = (date: any) => {
  switch (date) {
    case "MONDAY":
      return "IDS_MONDAY";
    case "TUESDAY":
      return "IDS_TUESDAY";
    case "WEDNESDAY":
      return "IDS_WEDNESDAY";
    case "THURSDAY":
      return "IDS_THURSDAY";
    case "FRIDAY":
      return "IDS_FRIDAY";
    case "SATURDAY":
      return "IDS_SATURDAY";
    case "SUNDAY":
      return "IDS_SUNDAY";
    default:
      return "";
  }
};

export const convertDayOfWeek = (date: any) => {
  switch (date) {
    case "MONDAY":
      return "T2";
    case "TUESDAY":
      return "T3";
    case "WEDNESDAY":
      return "T4";
    case "THURSDAY":
      return "T5";
    case "FRIDAY":
      return "T6";
    case "SATURDAY":
      return "T7";
    case "SUNDAY":
      return "CN";
    default:
      return "";
  }
};
