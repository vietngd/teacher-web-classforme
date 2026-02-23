import { Achievement, MyStudentStat } from "@mfc/helpers/interfaces/statistic";
import starYellow from "@mfc/assests/icons/StarFillYellow.svg";
import ResultStudent from "@mfc/nobi-components/overview/ResultStudent";
import { useTranslations } from "next-intl";
import clsx from "clsx";
import { isEmpty } from "@mfc/helpers/utils/common";

interface ResultProps {
  dataAchievement: any;
  myStudentStat: MyStudentStat;
  isPdf: boolean;
}

const Result = ({ dataAchievement, myStudentStat, isPdf }: ResultProps) => {
  const t = useTranslations();
  const formatnumber = (price: string | number | null | undefined) => {
    const priceStr = isEmpty(price) ? "0" : String(price);
    // Use regular expression to match groups of 3 digits
    const regex = /(\d{1,3})(?=(\d{3})+(?!\d))/g;

    // Replace each group with the group followed by a period
    return priceStr.replace(regex, "$1,");
  };

  return (
    <div className={`flex flex-col gap-2 md:gap-6 ${isPdf && "!gap-6"}`}>
      <div
        className={`grid lg:grid-cols-4 md:gap-x-4 gap-x-2 md:gap-y-6 gap-y-2 grid-cols-2 md:grid-cols-3
                  ${isPdf && "!grid-cols-4 !gap-x-4 !gap-y-6"}
      `}
      >
        <div
          className={`bg-white md:rounded-lg rounded md:p-4 px-2 py-3 flex flex-col gap-1 md:gap-3
        ${isPdf && "!rounded-lg p-4 gap-3"}`}
        >
          <p
            className={`text-12-16 md:text-16-24 md:font-inter-700 font-inter-500
                ${isPdf && "!text-16-24 font-inter-700"}
          `}
          >
            {t("IDS_TOTAL_INCOME")}
          </p>
          <div className="flex flex-row items-end text-[#FF5883] gap-1">
            <p
              className={`md:text-24-32 text-16-24 font-inter-700
              ${isPdf && " !text-24-32"}
            `}
            >
              {formatnumber(dataAchievement?.totalIncome)}
            </p>
            <p
              className={`md:text-16-24 text-12-16 font-inter-500 py-0.5
              ${isPdf && "text-16-24"}
            `}
            >
              VND
            </p>
          </div>
        </div>

        {/*<div className="bg-white md:rounded-lg rounded md:p-4 px-2 py-3 flex flex-col gap-1 md:gap-3">*/}
        {/*  <p className={`text-12-16 md:text-16-24 md:font-inter-700 font-inter-500*/}
        {/*        ${isPdf && "!text-16-24 font-inter-700"}*/}
        {/*  `}>{t('IDS_INCOME')}</p>*/}
        {/*  <div className="flex flex-row items-end gap-1 text-[#0474D3]">*/}
        {/*    <p className={`md:text-24-32 text-16-24 font-inter-700*/}
        {/*      ${isPdf && " !text-24-32"}*/}
        {/*    `}>{formatnumber(dataAchievement?.incomePerHour)}</p>*/}
        {/*    <p className={`md:text-16-24 text-12-16 font-inter-500 py-0.5*/}
        {/*      ${isPdf && "text-16-24"}*/}
        {/*    `}>{t('IDS_VND_HOUR')}</p>*/}
        {/*  </div>*/}
        {/*</div>*/}

        <div className="bg-white md:rounded-lg rounded md:p-4 px-2 py-3 flex flex-col gap-1 md:gap-3">
          <p
            className={`text-12-16 md:text-16-24 md:font-inter-700 font-inter-500
                ${isPdf && "!text-16-24 font-inter-700"}
          `}
          >
            {t("IDS_TOTAL_TEACHING_HOURS")}
          </p>
          <div className="text-[#FD9725] flex flex-row items-end gap-1">
            <p
              className={`md:text-24-32 text-16-24 font-inter-700
              ${isPdf && " !text-24-32"}
            `}
            >
              {dataAchievement?.totalTaughtHours}
            </p>
            <p
              className={`md:text-16-24 text-12-16 font-inter-500 py-0.5
              ${isPdf && "text-16-24"}
            `}
            >
              {t("IDS_HOURS")}
            </p>
          </div>
        </div>

        <div className="bg-white md:rounded-lg rounded md:p-4 px-2 py-3 flex flex-col gap-1 md:gap-3">
          <p
            className={`text-12-16 md:text-16-24 md:font-inter-700 font-inter-500
                ${isPdf && "!text-16-24 font-inter-700"}
          `}
          >
            {t("IDS_TOTAL_STUDENTS")}
          </p>
          <div className="text-[#059341] flex flex-row items-end gap-1">
            <p
              className={`md:text-24-32 text-16-24 font-inter-700
              ${isPdf && " !text-24-32"}
            `}
            >
              {dataAchievement?.totalStudents}
            </p>
            <p
              className={`md:text-16-24 text-12-16 font-inter-500 py-0.5
              ${isPdf && "text-16-24"}
            `}
            >
              {t("IDS_STUDENTS")}
            </p>
          </div>
        </div>

        <div className="bg-white md:rounded-lg rounded md:p-4 px-2 py-3 flex flex-col gap-1 md:gap-3">
          <p
            className={`text-12-16 md:text-16-24 md:font-inter-700 font-inter-500
                ${isPdf && "!text-16-24 font-inter-700"}
          `}
          >
            {t("IDS_TOTAL_REVIEWS")}
          </p>
          <div className="text-[#D14356] flex flex-row items-end gap-1">
            <p
              className={`md:text-24-32 text-16-24 font-inter-700
              ${isPdf && " !text-24-32"}
            `}
            >
              {dataAchievement?.totalReviews}
            </p>
            <p
              className={`md:text-16-24 text-12-16 font-inter-500 py-0.5
              ${isPdf && "text-16-24"}
            `}
            >
              {t("IDS_REVIEW_COUNT")}
            </p>
          </div>
        </div>

        <div className="bg-white md:rounded-lg rounded md:p-4 px-2 py-3 flex flex-col gap-1 md:gap-3">
          <p
            className={`text-12-16 md:text-16-24 md:font-inter-700 font-inter-500
                ${isPdf && "!text-16-24 font-inter-700"}
          `}
          >
            {t("IDS_REVIEW_RATING")}
          </p>
          <div className="flex flex-row gap-1 items-center text-[#39A9FC]">
            <p
              className={`md:text-24-32 text-16-24 font-inter-700
              ${isPdf && " !text-24-32"}
            `}
            >
              {dataAchievement?.averageRating}
            </p>
            <img
              className={`w-[16px] h-[16px] md:w-[24px] md:h-[24px] ${
                isPdf && "!w-[24px] !h-[24px]"
              }`}
              src={starYellow.src}
              alt=""
              width={24}
              height={24}
            />
          </div>
        </div>

        <div className="bg-white md:rounded-lg rounded md:p-4 px-2 py-3 flex flex-col gap-1 md:gap-3">
          <p
            className={`text-12-16 md:text-16-24 md:font-inter-700 font-inter-500
                ${isPdf && "!text-16-24 font-inter-700"}
          `}
          >
            {t("IDS_RESCHEDULE_CANCEL")}
          </p>
          <div className="flex flex-row items-end gap-1 text-[#A95EDB]">
            <p
              className={`md:text-24-32 text-16-24 font-inter-700
              ${isPdf && " !text-24-32"}
            `}
            >
              {dataAchievement?.lessonCancellationNo}{" "}
            </p>
            <p
              className={`md:text-16-24 text-12-16 font-inter-500 py-0.5
              ${isPdf && "text-16-24"}
            `}
            >
              {" "}
              {t("IDS_TIMES")}
            </p>
          </div>
        </div>

        <div className="bg-white md:rounded-lg rounded md:p-4 px-2 py-3 flex flex-col gap-1 md:gap-3">
          <p
            className={`text-12-16 md:text-16-24 md:font-inter-700 font-inter-500
                ${isPdf && "!text-16-24 font-inter-700"}
          `}
          >
            {t("IDS_COMMUNITY_CONTRIBUTION")}
          </p>
          <div className="flex flex-row gap-1 items-end text-[#07BAC6]">
            <p
              className={`md:text-24-32 text-16-24 font-inter-700
              ${isPdf && " !text-24-32"}
            `}
            >
              {dataAchievement?.publicContributedLessonNo}
            </p>
            <p
              className={`md:text-16-24 text-12-16 font-inter-500 py-0.5
              ${isPdf && "text-16-24"}
            `}
            >
              {t("IDS_LESSONS")}
            </p>
          </div>
        </div>
      </div>
      {/*  */}
      <div className={`flex md:flex-row flex-col ${isPdf && "!flex-row"}`}>
        <div
          className={clsx(
            `md:px-4 md:py-4 px-2 py-3 gap-3 bg-white rounded-lg flex flex-col flex-0`,
            isPdf ? "!px-4 !py-4" : ""
          )}
        >
          <p
            className={`text-14-20 md:text-16-24 font-inter-700
            ${isPdf && "!text-16-24"}
          `}
          >
            {t("IDS_STUDENTS_CAP")}
          </p>
          <div className="flex flex-row gap-2">
            <ResultStudent
              title={t("IDS_STUDYING")}
              content={dataAchievement?.activeStudentNo}
              growthRate={dataAchievement?.activeStudentNoGrowthRate}
              order={5}
              isPdf={isPdf}
            />
            <ResultStudent
              title={t("IDS_SCHEDULED")}
              content={dataAchievement?.scheduledStudentNo}
              growthRate={dataAchievement?.scheduledStudentNoGrowthRate}
              order={6}
              isPdf={isPdf}
            />
            <ResultStudent
              title={t("IDS_INACTIVE")}
              content={dataAchievement?.inActiveStudentNo}
              growthRate={dataAchievement?.inactiveStudentNoGrowthRate}
              order={7}
              className={"flex-1"}
              isPdf={isPdf}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Result;
