import { DataOverView } from "@mfc/helpers/interfaces/overview";
import { useAppSelector } from "@mfc/redux/hooks";
import ResultChild from "./ResultChild";
import ResultStudent from "./ResultStudent";
import { useTranslations } from "next-intl";

interface ResultProps {
  dataOverview: DataOverView
}

const Result = ({ dataOverview }: ResultProps) => {
  const t = useTranslations();
  const { profile } = useAppSelector((state) => state.common);

  const formatnumber = (price: string | number) => {
    const priceStr = String(price);
    // Use regular expression to match groups of 3 digits
    const regex = /(\d{1,3})(?=(\d{3})+(?!\d))/g;

    // Replace each group with the group followed by a period
    return priceStr.replace(regex, "$1,");
  };
  return <div className="flex flex-col md:gap-6 gap-4 flex-wrap">
    <p className="font-inter-700 text-[#252EAE] md:text-20-28 text-16-24">
      {t('IDS_MONTHLY_STATISTICS')}, <span>{profile?.name}</span> {t('IDS_COMPLETED')?.toLowerCase()}
    </p>
    <div className="flex flex-col gap-2 md:gap-6">
      <div className="grid xl:grid-cols-5 grid-cols-2 lg:grid-cols-3 md:gap-y-6 md:gap-x-4 gap-2">
        <ResultChild
          title={t('IDS_TOTAL_TEACHING_HOURS')}
          content={`${dataOverview?.recentMonthStat?.totalTaughtHours || 0}` || ""}
          subcontent={t('IDS_HOURS')}
          growthRate={Number(((dataOverview?.recentMonthStat?.taughtHoursGrowthRate) * 100).toFixed(2))}
          order={0}
        />
        <ResultChild
          title={t('IDS_TOTAL_STUDENTS')}
          content={`${dataOverview?.recentMonthStat?.totalStudents || 0}` || ""}
          subcontent={t('IDS_STUDENTS')}
          growthRate={Number(((dataOverview?.recentMonthStat?.totalStudentsGrowthRate) * 100).toFixed(2))}
          order={1}
        />
        <ResultChild
          title={t('IDS_REVIEW_RATING')}
          content={`${dataOverview?.recentMonthStat?.averageRating || 0}` || ""}
          subcontent={t('IDS_STAR')}
          review={dataOverview?.recentMonthStat?.totalReviews}
          order={2}
        />
        <ResultChild
          title={t('IDS_INCOME')}
          content={`${formatnumber(dataOverview?.recentMonthStat?.totalIncome || 0)}`}
          subcontent={"đ"}
          growthRate={Number(((dataOverview?.recentMonthStat?.incomeGrowthRate) * 100).toFixed(2))}
          order={3}
        />
        <ResultChild
          title={t('IDS_COMMUNITY_CONTRIBUTION')}
          content={`${dataOverview?.recentMonthStat?.publicContributedLessonNo || 0}`}
          subcontent={t('IDS_LESSONS')}
          growthRate={Number(((dataOverview?.recentMonthStat?.publicContributedLessonNoGrowthRate) * 100).toFixed(2))}
          order={4}
        />

      </div>
      {/*  */}
      <div className="flex md:flex-row flex-col">
        <div className="md:px-4 md:py-4 px-2 py-3 gap-3 bg-white rounded-lg flex flex-col flex-0 ">
          <p className="text-14-20 md:text-16-24 font-inter-700">{t('IDS_STUDENTS_CAP')}</p>
          <div className="flex flex-row gap-2">
            <ResultStudent title={t('IDS_STUDYING')} content={dataOverview?.recentMonthStat?.activeStudentNo} growthRate={dataOverview?.recentMonthStat?.activeStudentNoGrowthRate} order={5} isPdf={false} />
            <ResultStudent title={t('IDS_SCHEDULED')} content={dataOverview?.recentMonthStat?.scheduledStudentNo} growthRate={dataOverview?.recentMonthStat?.scheduledStudentNoGrowthRate} order={6} isPdf={false} />
            <ResultStudent title={t('IDS_INACTIVE')} content={dataOverview?.recentMonthStat?.inactiveStudentNo} growthRate={dataOverview?.recentMonthStat?.inactiveStudentNoGrowthRate} order={7} isPdf={false} />
          </div>
        </div>
      </div>
    </div>
  </div>
}
export default Result;