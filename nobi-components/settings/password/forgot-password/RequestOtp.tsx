import InputText from "@mfc/nobi-components/common/input/Text";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import Image from "next/image";
import CaretRight from "@mfc/assests/icons/CaretRight.svg";
import { useMemo } from "react";
import { useTranslations } from "next-intl";


interface Props {
  data: any;
  setData: any;
  sendOtpAsync: any;
  loading: boolean;
  setLoading: Function;
  onSuccess: Function;
  onCancelForm: Function;
  countDown: number;
}

const RequestOtp = (props: Props) => {
  const t = useTranslations()
  const { countDown, data, setData, loading, setLoading, sendOtpAsync, onSuccess, onCancelForm } = props;
  const onSubmit = () => {
    sendOtpAsync(
      (res: any) => {
        onSuccess();
        setData((prev: any) => {
          prev['token'] = res.token;
          return { ...prev };
        })
      }
    )
  };

  const disableButton = useMemo(() => {
    return !data['phoneOrEmail'];
  }, [data]);

  return (
    <div>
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
      <div className="pt-3 md:pt-5 flex flex-col gap-5">
        <div>
          <InputText
            label={t('IDS_PHONE_EMAIL')}
            placeholder={t('IDS_ENTER_PHONE_EMAIL')}
            attribute={"phoneOrEmail"}
            dataAttribute={data["phoneOrEmail"]}
            setData={setData}
            data={data}
            isRequired={true}
            validate={() => {
            }}
            setValidate={() => {
            }}
            hiddenMsgError={true}
            submittedTime={null}
          />
          <div className="flex md:gap-5 mt-1">
            <div className={"label w-[180px] hidden md:inline-block"}></div>
            <div className="text-14-20 italic font-inter-400 flex-1">
              {t('IDS_ENTER_PHONE_EMAIL_TO_RESET_PASSWORD')}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-5">
          <div className={"label w-[180px] hidden md:inline-block"}></div>
          <div className="flex gap-1">
            <ButtonCommon
              title={t("IDS_SEND_OTP")}
              size={"s"}
              onClick={onSubmit}
              disabled={loading || countDown > 0 || disableButton}
              bgOnHover={(loading || countDown > 0 || disableButton) ? "#B0B0B0" : "#FD7D9E"}
              buttonType={(loading || countDown > 0 || disableButton) ? "gray" : "secondary"}
            />
          </div>
        </div>
      </div>
    </div>

  );

};

export default RequestOtp;
