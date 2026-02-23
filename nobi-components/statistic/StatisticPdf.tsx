import { COLORS } from "@mfc/helpers/constants/constants";
import CircularProgressChart from "../overview/CircularProgressChart";
import Result from "./Result";
// import OpenClassStat from "./OpenClassStat";
// import LineChartOverview from "../overview/chart/LineChartOverview";
import ComposedChartOverview from "../overview/chart/ComposedChartOverview";
// import SimpleBarChartOverview from "../overview/chart/SimpleBarChartOverview";
import { useAppSelector } from "@mfc/redux/hooks";
import { Dayjs } from "dayjs";
import { useTranslations } from "next-intl";
import { isEmpty } from "@firebase/util";

interface Props {
  fromMonthYear: any,
  toMonthYear: any,
  pagePdfRef: any,
  data: any,
  dataChart: any,
  // time: any,
  yearStatistic: number
  date: Dayjs
}
const StatisticPdf = ({ fromMonthYear, toMonthYear, pagePdfRef, data, dataChart, date, yearStatistic }: Props) => {
  const t = useTranslations()
  const { profile } = useAppSelector((state) => state.common);

  const renderComposedChartContent = () => {
    return (
      <>
        <div className="border-[1px] border-[#9CBAFF] border-dashed my-10">
          {/* Chart */}
        </div>
        <div className="flex flex-row justify-between items-center">
          <p className="text-20-28 font-inter-700 text-[#252EAE]">
            {t('IDS_STATISTICS_CHART')}
          </p>
          <p className="font-inter-700 text-20-28 text-[#252EAE]">
            {t('IDS_YEAR')} {yearStatistic}
          </p>
        </div>

        <div
          className="flex pt-6 pb-[80px] justify-center pdf-line-chart-outside"
          style={{ breakAfter: "page" }}
        >
          <ComposedChartOverview
            dataChart={dataChart}
            fromMonthYear={fromMonthYear}
            toMonthYear={toMonthYear}
            isPdf={true}
          />
        </div>
        {/* <div className="grid grid-cols-2 justify-end items-end gap-10 pdf-chart">
        <ComposedChartOverview
          dataChart={dataChart}
          fromMonthYear={fromMonthYear}
          toMonthYear={toMonthYear}
          isPdf={true}

        />
        <SimpleBarChartOverview
          dataChart={dataChart}
          fromMonthYear={fromMonthYear}
          toMonthYear={toMonthYear}
          isPdf={true}
        />
      </div> */}
      </>
    )
  }

  const calculatePageContent = () => {
    const arr = data?.classes || []
    console.log('arr', arr)
    let result: Array<any[]> = [];
    let subArr: any[] = [];
    let sizeSubArr: number = 20;
    const totalData = (data?.classes || []).length;
    (data?.classes || []).forEach((item: any, idx: number) => {
      subArr.push(item)
      if (subArr.length === sizeSubArr || idx === totalData - 1) {
        result.push(subArr)
        subArr = []
        sizeSubArr = 32
      }
    });
    return result
  }
  const dataPage = calculatePageContent()
  const lastItemDataPage = dataPage?.[dataPage.length - 1] || []
  return (
    <>
      <div id="idPdf" ref={pagePdfRef} className="statistic-print-none w-[1400px]">
        <div className="p-10 bg-[#EDEEF0] h-[auto] flex flex-col">
          {/* page1 */}
          <div className="!h-[1952px]">
            <div className="flex flex-col gap-1">
              <p className="text-20-28 font-inter-700 text-primary">{profile?.name}</p>
              <p className="text-16-24 font-inter-400 ">
                {`${t('IDS_TIME')}: ${date.format('MM-YYYY')}`}
              </p>
            </div>
            {/* Thành tích */}
            <div className="gap-6 flex flex-col pt-6">
              <p className="text-20-28 font-inter-700 text-[#252EAE]">
                {t('IDS_ACHIEVEMENT')}
              </p>
              <Result
                dataAchievement={data?.achievement}
                myStudentStat={data?.myStudentStat}
                isPdf={true}
              />
            </div>
            {/* Lớp học theo khóa  */}
            <div className="flex flex-col gap-6 py-10">
              <p className="font-inter-700 text-20-28 text-[#252EAE]">
                {t('IDS_COURSE_CLASSES')}
              </p>
              <div
                className={`grid grid-cols-4 gap-6`}
                style={{ breakAfter: "page" }}
              >
                {(dataPage[0] ?? []).map((item: any, idx: number) => {
                  return (
                    <CircularProgressChart
                      title={item?.name}
                      progress={item.progress.percent}
                      colorTitle={COLORS[idx % COLORS.length]}
                      key={idx}
                      colorProgress={COLORS[idx % COLORS.length]}
                      isPdf={true}
                    />
                  );
                })}
              </div>
            </div>
            {/* Lớp học */}
            {/* <div className="flex flex-col gap-6 ">
              <p className="text-20-28 font-inter-700 text-[#252EAE]">
                Sự kiện
              </p>
              <OpenClassStat dataOpenClass={data?.openClassStat} isPdf={true} />
            </div> */}
          </div>
          {/* next page */}
          {!isEmpty(dataPage[1]) &&
            <>
              {dataPage.map((subArr: any[], idx: number) => {
                if (idx === 0) return null
                return (
                  <div className="!h-[1952px] my-10" key={idx}>
                    <div
                      className={`grid grid-cols-4 gap-6`}
                      style={{ breakAfter: "page" }}
                    >
                      {subArr.map((item: any, idx: number) => {
                        return (
                          <CircularProgressChart
                            title={item?.name}
                            progress={item.progress.percent}
                            colorTitle={COLORS[idx % COLORS.length]}
                            key={idx}
                            colorProgress={COLORS[idx % COLORS.length]}
                            isPdf={true}
                          />
                        );
                      })}
                    </div>
                    {subArr.length <= 16 && renderComposedChartContent()}
                  </div>
                )
              })}
            </>
          }
          {/* page2 */}
          {lastItemDataPage.length > 16 &&
            <div className="">
              {renderComposedChartContent()}
            </div>
          }
        </div>
        {/* Border */}
      </div>
    </>
  )
}
export default StatisticPdf;