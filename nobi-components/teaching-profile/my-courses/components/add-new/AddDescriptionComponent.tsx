import CustomInputTextComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomInputTextComponent";
import TitleComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/TitleComponent";
import clsx from "clsx";
import CameraAltOutlinedIcon from "@mui/icons-material/CameraAltOutlined";
import Image from "next/image";
import { setToast } from "@mfc/redux/slices/common";
import { createUploadUrl } from "@mfc/helpers/api/account";
import { useAppDispatch } from "@mfc/redux/hooks";
import { useState } from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
const CustomEditor = dynamic(
  () => import("@mfc/nobi-components/common/custom-editor"),
  {
    ssr: false,
  }
);

interface Props {
  dataUser: any;
  setDataUser: Function;
  setValidate: Function;
  validate: any;
}

const AddDescriptionComponent = (props: Props) => {
  const { dataUser, setDataUser, setValidate, validate } = props;
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState<boolean>(false);
  const t = useTranslations();
  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e?.target?.files && e?.target?.files[0];
    let valid = validateImageFile(file);

    if (valid.isError) {
      dispatch(
        setToast({
          message: valid.msg,
          type: "error",
          show: true,
          duration: 5000,
        })
      );
      return;
    }
    try {
      // Nếu không có lỗi, tiếp tục xử lý ảnh
      const url = await getUrlImg(file);
      // Tiếp tục xử lý với url của ảnh...
    } catch (error: any) {
      // Xử lý lỗi và thông báo lỗi cho người dùng
      dispatch(
        setToast({
          message: error?.message,
          type: "error",
          show: true,
        })
      );
    }
  };

  const validateImageFile = (file: File | null) => {
    if (!file)
      return {
        isError: true,
        msg: t("IDS_FILE_NOT_FOUND"),
      };
    // Kiểm tra xem file có phải là ảnh không
    const validImageTypes = ["image/jpg", "image/jpeg", "image/png"];
    if (!validImageTypes.includes(file.type?.toLocaleLowerCase())) {
      return {
        isError: true,
        msg: t("IDS_UPLOAD_IMAGE_ONLY"),
      };
    }
    const fileSizeInMB = file?.size / (1024 * 1024);
    const maxSizeInMB = 25;
    if (fileSizeInMB > maxSizeInMB) {
      return {
        isError: true,
        msg: t("IDS_FILE_SIZE_LIMIT_25MB"),
      };
    }
    return {
      isError: false,
      msg: "",
    };
  };

  const getUrlImg = async (file: any) => {
    try {
      setLoading(true);
      const { data } = await createUploadUrl({
        originalFileName: file.name, // tên file
        contentType: file.type, // loại file, ví dụ: "image/png"
        size: file.size.toString(), // kích thước file, tính theo bytes
        // location: profile?.id, // id của user, để tiện tra cứu
      });
      if (data?.data?.url) {
        const { headers, uploadUrl, url } = data?.data;
        await uploadToGoogleStorage(file, uploadUrl, headers);
        setDataUser((prev: any) => {
          prev["imageUrl"] = url;
          return { ...prev };
        });
      }
    } catch (error: any) {
      dispatch(
        setToast({
          message:
            error?.data?.code === "error.storage.limitFileSize"
              ? t("IDS_FILE_SIZE_LIMIT_25MB")
              : error?.data?.message || t("IDS_ERROR_OCCURRED"),
          type: "error",
          show: true,
        })
      );
    } finally {
      setLoading(false);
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

  return (
    <div className="py-4 md:py-5 border-b border-gray-1D border-dashed	">
      <TitleComponent title={`2. ${t("IDS_DESCRIPTION")}`}>
        <div className="flex flex-col gap-4 md:gap-5">
          <div className="flex flex-col md:flex-row gap-4 md:gap-6">
            <div className="flex-1">
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_COURSE_IMAGE")}
              </div>
              <div className="flex flex-col items-start gap-2">
                {dataUser.imageUrl ? (
                  <Image
                    src={dataUser.imageUrl}
                    alt="user"
                    className="w-[308px] h-[148px] md:w-[308px] md:h-[148px] object-cover rounded"
                    width={308}
                    height={148}
                  />
                ) : null}
                <div className="flex gap-6">
                  <div className="flex gap-2 md:gap-4 items-center">
                    <button
                      className={clsx(
                        "px-[12px] py-[8px] lg:px-[16px] lg:py-[8px]",
                        "text-14-20 lg:text-16-24",
                        "h-[36px] lg:h-[40px]",
                        "gap-1 md:gap-2",
                        "w-[150px] lg:w-[160px]",
                        "cursor-pointer relative",
                        "inline-flex items-center justify-center rounded-[4px] normal-case border-2 border-button-primary text-button-primary font-inter-500"
                      )}
                    >
                      <CameraAltOutlinedIcon />
                      <span className={"text-14-20 lg:text-16-24"}>
                        {t("IDS_UPLOAD_IMAGE")}
                      </span>
                      <input
                        type="file"
                        onChange={(e) => handleAvatarChange(e)}
                        className={
                          "opacity-0 absolute inset-0 cursor-pointer hover:file:cursor-pointer"
                        }
                      />
                    </button>
                    <div className="lg:text-14-20 text-12-16">
                      {t("IDS_MAX_SIZE_25MB")} <br />
                      {t("IDS_JPG_JPEG_PNG_FORMAT")}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <CustomInputTextComponent
                label={t("IDS_COURSE_INTRO_VIDEO")}
                attribute={"previewVideoUrl"}
                dataAttribute={dataUser["previewVideoUrl"]}
                setData={setDataUser}
                data={dataUser}
                setValidate={setValidate}
                validate={validate}
                placeholder={t("IDS_ENTER_VIDEO_LINK")}
                rules={[
                  {
                    pattern: /^(https?|ftp)?:\/\/[^\s/$.?#].[^\s]*$|^$/,
                    message: t("IDS_INVALID_LINK"),
                  },
                ]}
              />
            </div>
          </div>

          {/*Giới thiệu về khoá học*/}
          <div className="flex flex-col">
            <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
              {t("IDS_COURSE_INTRO")}
            </div>
            <CustomEditor
              attribute={"description"}
              dataAttribute={dataUser["description"]}
              data={dataUser}
              setData={setDataUser}
              placeholder={t("IDS_ENTER_COURSE_INTRO")}
            />
          </div>

          {/*Lợi ích khi tham gia khóa học*/}
          <div className="flex flex-col">
            <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
              {t("IDS_COURSE_BENEFITS")}
            </div>
            <CustomEditor
              attribute={"objectives"}
              dataAttribute={dataUser["objectives"]}
              data={dataUser}
              setData={setDataUser}
              placeholder={t("IDS_ENTER_COURSE_BENEFITS")}
            />
          </div>
        </div>
      </TitleComponent>
    </div>
  );
};

export default AddDescriptionComponent;
