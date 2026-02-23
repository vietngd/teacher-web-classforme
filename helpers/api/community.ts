import { validateFileSizeCommunity } from "../constants/community";
import api from "./api";

export const getListGroups = async (params: any, cancelParams?: any) => {
  let optionsApi: any = {
    url: `/sns/contexts`,
    method: "get",
    params,
    headers: { "m-identify-mode": "uai" },
  };
  if (cancelParams) optionsApi = { ...optionsApi, ...cancelParams };
  return api(optionsApi);
};

export const createUploadUrlCommunity = async (data: any) => {
  return await api({
    url: `/sns/v1/medias/upload`,
    method: "post",
    data,
    headers: { "m-identify-mode": "uai" },
  });
};

export const postContext = async (data: any) => {
  return await api({
    url: `/sns/posts`,
    method: "post",
    data,
    headers: { "m-identify-mode": "uai" },
  });
};

export const postContextUpdate = async (data: any, id: string) => {
  return await api({
    url: `/sns/posts/${id}`,
    method: "put",
    data,
    headers: { "m-identify-mode": "uai" },
  });
};

export const getDetailInfoGroup = async (groupId: string | number) => {
  return await api({
    url: `/sns/contexts/${groupId}`,
    method: "get",
    headers: { "m-identify-mode": "uai" },
  });
};

export const getDetailMembersGroup = async (groupId: string | number) => {
  return await api({
    url: `/sns/contexts/${groupId}/members`,
    method: "get",
    headers: { "m-identify-mode": "uai" },
  });
};

export const getPostListInGroup = async (
  groupId: string | number,
  params: any
) => {
  return await api({
    url: `/sns/contexts/${groupId}/posts`,
    method: "get",
    headers: { "m-identify-mode": "uai" },
    params,
  });
};

export const getMediasListInGroup = async (
  groupId: string | number,
  params: any
) => {
  return await api({
    url: `/sns/contexts/${groupId}/medias`,
    method: "get",
    headers: { "m-identify-mode": "uai" },
    params,
  });
};

export const postComment = async (data: any) => {
  return await api({
    url: `/sns/comment/create`,
    method: "post",
    data,
    headers: { "m-identify-mode": "uai" },
  });
};

export const getPostDetail = async (id: any) => {
  return await api({
    url: `/sns/posts/${id}`,
    method: "get",
    headers: { "m-identify-mode": "uai" },
  });
};

export const getCommentList = async (params: any) => {
  return await api({
    url: `/sns/comment`,
    method: "get",
    headers: { "m-identify-mode": "uai" },
    params,
  });
};
export const useHandleUploadAssignmentCommunity = () => {
  const checkFileTypeDocument = (file: any) => {
    if (file?.type?.startsWith("image")) return "image";
    if (file?.type?.startsWith("video")) return "video";
    return "files";
  };

  const uploadFileDocument = async (file: any, fileType: string) => {
    const response: any = await getUrlFileDocument(file, fileType);
    return {
      name: file?.name,
      type: file?.type,
      fileSize: file?.size.toString(),
      url: response.url,
      id: response.id,
    };
  };

  async function request(listFile: Array<any>) {
    const images: Array<any> = [];
    const videos: Array<any> = [];
    const files: Array<any> = [];
    for (const file of listFile) {
      const fileType = checkFileTypeDocument(file);
      const data = await uploadFileDocument(file, fileType);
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
    return {
      files,
      images,
      videos,
    };
  }

  return [request];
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

export const getUrlFileDocument = async (file: any, fileType: string) => {
  try {
    validateFileSizeCommunity(file);
    const code = fileType == "video" ? "sns-vid-z1" : "sns-doc-z0";
    const { data } = await createUploadUrlDocument(
      {
        fileName: file.name,
        label: file.name,
        fileType: file.type,
        fileSize: file.size.toString(),
      },
      code
    );
    if (data?.data?.url) {
      const { headers, uploadUrl, url, id } = data?.data;
      await uploadToGoogleStorage(file, uploadUrl, headers);
      await confirmationUpload({ ids: [id] });
      return { url: url, id: id };
    }
  } catch (error: any) {
    console.error("Tệp bạn chọn sai định dạng cho phép", error);
    // createSnackBar({ message: "Tệp bạn chọn sai định dạng cho phép." });
  }
};
export const createUploadUrlDocument = async (data: any, code: string) => {
  return await api({
    url: `/sns/v1/medias/create-signed-upload-url`,
    method: "post",
    data,
    headers: {
      "x-uploader-code": code || "sns-doc-z0",
    },
  });
};

export const confirmationUpload = async (data: any) => {
  return await api({
    url: `/sns/v1/medias/upload-confirmation`,
    method: "post",
    data,
  });
};

export const getPostList = async (params: any) => {
  return await api({
    url: `/sns/posts`,
    method: "get",
    headers: { "m-identify-mode": "uai" },
    params,
  });
};

export const fetPinPost = async (
  groupId: any,
  postId: string,
  isPin: boolean
) => {
  return await api({
    url: `/sns/contexts/${groupId}/post/${postId}/pin/${isPin}`,
    method: "post",
    headers: { "m-identify-mode": "uai" },
  });
};

export const getMyPostList = async (groupId: string | number, params: any) => {
  return await api({
    url: `/sns/contexts/${groupId}/personal`,
    method: "get",
    headers: { "m-identify-mode": "uai" },
    params,
  });
};
export const confirmationEvent = async (data: any) => {
  return await api({
    url: `/utilities/calendar/confirm`,
    method: "post",
    headers: { "m-identify-mode": "uai" },
    data,
  });
};
