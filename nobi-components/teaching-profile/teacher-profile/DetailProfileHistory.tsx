import { SUBMISSION_STATUS } from "@mfc/helpers/constants/constants";
import { convertSelectData } from "@mfc/helpers/utils/teachingProfile";
import { Message } from "@mfc/nobi-components/common/Message";
import { useGetGeneralInfo } from "@mfc/nobi-hooks/teaching-profile/teacher-profile/useGetGeneralInfo";
import { useRegisterForApproval } from "@mfc/nobi-hooks/teaching-profile/teacher-profile/useRegisterForApproval";
import { useAppDispatch } from "@mfc/redux/hooks";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { convertDailyFreeTime, convertDetailProfile } from "./TeacherProfile";
import ViewEmptyCalendarComponent from "./components/view/ViewEmptyCalendarComponent";
import ViewExperiencedComponent from "./components/view/ViewExperiencedComponent";
import ViewInfoTutorComponent from "./components/view/ViewInfoTutorComponent";
import ViewInfomationComponent from "./components/view/ViewInfomationComponent";
import ViewTeacherComponent from "./components/view/ViewTeacherComponent";

interface Props {
  detailHistory: any;
}

const DetailProfileHistory = (props: Props) => {
  const { detailHistory } = props;
  const [requestRegisterForApproval] = useRegisterForApproval();
  const dispatch = useAppDispatch();
  const [listCategories, setListCategories] = useState<Array<any>>([]);
  const [listProvince, setListProvince] = useState<Array<any>>([]);
  const [listLanguage, setListLanguage] = useState<Array<any>>([]);
  const [listTimezone, setListTimezone] = useState<Array<any>>([]);
  const [dailyFreeTime, setDailyFreeTime] = useState<any>({});
  const [detailProfile, setDetailProfile] = useState<any>({});
  const t = useTranslations();
  const [requestGetGeneralInfo] = useGetGeneralInfo();
  useEffect(() => {
    requestGetGeneralInfo(
      () => { },
      (data: any) => {
        setListCategories(
          convertSelectData(data.categories || [], "id", "name")
        );
        setListProvince(convertSelectData(data.provinces || [], "id", "name"));
        setListLanguage(
          convertSelectData(data.languages || [], "code", "name")
        );
        setListTimezone(
          convertSelectData(data.timezones || [], "timezone", "timezone")
        );
      },
      () => { }
    );
  }, []);

  useEffect(() => {
    if (detailHistory.freeSchedule) {
      setDailyFreeTime({
        ...convertDailyFreeTime(detailHistory, t),
      });
    }
    setDetailProfile({
      ...convertDetailProfile(detailHistory),
    });
  }, [detailHistory]);

  return (
    <div className="w-full h-full pt-4 lg:pt-8">
      <div className="w-full rounded-lg bg-white flex flex-col p-3 lg:p-6 border border-blue-200">
        {(detailProfile?.status == SUBMISSION_STATUS.REJECTED ||
          detailProfile?.status == SUBMISSION_STATUS.APPROVAL_IN_PROCESS) && (
            <Message
              type={detailProfile?.status}
              text={
                detailProfile?.status == SUBMISSION_STATUS.APPROVAL_IN_PROCESS
                  ? t("IDS_CFM_UNDER_APPROVAL_CANT_EDIT")
                  : detailProfile?.lastReviewerNote
              }
              padding="mb-5 lg:mb-6"
            />
          )}

        {/* Thông tin chung */}
        <ViewInfomationComponent detailProfile={detailProfile} noPaddingTop />

        {/* Về giáo viên */}
        <ViewTeacherComponent detailProfile={detailProfile} />

        {/* Kinh nghiệm */}
        <ViewExperiencedComponent detailProfile={detailProfile} />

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

export default DetailProfileHistory;
