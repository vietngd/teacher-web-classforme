import { Dialog } from "@mui/material";
import Image from "next/image";
import ic_close from "@mfc/assests/icons/XCircle.svg";
import ic_profile from "@mfc/assests/images/noti-profile.svg";
import ArrowCircleRight from "@mfc/assests/icons/ArrowCircleRight.svg";
import { useRouter } from "next/router";
import { useAppDispatch, useAppSelector } from "@mfc/redux/hooks";
import { useEffect, useState } from "react";
import { checkSubmission } from "@mfc/helpers/api/account";
import { useTranslations } from "next-intl";
import {
  setIsContractRequired,
  setLoadingProfileFirst,
} from "@mfc/redux/slices/common";

const CompleteTeacherProfileModal = () => {
  const dispatch = useAppDispatch();
  const { profile } = useAppSelector((state) => state.common);
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false);
  const router = useRouter();
  const { pathname } = router;
  const t = useTranslations();

  const checkSubmissionProfileTeacher = async () => {
    try {
      const res: any = await checkSubmission();
      dispatch(setIsContractRequired(res?.data?.data?.isContractRequired));
      if (
        !res?.data?.data?.isSubmitted &&
        pathname != "/account/teaching-profile/teacher-profile"
      ) {
        setIsOpenModal(true);
      }
    } catch (error) {
    } finally {
    }
  };
  const handleCloseModal = () => {
    setIsOpenModal(false);
  };

  useEffect(() => {
    if (profile?.id) {
      checkSubmissionProfileTeacher();
    }
  }, [profile?.id]);
  return (
    <Dialog
      sx={{
        zIndex: 50,
        ".MuiPaper-root": {
          borderRadius: "12px",
          "& ::-webkit-scrollbar": {
            // width: "0px",
          },
        },
        ".MuiDialogContent-root": {
          padding: 0,
          display: "flex",
        },
      }}
      fullWidth
      open={isOpenModal}
      maxWidth={"sm"}
      onClose={handleCloseModal}
    >
      <div className="p-5 bg-[#DDE9FF]">
        <div
          className="w-full flex justify-end mb-[6px]  cursor-pointer"
          onClick={handleCloseModal}
        >
          <Image src={ic_close} alt="" width={36} height={36} />
        </div>
        <div className="w-full flex items-center justify-center pt-5">
          <Image src={ic_profile} alt="" width={400} height={188} />
        </div>
      </div>
      <div className="p-6 flex flex-col gap-4">
        <div>
          <div className="text-14-20 sm:text-20-28 text-center font-inter-700 text-[#1A222E]">
            {t("IDS_WELCOME_TO_SITE")}
          </div>
          <div className="text-14-20 sm:text-16-24 text-center font-inter-400 text-[#1A222E]">
            {t("IDS_COMPLELE_TEACHER_PROFILE")}
          </div>
        </div>
        <div className="flex gap-2 flex-col sm:flex-row justify-center items-center">
          <button
            onClick={() => {
              window.open("https://authenticeducationhub.com/", "_blank");
            }}
            className="h-9 bg-[#F1EFEF] rounded-lg py-2 px-3 w-full sm:w-auto"
          >
            {t("IDS_NAVIGATION_AHE_SITE")}
          </button>
          <button
            onClick={() => {
              router.push("/account/teaching-profile/teacher-profile");
              setIsOpenModal(false);
            }}
            className="h-9 flex gap-1 items-center text-white bg-[#4D67FF] rounded-lg py-2 px-3 w-full sm:w-auto"
          >
            {t("IDS_COMPLETE_PROFILE")}
            <Image src={ArrowCircleRight} alt="" width={16} height={16} />
          </button>
        </div>
      </div>
    </Dialog>
  );
};

export default CompleteTeacherProfileModal;
