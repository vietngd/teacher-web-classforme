import {getUrlFileDocument} from "@mfc/helpers/utils/course";
import {createSnackBar} from "@mfc/helpers/utils/snackbar";
import {checkFileType} from "@mfc/helpers/utils/validate";
import {EXCLUDEDTYPE} from "@mfc/helpers/constants/constants";

export const useHandleUploadCertificate = () => {
  const checkFileTypeDocument = (file: any) => {
    if (file?.type?.startsWith("image")) return "image";
    if (file?.type?.startsWith("video")) return "video";
    return "files";
  };
  const uploadFileDocument = async (file: any, fileType: string) => {
    const response = await getUrlFileDocument(file);
    return {
      name: file?.name,
      contentType: file?.type,
      fileSize: file?.size.toString(),
      url: response,
    };
  };

  async function request(listFile: Array<any>, groupId?: string) {
    const images: Array<any> = [];
    const videos: Array<any> = [];
    const files: Array<any> = [];
    for (const file of listFile) {
      if (checkFileType(file, EXCLUDEDTYPE)) {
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
      } else {
        // dispatch(
        //   setToast({
        //     message: "Vui lòng chọn chứng chỉ định dạng PNG, JPG, JPEG, PDF, DOCX",
        //     type: "error",
        //     show: true,
        //   })
        // );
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
