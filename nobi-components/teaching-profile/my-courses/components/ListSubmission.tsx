import { GetSubmissionsParams } from "@mfc/helpers/interfaces/myTeacherCourses";
import { useEffect, useState } from "react";

import CaretLeft from "@mfc/assests/icons/CaretLeft.svg";
import { isEmpty } from "@mfc/helpers/utils/common";
import { EmptySubmission } from "@mfc/nobi-components/teaching-profile/my-courses/components/submissions/EmptySubmission";
import { SubmissionItem } from "@mfc/nobi-components/teaching-profile/my-courses/components/submissions/SubmissionItem";
import { useGetListingSubmission } from "@mfc/nobi-hooks/teaching-profile/my-courses/useGetListingSubmission";
import Image from "next/image";
import { useRouter } from "next/router";
import { SubmissionDetail } from "./SubmisstionDetail";
import { SUBMISSION_STATUS } from "@mfc/helpers/constants/constants";
import { useTranslations } from "next-intl";

export const ListSubmission = (props: { type?: "COURSE" | "PROFILE" }) => {
  const { type = "COURSE" } = props;
  const [requestListingSubmission] = useGetListingSubmission();
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(true);
  const [listSubmission, setListSubmission] = useState<any>(null);
  const [openItem, setOpenItem] = useState<number>();
  const t = useTranslations();
  const onGetListSubmission = async () => {
    let params: GetSubmissionsParams = {
      page: 0,
      size: 10,
      term: "",
      submissionType: type,
      refIds: router.query.refIds as string,
    };
    await requestListingSubmission(
      params,
      setLoading,
      (res: any) => {
        setListSubmission(res?.items);
      },
      () => {}
    ).then((r) => {});
  };
  useEffect(() => {
    onGetListSubmission().then((r) => {});
  }, []);

  const renderDescriptionReviewAt = (item: any) => {
    if (item.type == "PROFILE") {
      switch (item.submissionStatus) {
        case SUBMISSION_STATUS.PENDING:
          return "";
        case SUBMISSION_STATUS.ACCEPTED:
          return t("IDS_PROFILE_APPROVAL_SUCCESS");
        case SUBMISSION_STATUS.DECLINED:
          return t("IDS_PROFILE_APPROVAL_REJECTED");
        case SUBMISSION_STATUS.CANCELED:
          return t("IDS_PROFILE_APPROVAL_CANCELLED");
      }
      return "";
    }
    if (item.type == "COURSE") {
      switch (item.submissionStatus) {
        case SUBMISSION_STATUS.PENDING:
          return "";
        case SUBMISSION_STATUS.ACCEPTED:
          return t("IDS_COURSE_APPROVAL_SUCCESS");
        case SUBMISSION_STATUS.DECLINED:
          return t("IDS_COURSE_APPROVAL_REJECTED");
        case SUBMISSION_STATUS.CANCELED:
          return t("IDS_COURSE_APPROVAL_CANCELLED");
      }
      return "";
    }
  };

  const renderDescriptionSubmitAt = (item: any) => {
    switch (item.type) {
      case "PROFILE":
        return t("IDS_SUBMIT_TEACHER_PROFILE_APPROVAL");
      case "COURSE":
        return (
          t("IDS_SUBMIT_COURSE_APPROVAL") + `"${item?.extraInfo?.name || ""}"`
        );
      default:
        return "";
    }
  };

  const renderDescriptionUpdateAt = (item: any) => {
    switch (item.type) {
      case "PROFILE":
        return t("IDS_PROFILE_APPROVAL_CANCELLED");
      case "COURSE":
        return t("IDS_COURSE_APPROVAL_CANCELLED");
      default:
        return "";
    }
  };

  return (
    <div className="">
      {!loading && (
        <div className="w-full rounded-lg bg-white flex flex-col p-3 md:p-6 gap-5 md:gap-8">
          <div
            className={
              "flex flex-row justify-between items-center border-b border-gray-1D pb-2 md:pb-4 gap-2"
            }
          >
            <Image
              alt=""
              src={CaretLeft}
              width={24}
              height={24}
              className={"cursor-pointer w-4 h-4 md:w-6 md:h-6"}
              onClick={() => {
                router.back();
              }}
            />
            <div
              className={
                "flex flex-col md:flex-row items-start md:items-center flex-1"
              }
            >
              <p className="text-16-24 lg:text-24-32 text-primary font-inter-700">
                {t("IDS_APPROVAL_HISTORY")}
              </p>
            </div>
          </div>
          {isEmpty(listSubmission) ? (
            <EmptySubmission />
          ) : (
            <div className={"flex flex-col"}>
              {listSubmission.map((item: any, index: number) => {
                return (
                  <div key={index}>
                    <SubmissionItem
                      key={index}
                      index={index}
                      reviewAt={item.reviewAt}
                      submitAt={item.submitAt}
                      status={item.submissionStatus}
                      updatedAt={item.updatedAt}
                      descriptionReviewAt={
                        renderDescriptionReviewAt(item) || ""
                      }
                      descriptionSubmitAt={
                        renderDescriptionSubmitAt(item) || ""
                      }
                      descriptionUpdateAt={
                        renderDescriptionUpdateAt(item) || ""
                      }
                      isOpen={openItem == index}
                      setIsOpen={setOpenItem}
                    >
                      <SubmissionDetail type={type} id={item?.id} />
                    </SubmissionItem>
                    {index < listSubmission.length - 1 ? (
                      <div className="border-[1px] border-[#D1D1D1] border-dashed my-4 md:my-[32px]"></div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
