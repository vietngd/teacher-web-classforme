import icCheck from "@mfc/assests/icons/ic_check.svg";
import { useAppDispatch, useAppSelector } from "@mfc/redux/hooks";
import { useEffect, useState } from "react";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import CustomRadio from "@mfc/nobi-components/common/CustomRadio";
import InputText from "@mfc/nobi-components/common/input/Text";
import InputPassword from "@mfc/nobi-components/common/input/Password";
import { useRouter } from "next/router";
import { setProfile, setToast } from "@mfc/redux/slices/common";
import { isEmpty } from "@mfc/helpers/utils/common";
import { getCookie } from "cookies-next";
import {
  clearTokenLogout,
  DOMAIN_URL, TEACHER_TOKEN,
} from "@mfc/helpers/constants/constants";
import { deleteAccount } from "@mfc/helpers/api/account";
import DialogNotiLogout from "@mfc/nobi-components/common/dialog/DialogNotiLogout";
import Image from "next/image";
import CaretLeft from "@mfc/assests/icons/CaretLeft.svg";
import { useTranslations } from "next-intl";

const DeleteAccount = () => {
  const t = useTranslations()
  const dispatch = useAppDispatch();
  const { profile } = useAppSelector((state) => state.common);
  const [loading, setLoading] = useState<boolean>(false);
  const [isNotiDeleteDialog, setIsNotiDeleteDialog] = useState<boolean>(false);
  const [submittedTime, setSubmittedTime] = useState<any>(null);
  const [validate, setValidate] = useState<any>({});
  const router = useRouter();

  const reasonList = [
    {
      label: t('IDS_NO_LONGER_USE_ACCOUNT'),
      value: "Tôi không muốn sử dụng tài khoản này nữa",
    },
    {
      label: t('IDS_SWITCH_TO_OTHER_APP'),
      value: "Tôi muốn chuyển sang sử dụng ứng dụng khác",
    },
    {
      label: t('IDS_OTHER'),
      value: "other",
    },
  ];
  const [dataUser, setDataUser] = useState<any>({});

  const isValidData = () => {
    if (!dataUser["reason"]?.trim()) {
      dispatch(
        setToast({
          message: t('IDS_REASON_CANNOT_BE_EMPTY'),
          type: "error",
          show: true,
          duration: 5000,
        })
      );
      return false;
    }
    if (validate["password"] && validate["password"].isError) {
      dispatch(
        setToast({
          message: t('IDS_PASSWORD_CANNOT_BE_EMPTY'),
          type: "error",
          show: true,
          duration: 5000,
        })
      );
      return false;
    }

    return true;
  };

  const onChangeRadioReason = (el: string) => {
    setDataUser((prev: any) => {
      prev["reason"] = el;
      return { ...prev };
    });
    // reasonOther: dataUser.reason == "other" && el == "other" ? dataUser.reasonOther : ""
  };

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

  useEffect(() => {
    const token = getCookie(TEACHER_TOKEN, { domain: DOMAIN_URL });
    if (isEmpty(token)) {
      document.getElementById("login_btn")?.click();
    }
  }, []);

  const deleteAccountAsync = async () => {
    await setSubmittedTime(Date.now());

    if (isValidData()) {
      // let reason = dataUser["reason"] == "other" ? (dataUser["reasonOther"] || "") : dataUser["reason"];
      let reason = `${dataUser["reason"]}. ${dataUser["reasonOther"] || ""}`;
      try {
        setLoading(true);
        const res: any = await deleteAccount({
          password: dataUser.password,
          reason: reason,
        });
        if (res.data) {
          setIsNotiDeleteDialog(true);
          setTimeout(() => {
            setIsNotiDeleteDialog(false);
            router.push({ pathname: "/" });
            clearTokenLogout();
            dispatch(setProfile(null));
          }, 2000);
        }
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

  const onBack = () => {
    router.back();
  };

  return (
    <div className="bg-white rounded-lg p-2 md:p-5 text-14-20 md:text-16-24">
      <div className="flex flex-row items-center pb-3 md:pb-5 border-b">
        <Image
          src={CaretLeft.src}
          alt=""
          className="w-4 h-4 md:w-6 md:h-6 r-1 mr-1 md:mr-2 cursor-pointer"
          width={16}
          height={16}
          onClick={onBack}
        />
        <div className="text-primary text-20-28 md:text-24-32 font-inter-700">
          {t('IDS_DELETE_ACCOUNT')}
        </div>
      </div>
      <div className="pt-3 md:pt-5 flex flex-col pb-3 md:pb-6">
        <div className="flex flex-col gap-1 md:gap-3 pb-4 md:pb-6">
          <div className="text-14-20 md:text-16-24 font-inter-700 pb-2 md:pb-0">
            {t('IDS_CONFIRM_DELETE_ACCOUNT_REASON')}<span className="ml-[2px] text-[#EC3A39]">*</span>
          </div>
          {reasonList.map((it) => {
            return (
              <CustomRadio
                key={it.value}
                label={<div className="text-14-20 md:text-16-24">{it.label}</div>}
                checked={it.value == dataUser.reason}
                onClickRadio={() => onChangeRadioReason(it.value)}
              />
            );
          })}
          <InputText
            label={t('IDS_OTHER_REASON')}
            placeholder={t('IDS_ENTER_REASON')}
            attribute={"reasonOther"}
            dataAttribute={dataUser["reasonOther"]}
            setData={setDataUser}
            data={dataUser}
            disabled={!(dataUser.reason == "other")}
            isRequired={false}
            validate={validate}
            setValidate={setValidate}
            hiddenMsgError={true}
            submittedTime={submittedTime}
            hasBorder={false}
            multiline
            rows={2}
            labelStyled={"!items-start"}
          />
        </div>

        <div className="flex flex-col font-inter text-14-20 md:text-16-24 pb-2 md:pb-3">
          <div className="text-14-20 md:text-16-24 font-inter-700 pb-1">
            {t('IDS_CONFIRM_DELETE_ACCOUNT')}
          </div>
          <div className="italic text-14-20 md:text-16-24 pb-2 md:pb-3">
            {t('IDS_ENTER_PASSWORD_TO_DELETE_ACCOUNT')}
          </div>
          <div className="text-14-20 md:text-16-24 pb-1">
            <div className="flex gap-2">
              <Image
                src={icCheck.src}
                alt="icon check"
                width={24}
                height={24}
                className={"w-[24px] h-[24px]"}
              />
              {t('IDS_LOGOUT_ALL_DEVICES')}
            </div>
            <div className="flex gap-2">
              <Image
                src={icCheck.src}
                alt="icon check"
                width={24}
                height={24}
                className={"w-[24px] h-[24px]"}
              />
              {t('IDS_NO_DATA_STORED')}
            </div>
          </div>
        </div>

        <InputPassword
          label={t('IDS_CURRENT_PASSWORD')}
          placeholder={t('IDS_ENTER_PASSWORD')}
          attribute={"password"}
          dataAttribute={dataUser["password"]}
          setData={setDataUser}
          data={dataUser}
          isRequired={true}
          validate={validate}
          setValidate={setValidate}
          hiddenMsgError={true}
          submittedTime={submittedTime}
          rules={[{ pattern: /.{6,}/, message: t('IDS_PASSWORD_ENTER_MIN_6_CHARACTERS') }]}
        />
      </div>
      <div className="flex flex-col md:flex-row gap-5">
        <div className={"label w-[180px] hidden md:inline-block"}></div>
        <div className="flex gap-3">
          <ButtonCommon
            title={t('IDS_CANCEL')}
            size={"s"}
            onClick={() => {
              router.push("/account/settings/profile");
            }}
            disabled={loading}
            bgOnHover={"#059341"}
            buttonType={"primary"}
          />

          <ButtonCommon
            title={t('IDS_CONFIRM')}
            size={"s"}
            onClick={deleteAccountAsync}
            disabled={loading || (isEmpty(dataUser.reason) || isEmpty(dataUser.password))}
            bgOnHover={"#FD7D9E"}
            buttonType={`${(isEmpty(dataUser.reason) || isEmpty(dataUser.password)) ? "gray" : "secondary"}`}
          />
          {/* <Button disabled={loading} onClick={updateProfileAsync}>CẬP NHẬT</Button> */}
        </div>
      </div>

      <DialogNotiLogout
        open={isNotiDeleteDialog}
        content={t('IDS_COME_BACK_LATER')}
        title={t('IDS_DELETE_ACCOUNT_SUCCESS')}
      />
    </div>
  );
};

export default DeleteAccount;
