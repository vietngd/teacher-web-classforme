import { convertSelectData } from "@mfc/helpers/utils/teachingProfile";
import { useGetSubmissionDetail } from "@mfc/nobi-hooks/teaching-profile/my-courses/useGetSubmissionDetail";
import { useGetGeneralInfo } from "@mfc/nobi-hooks/teaching-profile/teacher-profile/useGetGeneralInfo";
import * as React from "react";
import { DescriptionComponent } from "./view-detail/Description";
import { StudyProgramComponent } from "./view-detail/StudyProgram";
import { ViewInformation } from "./view-detail/ViewInfomation";
import { FeedBack } from "./view-detail/feedBack";

import DetailProfileHistory from "../../teacher-profile/DetailProfileHistory";
import { ScheduleComponent } from "@mfc/nobi-components/teaching-profile/my-courses/components/view-detail/Schedule";
import { PricingsComponent } from "@mfc/nobi-components/teaching-profile/my-courses/components/view-detail/Pricings";
import { useState } from "react";
import { useTranslations } from "next-intl";

export interface ISubmissionDetailProps {
  id: any;
  type?: "COURSE" | "PROFILE";
}

export function SubmissionDetail(
  {
    id,
    type = "COURSE",
  }: ISubmissionDetailProps) {
  const t = useTranslations()
  const [requestSubmissionDetail] = useGetSubmissionDetail();
  const [detailCourse, setDetailCourse] = React.useState<any>({});
  const [reviewerNote, setReviewerNote] = useState<string>("");
  const [loading, setLoading] = React.useState<boolean>(true);

  React.useEffect(() => {
    if (id != null) {
      requestSubmissionDetail(
        Number(id),
        setLoading,
        (data: any) => {
          setReviewerNote(data?.reviewerNote);
          setDetailCourse({ ...data?.refData });
        },
        () => {
        }
      );
    }
  }, [id]);

  const getComponent = () => {
    return (
      <div className="w-full h-full">
        {!loading ? (
          <div className="w-full rounded-lg bg-white flex flex-col p-3 lg:p-6 border border-blue-200 mt-4 lg:mt-8">
            {/*Phản hồi từ Class for me*/}
            {
              reviewerNote ?
                <div className={"p-4 border border-[#F43434] rounded-lg mb-5 lg:mb-6"}>
                  <FeedBack title={t('IDS_FEEDBACK_FROM_CLASS_FOR_ME')}>
                    <span className={"text-14-20 font-inter-400"}>{reviewerNote}</span>
                  </FeedBack>
                </div>
                : null
            }

            {/* Thông tin chung */}
            <ViewInformation isCollapse={false} detailCourse={detailCourse} noPaddingTop />

            {/*Mô tả*/}
            <DescriptionComponent isCollapse={false} detailCourse={detailCourse} />

            {/*Chương trình học*/}
            <StudyProgramComponent isCollapse={false} detailCourse={detailCourse} />

            {/*Lịch học dự kiến*/}
            <ScheduleComponent detailCourse={detailCourse} />

            {/*Học phí*/}
            <PricingsComponent detailCourse={detailCourse} noPaddingBottom />
          </div>
        ) : null}
      </div>
    );
  };
  if (type === "PROFILE") {
    return (
      <div className="">
        <DetailProfileHistory detailHistory={detailCourse} />
      </div>
    );
  }

  return <div>{getComponent()}</div>;
}
