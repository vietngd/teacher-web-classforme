import {isEmpty} from "@mfc/helpers/utils/common";
import {getUrlFile} from "@mfc/helpers/utils/chat";

export const useHandlerSendFiles = () => {
  const checkFileType = (file: any) => {
    if (file?.type?.startsWith("image")) return "image";
    if (file?.type?.startsWith("video")) return "video";
    return "files";
  };

  const uploadFile = async (file: any, fileType: string, groupId: string) => {
    const response = await getUrlFile(file, fileType === "files" ? "files" : "medias", String(groupId));
    return {
      name: file?.name,
      type: file?.type,
      size: file?.size.toString(),
      url: response,
    };
  };

  async function request(
    listFile: Array<any>,
    groupId: string,
    sendMessageSocket: Function,
  ) {
    const images: Array<any> = [];
    const videos: Array<any> = [];
    const files: Array<any> = [];
    for (const file of listFile) {
      const fileType = checkFileType(file);
      const data = await uploadFile(file, fileType, groupId);
      if (data?.url) {
        if (fileType === "image") {
          images.push(data);
        } else if (fileType === "video") {
          videos.push(data);
        } else {
          files.push(data);
        }
      }
    }

    if (!isEmpty(images)) {
      await sendMessageSocket({
        medias: images,
      });
    }
    if (!isEmpty(videos)) {
      videos.forEach((video: any) => {
        sendMessageSocket({medias: [video]});
      });
    }
    if (!isEmpty(files)) {
      files.forEach((file: any) => {
        sendMessageSocket({files: [file]});
      });
    }
  }

  return [
    request
  ]
}