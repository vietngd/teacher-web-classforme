import { setToast } from "@mfc/redux/slices/common";
import { useAppDispatch } from "@mfc/redux/hooks";
import { useMemo, useState } from "react";
import InputPassword from "@mfc/nobi-components/common/input/Password";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { useSetPassword } from "@mfc/nobi-hooks/account/useForgotPassword";
import { useRouter } from "next/router";
import Image from "next/image";
import CaretRight from "@mfc/assests/icons/CaretRight.svg";
import { useTranslations } from "next-intl";

interface Props {
  data: any;
  setData: any;
  loading: boolean;
  setLoading: Function;
  onSuccess: Function;
  onCancelForm: Function;
}

const ConfirmPassword = (props: Props) => {
  const { data, setData, loading, setLoading, onSuccess, onCancelForm } = props;
  const t = useTranslations()
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [requestSetPassword] = useSetPassword();
  const [submittedTime, setSubmittedTime] = useState<any>(null);
  const [validate, setValidate] = useState<any>({});

  const isValidData = () => {
    let allRequestOK = true;
    setValidate({ ...validate });
    Object.values(validate).forEach((it: any) => {
      if (it.isError === true) {
        allRequestOK = false;
      }
    });

    if (!allRequestOK) {
      dispatch(
        setToast({
          message: t('IDS_MIN_6_CHARACTERS'),
          type: "error",
          show: true,
          duration: 5000
        })
      )
      return allRequestOK;
    }
    if (data["passwordNew"] != data["passwordNewConfirm"]) {
      dispatch(
        setToast({
          message: t('IDS_NEW_PASSWORDS_DO_NOT_MATCH'),
          type: "error",
          show: true,
          duration: 5000
        })
      )
      return false;
    }
    return allRequestOK;
  };

  const onUpdatePassword = async () => {
    await setSubmittedTime(Date.now());

    if (isValidData()) {
      let dataRequest = {
        password: data['passwordNew'],
        token: data['token'],
        secret: data['otp'],
      };
      await requestSetPassword(
        dataRequest,
        setLoading,
        () => {
          onSuccess()
          setValidate({});
          setSubmittedTime(null);
          router.push("/account/settings/password")

        },
        () => {
        },
      )
    }
  };

  const disableButton = useMemo(() => {
    return !data['passwordNew'] || !data['passwordNewConfirm'];
  }, [data]);

  return (
    <div className="">
      <div className="flex items-center text-primary text-20-28 md:text-24-32 font-inter-700 pb-3 md:pb-5 border-b gap-1">
        <Image
          alt=""
          src={CaretRight}
          width={24}
          height={24}
          className={"rotate-180 cursor-pointer"}
          onClick={() => {
            onCancelForm()
          }}
        />
        {t('IDS_FORGOT_PASSWORD')}
      </div>
      <div className="pt-3 md:pt-5 flex flex-col gap-2 md:gap-5">
        <InputPassword
          label={t('IDS_NEW_PASSWORD')}
          placeholder={t('IDS_ENTER_PASSWORD_PLACEHOLDER')}
          attribute={"passwordNew"}
          dataAttribute={data["passwordNew"]}
          setData={setData}
          data={data}
          isRequired={true}
          validate={validate}
          setValidate={setValidate}
          hiddenMsgError={true}
          submittedTime={submittedTime}
          rules={[{ pattern: /.{6,}/, message: t('IDS_MIN_6_CHARACTERS') },]}
        />
        <InputPassword
          label={t('IDS_CONFIRM_PASSWORD')}
          placeholder={t('IDS_ENTER_CONFIRM_PASSWORD')}
          attribute={"passwordNewConfirm"}
          dataAttribute={data["passwordNewConfirm"]}
          setData={setData}
          data={data}
          isRequired={true}
          validate={validate}
          setValidate={setValidate}
          hiddenMsgError={true}
          submittedTime={submittedTime}
          rules={[{ pattern: /.{6,}/, message: t('IDS_MIN_6_CHARACTERS') },]}
        />

        <div className="flex md:gap-5">
          <div className="label w-1/2 md:w-[180px] inline-block"></div>
          <div className="flex w-1/2 md:gap-1">
            <ButtonCommon
              title={t('IDS_SAVE_CHANGES')}
              size={"s"}
              onClick={onUpdatePassword}
              disabled={loading || disableButton}
              bgOnHover={(loading || disableButton) ? "#B0B0B0" : "#FD7D9E"}
              buttonType={(loading || disableButton) ? "gray" : "secondary"}
            />
          </div>
        </div>
      </div>
    </div>

  );

};

export default ConfirmPassword;
