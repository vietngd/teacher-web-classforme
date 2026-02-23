import { getProfile } from "@mfc/helpers/api/account";
import { usePostCode } from "@mfc/nobi-hooks/affiliate/usePostCode";
import { setProfile, setToast } from "@mfc/redux/slices/common";
import { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { ButtonCommon } from "../button/Button";
import InputText from "../input/Text";
import DialogCommon from "@mfc/nobi-components/common/dialog/DialogCommon";
import { useRouter } from "next/router";
import { useAppSelector } from "@mfc/redux/hooks";
import { isEmpty } from "@mfc/helpers/utils/common";
import BirdOopsIcon from "@mfc/assests/icons/course/ic_bird_oops.svg";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function AffiliateCodeModal({
  open,
  handleClose,
}: {
  open: boolean;
  handleClose: () => void;
}) {
  const router = useRouter();
  const { ref_code } = router.query;
  const dispatch = useDispatch();
  const { profile } = useAppSelector((state) => state.common);
  const hasRefCode = !isEmpty(profile?.userReference?.referenceCode);
  const t = useTranslations();

  const getProfileAsync = async () => {
    try {
      const res: any = await getProfile();
      if (res?.data?.data) {
        dispatch(setProfile(res?.data?.data));
      }
    } catch (error) {}
  };
  const [dataUser, setDataUser] = useState({
    referenceCode: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [requestPostCode] = usePostCode();

  const onClose = () => {
    setDataUser({ referenceCode: "" });
    handleClose();
  };

  useEffect(() => {
    if (ref_code) setDataUser({ referenceCode: ref_code as string });
  }, [ref_code]);

  const handleSubmitAffialteCode = async () => {
    requestPostCode(
      dataUser.referenceCode,
      setLoading,
      (data: any) => {
        dispatch(
          setToast({
            message: t("IDS_ENTER_REFERRAL_CODE_SUCCESS"),
            type: "success",
            show: true,
          })
        );
        getProfileAsync();
        onClose();
      },
      (error: any) => {}
    );
    setLoading(false);
  };
  const disableButton = useMemo(() => {
    return !dataUser["referenceCode"];
  }, [dataUser]);

  const renderHasRefCodeContent = () => {
    return (
      <div className="flex flex-col items-center justify-center mb-3">
        <Image
          src={BirdOopsIcon.src}
          alt=""
          width={106}
          height={100}
          className="sm:h-[172px] sm:w-[181px] mb-6"
        />
        <p className="text-center mb-1 text-24-32 font-inter-700 text-black">
          {t("IDS_REFERRAL_CODE_ALREADY_ENTERED")}{" "}
        </p>
        <p className="italic text-center tet-16-24 font-inter-400 text-black">
          {t("IDS_ONE_REFERRAL_CODE_PER_ACCOUNT")}
        </p>
      </div>
    );
  };

  return (
    <DialogCommon
      showCloseIcon
      handleClose={handleClose}
      noBg
      open={open}
      titleCustom={
        <p className="text-primary font-inter-700 text-16-24 md:text-20-28 text-center">
          {t("IDS_ENTER_REFERRAL_CODE")}
        </p>
      }
      footer={
        <div className="flex justify-center">
          <ButtonCommon
            onClick={handleSubmitAffialteCode}
            size="l"
            title="Xác nhận"
            disabled={loading || disableButton}
            bgOnHover={loading || disableButton ? "" : "#FD7D9E"}
            buttonType={loading || disableButton ? "gray" : "secondary"}
          />
        </div>
      }
    >
      {hasRefCode ? (
        renderHasRefCodeContent()
      ) : (
        <div className="w-full">
          <InputText
            fixedWidth={false}
            label={t("IDS_REFERRAL_CODE")}
            placeholder={t("IDS_ENTER_REFERRAL_CODE_DISCOUNT")}
            attribute={"referenceCode"}
            dataAttribute={dataUser["referenceCode"]}
            setData={setDataUser}
            data={dataUser}
            isRequired={true}
            validate={() => {}}
            setValidate={() => {}}
            hiddenMsgError={true}
            isPopup
          />
        </div>
      )}
    </DialogCommon>
  );
}
