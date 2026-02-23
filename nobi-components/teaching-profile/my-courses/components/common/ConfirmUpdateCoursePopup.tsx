import IcBirdMac from "@mfc/assests/icons/ic_bird_mac.svg";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import DialogCommon from "@mfc/nobi-components/common/dialog/DialogCommon";

import { useTranslations } from "next-intl";
import Image from "next/image";

interface Props {
  showPopUpStatus: boolean;
  setShowPopUpStatus: Function;
  titleCourse?: string;
  onAccept: Function;
}
const ConfirmUpdateCoursePopup = ({
  showPopUpStatus,
  setShowPopUpStatus,
  titleCourse,
  onAccept,
}: Props) => {
  const t = useTranslations();
  return (
    <DialogCommon
      showCloseIcon
      handleClose={() => {
        setShowPopUpStatus(false);
      }}
      noBg
      open={showPopUpStatus}
      footer={
        <div className="flex justify-center gap-2 md:gap-4">
          <div>
            <ButtonCommon
              bgOnHover=""
              onClick={() => setShowPopUpStatus(false)}
              size="l"
              buttonType="primary"
              title={t("IDS_CANCEL")}
              disabled={false}
            />
          </div>
          <div>
            <ButtonCommon
              bgOnHover="#FD7D9E"
              onClick={() => onAccept()}
              size="l"
              buttonType="secondary"
              title={t("IDS_AGREE")}
              disabled={false}
            />
          </div>
        </div>
      }
    >
      <div className="flex flex-col justify-center items-center gap-2 md:gap-6">
        <Image
          src={IcBirdMac.src}
          width={100}
          height={100}
          className="w-[100px] h-[100px] md:w-[120px] md:h-[120px]"
          alt=""
        />
        <div className="text-center text-14-20 md:text-16-24">
          <span className="font-inter-400">
            {t("IDS_SUBMIT_APPROVAL_CANCEL_PREVIOUS")}
          </span>
          <span className="font-inter-500">{`"${titleCourse || ""}"`}</span>
          <span className="font-inter-400">
            {t("IDS_CONFIRM_CHANGE_COURSE_INFO")}
          </span>
        </div>
      </div>
    </DialogCommon>
  );
};
export default ConfirmUpdateCoursePopup;
