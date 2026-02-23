import Eye from "@mfc/assests/icons/Eye.svg";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import ViewEmptyCalendarComponent from "./components/view/ViewEmptyCalendarComponent";
import ViewExperiencedComponent from "./components/view/ViewExperiencedComponent";
import ViewInfoTutorComponent from "./components/view/ViewInfoTutorComponent";
import ViewInfomationComponent from "./components/view/ViewInfomationComponent";
import ViewTeacherComponent from "./components/view/ViewTeacherComponent";
import { Message } from "@mfc/nobi-components/common/Message";
import Image from "next/image";
import Link from "next/link";
import { StatusSubmission } from "../my-courses/components/submissions/StatusSubmission";
import { SUBMISSION_STATUS } from "@mfc/helpers/constants/constants";
import { useRegisterForApproval } from "@mfc/nobi-hooks/teaching-profile/teacher-profile/useRegisterForApproval";
import { useAppDispatch } from "@mfc/redux/hooks";
import { setToast } from "@mfc/redux/slices/common";
import { useTranslations } from "next-intl";
import IcInfo from "@mfc/assests/icons/chat/ic_info.svg";

interface Props {
  setIsEdit: Function;
  listCategories: Array<any>;
  listProvince: Array<any>;
  listLanguage: Array<any>;
  listTimezone: Array<any>;
  detailProfile: any;
  dailyFreeTime: any;
  getDetailTeacherProfileAsync: Function;
  isCreate: boolean;
  listCurrentWorks: Array<any>;
  listTeachingLevels: Array<any>;
}

const ViewTeacherProfile = (props: Props) => {
  const t = useTranslations();
  const {
    setIsEdit,
    detailProfile,
    listCategories,
    listProvince,
    listLanguage,
    listTimezone,
    dailyFreeTime,
    getDetailTeacherProfileAsync,
    isCreate,
    listCurrentWorks,
    listTeachingLevels,
  } = props;
  const [requestRegisterForApproval] = useRegisterForApproval();
  const dispatch = useAppDispatch();

  const requestRegisterForApprovalAsync = async () => {
    await requestRegisterForApproval(
      () => {},
      (res: any) => {
        dispatch(
          setToast({
            message: t("IDS_SUBMIT_APPROVAL_SUCCESS"),
            type: "success",
            show: true,
          })
        );
        setIsEdit(false);
        getDetailTeacherProfileAsync();
      },
      (error: any) => {
        dispatch(
          setToast({
            message: error?.data?.message,
            type: "error",
            show: true,
          })
        );
      }
    ).then((r) => {});
  };

  return (
    <div className="w-full h-full">
      <div className="w-full rounded-lg bg-white flex flex-col p-3 lg:px-6 lg:pt-6 lg:pb-8">
        <div
          className={`flex ${
            detailProfile?.status && "flex-col"
          } gap-3 lg:gap-0 lg:flex-row lg:justify-between items-center border-b border-gray-1D pb-2 lg:pb-4`}
        >
          <div
            className={
              "w-full flex flex-col lg:flex-row gap-2 items-start lg:items-center flex-1 lg:gap-4"
            }
          >
            <div className="w-full flex flex-col gap-2">
              <div className="flex flex-row gap-2 lg:gap-4 items-center">
                <p className="text-16-24 lg:text-24-32 text-primary font-inter-700">
                  {t("IDS_TEACHER_PROFILE")}
                </p>
                <div>
                  {detailProfile?.status && (
                    <StatusSubmission status={detailProfile?.status} />
                    // <Badge type={detailProfile?.status} />
                  )}
                </div>
              </div>
              {!isCreate && (
                <Link
                  href="/account/teaching-profile/teacher-profile/history-approval"
                  className="font-inter-500 text-14-20 text-blueBorder hidden gap-1 cursor-pointer lg:flex w-[172px]"
                >
                  <Image src={Eye.src} alt="" width={16} height={16} />
                  <span>{t("IDS_VIEW_APPROVAL_HISTORY")} </span>
                </Link>
              )}
            </div>
          </div>

          {detailProfile?.status !== SUBMISSION_STATUS.APPROVAL_IN_PROCESS && (
            <div
              className={`${
                detailProfile?.status && "w-full"
              } lg:w-auto flex gap-1 lg:gap-1`}
            >
              <div className="w-[134px] md:w-auto">
                <ButtonCommon
                  title={t("IDS_EDIT_PROFILE")}
                  size={"s"}
                  className="lg:w-auto"
                  disabled={false}
                  bgOnHover={"#059341"}
                  buttonType={"primary"}
                  onClick={() => {
                    setIsEdit(true);
                    // setShowPopUp(true);
                  }}
                />
              </div>
              {detailProfile?.status == SUBMISSION_STATUS.DRAFT && (
                <div className="flex-1">
                  <ButtonCommon
                    title={t("IDS_SUBMIT_FOR_APPROVAL")}
                    size={"s"}
                    className="lg:w-auto"
                    disabled={false}
                    bgOnHover={"#FD7D9E"}
                    buttonType={"secondary"}
                    onClick={() => {
                      requestRegisterForApprovalAsync();
                    }}
                  />
                </div>
              )}
            </div>
          )}
        </div>
        {!isCreate && (
          <Link
            href="/account/teaching-profile/teacher-profile/history-approval"
            className="font-inter-500 text-14-20 text-blueBorder flex gap-1 cursor-pointer lg:hidden mt-5 w-[172px]"
          >
            <Image src={Eye.src} alt="" width={16} height={16} />
            <span>{t("IDS_VIEW_APPROVAL_HISTORY")} </span>
          </Link>
        )}

        {(detailProfile?.status == SUBMISSION_STATUS.REJECTED ||
          detailProfile?.status == SUBMISSION_STATUS.APPROVAL_IN_PROCESS) && (
          <Message
            type={detailProfile?.status}
            text={
              detailProfile?.status == SUBMISSION_STATUS.APPROVAL_IN_PROCESS
                ? t("IDS_CFM_UNDER_APPROVAL_CANT_EDIT")
                : detailProfile?.lastReviewerNote
            }
            padding="mt-5"
          />
        )}
        <div className="rounded-[4px] p-2 flex items-start gap-2 bg-blue-100 my-4 lg:my-5">
          <Image
            src={IcInfo.src}
            alt=""
            width={20}
            height={20}
            className="w-[20px] h-[20px]"
          />
          <div>
            <p className="font-inter-500 text-14-20 text-back">
              {t("IDS_VIEW_PROFILE_INFO_1")}
            </p>
            <p className="font-inter-500 text-14-20 text-back">
              {t("IDS_VIEW_PROFILE_INFO_2")}
            </p>
          </div>
        </div>
        {/* Thông tin chung */}
        <ViewInfomationComponent
          listCurrentWorks={listCurrentWorks}
          listTeachingLevels={listTeachingLevels}
          detailProfile={detailProfile}
        />

        {/* Về giáo viên */}
        <ViewTeacherComponent
          detailProfile={detailProfile}
          listTeachingLevels={listTeachingLevels}
        />
        {/* Thông tin gia sư */}
        <ViewInfoTutorComponent
          detailProfile={detailProfile}
          listProvince={listProvince}
        />

        {/* Lịch trống */}
        <ViewEmptyCalendarComponent
          detailProfile={detailProfile}
          dailyFreeTime={dailyFreeTime}
        />
      </div>
    </div>
  );
};

export default ViewTeacherProfile;
