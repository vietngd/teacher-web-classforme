import {
  createUploadUrl,
  deleteAccount,
  getProfile,
  updateUser,
} from "@mfc/helpers/api/account";
import { setProfile, setToast } from "@mfc/redux/slices/common";
import { useAppDispatch, useAppSelector } from "@mfc/redux/hooks";
import { useEffect, useMemo, useRef, useState } from "react";
import FormProfile from "./FormEdit";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { useRouter } from "next/router";
import { useAddLoginType } from "@mfc/nobi-hooks/account/useAddLoginType";
import {
  clearTokenLogout,
  OAuthProviders,
  ZALO_TOKEN,
} from "@mfc/helpers/constants/constants";
import { useRemoveLoginType } from "@mfc/nobi-hooks/account/useRemoveLoginType";
import { getCookie } from "cookies-next";
import ConnectFacebook from "./ConnectFacebook";
import ConnectGoogle from "./ConnectGoogle";
import ConnectZalo from "./ConnectZalo";
import { isMaxInputValid } from "@mfc/helpers/utils/validate";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import LogoutConfirmModal from "@mfc/components/loginV2/LogoutConfirmModal";
import BasicDialog from "@mfc/components/common/v3/BasicDialog";
import DialogConfirm from "@mfc/nobi-components/common/dialog/DialogConfirm";

const EditProfile = () => {
  const t = useTranslations();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { code, state } = router.query;

  const [requestAddLoginType] = useAddLoginType();
  const [requestRemoveLoginType] = useRemoveLoginType();

  const { profile } = useAppSelector((state) => state.common);
  const [loading, setLoading] = useState<boolean>(false);
  const [submittedTime, setSubmittedTime] = useState<any>(null);
  const [openDeleteAccount, setOpenDeleteAccount] = useState<boolean>(false);
  const [validate, setValidate] = useState<any>({});

  const [dataUser, setDataUser] = useState<any>({});

  const isValidData = () => {
    let allRequestOK = true;
    setValidate({ ...validate });
    if (!dataUser["name"] && !dataUser["name"]?.trim()) {
      dispatch(
        setToast({
          message: t("IDS_ERROR_FILL_FULL_NAME"),
          type: "error",
          show: true,
          duration: 5000,
        })
      );
      return false;
    }
    if (!isMaxInputValid(dataUser["name"], 255)) {
      dispatch(
        setToast({
          message: t("IDS_FULL_NAME_MAX_255_CHARS"),
          type: "error",
          show: true,
          duration: 5000,
        })
      );
      return false;
    }
    if (!isMaxInputValid(dataUser["address"], 255)) {
      dispatch(
        setToast({
          message: t("IDS_ADDRESS_MAX_255_CHARS"),
          type: "error",
          show: true,
          duration: 5000,
        })
      );
      return false;
    }

    return true;
  };

  const validateImageFile = (file: File | null) => {
    if (!file)
      return {
        isError: true,
        msg: t("IDS_FILE_NOT_FOUND"),
      };
    // Kiểm tra xem file có phải là ảnh không
    const validImageTypes = ["image/gif", "image/jpeg", "image/png"];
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

  const getUrlImg = async (file: any) => {
    try {
      setLoading(true);
      const { data } = await createUploadUrl({
        originalFileName: file.name, // tên file
        contentType: file.type, // loại file, ví dụ: "image/png"
        size: file.size.toString(), // kích thước file, tính theo bytes
        location: profile?.id, // id của user, để tiện tra cứu
      });
      if (data?.data?.url) {
        const { headers, uploadUrl, url } = data?.data;
        await uploadToGoogleStorage(file, uploadUrl, headers);
        setDataUser((prev: any) => {
          prev["avatar"] = url;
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

  const getProfileAsync = async () => {
    try {
      const res: any = await getProfile();
      if (res?.data?.data) {
        dispatch(setProfile(res?.data?.data));
      }
    } catch (error) {}
  };

  const updateProfileAsync = async () => {
    await setSubmittedTime(Date.now());
    if (isValidData()) {
      try {
        setLoading(true);
        await updateUser({
          name: dataUser?.name,
          avatar: dataUser?.avatar,
          dateOfBirth: dataUser?.dateOfBirth,
          sex: dataUser?.sex,
          address: dataUser.address,
        });
        dispatch(
          setToast({
            message: t("IDS_SUCCESS"),
            type: "success",
            show: true,
          })
        );
        getProfileAsync();
      } catch (error: any) {
        dispatch(
          setToast({
            message: error?.data?.message,
            type: "error",
            show: true,
          })
        );
      } finally {
        setLoading(false);
      }
    }
  };

  const loginSocialAsync = async (requestBody: any) => {
    await requestAddLoginType(
      requestBody,
      setLoading,
      () => {
        getProfileAsync();
      },
      () => {}
    );
  };

  const removeLoginTypeAsync = async (type: string) => {
    await requestRemoveLoginType(
      {
        type: type,
      },
      setLoading,
      () => {
        getProfileAsync();
      },
      () => {}
    );
  };

  const handleDeleteAccount = async () => {
    try {
      await deleteAccount({
        password: "",
        reason: "",
      });
      router.push({ pathname: "/" });
      clearTokenLogout();
      dispatch(setProfile(null));
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.data?.message,
          type: "error",
          show: true,
        })
      );
    }
  };

  const loginTypes = useMemo(() => {
    let res: any = {
      [OAuthProviders.Google]: {},
      [OAuthProviders.Facebook]: {},
      [OAuthProviders.Zalo]: {},
    };
    if (profile?.loginTypes && profile?.loginTypes.length) {
      let google =
        profile?.loginTypes.filter(
          (it: any) => it.code == OAuthProviders.Google
        )[0] || {};
      let facebook =
        profile?.loginTypes.filter(
          (it: any) => it.code == OAuthProviders.Facebook
        )[0] || {};
      let zalo =
        profile?.loginTypes.filter(
          (it: any) => it.code == OAuthProviders.Zalo
        )[0] || {};
      res = {
        [OAuthProviders.Google]: {
          name: google.fullName,
          link: google.code ? true : false,
        },
        [OAuthProviders.Facebook]: {
          name: facebook.fullName,
          link: facebook.code ? true : false,
        },
        [OAuthProviders.Zalo]: {
          name: zalo.fullName,
          link: zalo.code ? true : false,
        },
      };
    }
    return res;
  }, [profile]);

  useEffect(() => {
    if (code && state) {
      const stateLocal = getCookie("stateZalo");
      if (stateLocal == state) {
        loginSocialAsync({
          type: OAuthProviders.Zalo.toUpperCase(),
          context: {
            authorizationCode: code,
            appId: ZALO_TOKEN,
            grantType: "authorization_code",
          },
        });
      }
    }
  }, [code, state]);

  useEffect(() => {
    if (profile) {
      setDataUser((prev: any) => {
        (prev["name"] = profile?.name),
          (prev["avatar"] = profile?.avatar),
          (prev["dateOfBirth"] = profile?.dateOfBirth),
          (prev["sex"] = profile?.sex),
          (prev["phone"] = profile?.phone),
          (prev["address"] = profile?.address),
          (prev["email"] = profile?.email),
          (prev["referenceCode"] = profile.userReference?.referenceCode);
        return { ...prev };
      });
    }
  }, [profile]);
  const disableButton = useMemo(() => {
    return !dataUser["name"] || !dataUser["address"];
  }, [dataUser]);
  return (
    <div className="bg-white rounded-lg p-5">
      <div className="text-primary sm:text-24-32 text-20-28 font-inter-700 pb-5 border-b">
        {t("IDS_PROFILE")}
      </div>
      <div className="pt-5 flex flex-col gap-5">
        <FormProfile
          profile={profile}
          submittedTime={submittedTime}
          dataUser={dataUser}
          setDataUser={setDataUser}
          setValidate={setValidate}
          validate={validate}
          handleAvatarChange={handleAvatarChange}
        />
        <div className="flex flex-col md:flex-row gap-1 md:gap-5">
          <div
            className={
              "label w-[180px] md:text-16-24 text-14-20 font-inter-500"
            }
          >
            {t("IDS_SOCIAL_MEDIA")}
          </div>
          {/* <div className="flex-1 flex flex-col gap-4">
            <ConnectFacebook
              loginSocialAsync={loginSocialAsync}
              removeLoginTypeAsync={removeLoginTypeAsync}
              loginTypes={loginTypes}
            />
            <ConnectGoogle
              loginSocialAsync={loginSocialAsync}
              removeLoginTypeAsync={removeLoginTypeAsync}
              loginTypes={loginTypes}
            />
            <ConnectZalo
              loginSocialAsync={loginSocialAsync}
              removeLoginTypeAsync={removeLoginTypeAsync}
              loginTypes={loginTypes}
            />
          </div> */}
        </div>
        <div className="flex flex-col md:flex-row gap-5">
          <div className={"label w-[180px] hidden md:inline-block"}></div>
          <div className="flex gap-3">
            <button
              onClick={() => {
                setOpenDeleteAccount(true);
              }}
              className={clsx(
                "px-[12px] py-[8px] md:px-[16px] md:py-[8px]",
                "text-14-20 md:text-16-24",
                "h-[36px] md:h-[40px]",
                "gap-1",
                "cursor-pointer relative",
                "w-full md:w-auto font-inter-500 text-red-error flex items-center justify-center rounded-md border-2 border-red-error"
              )}
            >
              {t("IDS_DELETE_ACCOUNT")}
            </button>
            {/* <Button disabled={loading} onClick={updateProfileAsync}>CẬP NHẬT</Button> */}
            <ButtonCommon
              title={t("IDS_SAVE_CHANGES")}
              size={"s"}
              onClick={updateProfileAsync}
              disabled={loading || disableButton}
              bgOnHover={loading || disableButton ? "" : "#FD7D9E"}
              buttonType={loading || disableButton ? "gray" : "secondary"}
            />
          </div>
        </div>
      </div>
      <DialogConfirm
        open={openDeleteAccount}
        title={t("IDS_DELETE_ACCOUNT")}
        content={t("IDS_CONFIRM_DELETE_ACCOUNT_DESCRIPTION")}
        handleClose={() => setOpenDeleteAccount(false)}
        handleConfirm={() => {
          handleDeleteAccount();
        }}
      />
    </div>
  );
};

export default EditProfile;
