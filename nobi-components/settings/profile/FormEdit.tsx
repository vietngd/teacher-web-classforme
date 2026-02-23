import UserDefaultImg from "@mfc/assests/images/user_default.svg";
import AffiliateCodeModal from "@mfc/nobi-components/common/dialog/DialogAffiliate";
import { MyDatePicker } from "@mfc/nobi-components/common/input/MyDatePicker";
import SelectCommon from "@mfc/nobi-components/common/input/SelectCommon";
import InputText from "@mfc/nobi-components/common/input/Text";
import TextCommon from "@mfc/nobi-components/common/input/TextCommon";
import { format } from "date-fns";
import Image from "next/image";
import { useRouter } from "next/router";
import { useState } from "react";
import clsx from "clsx";
import { isEmpty } from "@mfc/helpers/utils/common";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { SSO_URL } from "@mfc/helpers/utils/oauth2";
interface Props {
  setDataUser: Function;
  dataUser: any;
  validate: Function;
  setValidate: Function;
  handleAvatarChange: any;
  submittedTime: any;
  profile: any;
}

const FormProfile = (props: Props) => {
  const {
    setDataUser,
    dataUser,
    validate,
    setValidate,
    handleAvatarChange,
    submittedTime,
  } = props;
  const t = useTranslations()
  const router = useRouter();
  const { ref_code, open } = router.query
  // const [open, setOpen] = useState(false);
  const handleSSOEditProfile = (path: string) => {
    router.push(`${SSO_URL}${path}`)
  }
  return (
    <div className="flex flex-col sm:gap-5 gap-3">
      <div className="flex flex-col md:flex-row gap-3 md:gap-5">
        <div className={"label w-[180px] md:text-16-24 text-14-20 font-inter-500"}>
          {t('IDS_AVATAR')}
        </div>
        <div className="flex-1 flex justify-between ">
          <div className="flex items-start gap-2">
            <Image
              src={dataUser.avatar || UserDefaultImg.src}
              alt="user"
              className="w-[120px] h-[120px] md:w-[190px] md:h-[190px] object-cover rounded-xl"
              width={120}
              height={120}
            />
          </div>
          {/* <div className="w-[140px] md:w-[160px]">
            <button
              className={clsx(
                "px-[12px] py-[8px] md:px-[16px] md:py-[8px]",
                "text-14-20 md:text-16-24",
                "h-[36px] md:h-[40px]",
                "gap-1",
                "cursor-pointer relative",
                "inline-flex items-center justify-center rounded-[4px] normal-case border-2 border-button-primary text-button-primary font-inter-500"
              )}
            >
              <CameraAltOutlinedIcon />
              Tải hình ảnh
              <input type="file" onChange={(e) => handleAvatarChange(e)} className={"opacity-0 absolute inset-0 cursor-pointer hover:file:cursor-pointer"} />
            </button>
            <div className="mt-1 md:text-14-20 text-12-16">
              <span>
                Cỡ lớn nhất - 2MB
                <br />
                Định dạng JPG hoặc PNG
              </span>
            </div>
          </div> */}
        </div>
      </div>
      <InputText
        label={t('IDS_FULL_NAME')}
        placeholder=""
        attribute={"name"}
        dataAttribute={dataUser["name"]}
        setData={setDataUser}
        data={dataUser}
        isRequired={true}
        validate={validate}
        setValidate={setValidate}
        hiddenMsgError={true}
        submittedTime={submittedTime}
        disabled
      />
      <div>
        <p className="text-14-20 md:text-16-24 font-inter-400">
          <i>
            {t('IDS_TEACHER_PROFILE_INFO')}&nbsp;
            <Link href="/account/teaching-profile/teacher-profile" className="underline text-primary font-inter-500">{t('IDS_TEACHER_PROFILE')}</Link>.
          </i>
        </p>
      </div>
      <div className="flex flex-col gap-3 md:flex-row md:gap-5">
        <div className="flex-1 flex flex-col">
          <SelectCommon
            label={t('IDS_GENDER')}
            placeholder={t('IDS_GENDER_PLACEHOLDER')}
            attribute={"sex"}
            dataAttribute={dataUser["sex"]}
            setData={setDataUser}
            data={dataUser}
            disabled={false}
            isRequired={false}
            validate={validate}
            setValidate={setValidate}
            hiddenMsgError={true}
            submittedTime={submittedTime}
            optionValues={[
              { label: t('IDS_MALE'), value: "MALE" },
              { label: t('IDS_FEMALE'), value: "FEMALE" },
              { label: t('IDS_OTHER'), value: "OTHER" },
            ]}
          />
        </div>
        <div className="flex flex-col md:flex-row gap-1 md:gap-5 md:items-center">
          <p className="text-14-20 font-inter-500 md:text-16-24">{t('IDS_DATE_OF_BIRTH')}</p>
          <MyDatePicker
            fontSize="text-14-20"
            padding="md:px-4 md:py-2 p-2"
            onChange={(date) => {
              setDataUser({
                ...dataUser,
                dateOfBirth: format(date, "yyyy-MM-dd"),
              });
            }}
            value={dataUser.dateOfBirth && new Date(dataUser.dateOfBirth)}
            beforeDate={new Date()}
          />
        </div>
      </div>
      <InputText
        label={t('IDS_ADDRESS_LABEL')}
        placeholder={t('IDS_ENTER_PROVINCE')}
        attribute={"address"}
        dataAttribute={dataUser["address"]}
        setData={setDataUser}
        data={dataUser}
        disabled={false}
        isRequired={true}
        validate={validate}
        setValidate={setValidate}
        hiddenMsgError={true}
        submittedTime={submittedTime}
      />
      <TextCommon
        type="disabled"
        label={t('IDS_REFERRAL_CODE')}
        attribute={"referenceCode"}
        dataAttribute={dataUser["referenceCode"]}
        data={dataUser}
        disabled={true}
        isRequired={false}
        noDataText={t('IDS_NO_REFERRAL_CODE')}
        textEdit={t('IDS_ENTER_CODE')}
        onClickText={() => {
          // setOpen(true);
          router.push({
            pathname: "/account/settings/profile",
            query: { open: "ref_code" },
          });
        }}
      />
      <TextCommon
        label={t('IDS_PHONE')}
        type="disabled"
        placeholder=""
        attribute={"phone"}
        dataAttribute={dataUser["phone"]}
        data={dataUser}
        disabled={true}
        isRequired={false}
        noDataText={t('IDS_NO_PHONE_NUMBER')}
        textEdit={t('IDS_CHANGE')}
        onClickText={() => {
          // router.push({ pathname: "/account/settings/profile/update-phone" });
          handleSSOEditProfile('/change-phone')
        }}
      />
      <TextCommon
        label={"Email"}
        attribute={"email"}
        dataAttribute={dataUser["email"]}
        data={dataUser}
        isRequired={false}
        noDataText={t('IDS_NO_EMAIL')}
        textEdit={t('IDS_CHANGE')}
        onClickText={() => {
          // router.push({ pathname: "/account/settings/profile/update-email" });
          handleSSOEditProfile('/change-email')
        }}
      />

      <AffiliateCodeModal
        handleClose={() => {
          // setOpen(false);
          router.push({
            pathname: "/account/settings/profile",
          });
        }}
        open={!isEmpty(ref_code) || open === 'ref_code'}
      />
    </div>
  );
};

export default FormProfile;
