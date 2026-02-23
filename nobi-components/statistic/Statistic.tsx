import React, { useEffect, useRef, useState } from "react";
import Result from "./Result";
import { useGetStatistic } from "@mfc/nobi-hooks/statistic/useGetStatistic";
import CircularProgressChart from "../overview/CircularProgressChart";
// import OpenClassStat from "./OpenClassStat";
// import LineChartOverview from "../overview/chart/LineChartOverview";
import ComposedChartOverview from "../overview/chart/ComposedChartOverview";
// import SimpleBarChartOverview from "../overview/chart/SimpleBarChartOverview";
import { COLORS } from "@mfc/helpers/constants/constants";
import { SelectTimeCommon } from "../common/select/SelectTimeCommon";
import Popover from "@mui/material/Popover";
import CaretDownPrimary from "@mfc/assests/icons/CaretDownPrimary.svg";
import Image from "next/image";
import useWindowDimensions from "@mfc/helpers/hooks/useWindowDimensions";
// import { addDays, format, startOfMonth, startOfWeek, subDays } from "date-fns";
import { isEmpty } from "@mfc/helpers/utils/common";
// import PopupYear from "./MyYearPicker";
import SelectYearCommon from "./SelectYearCommon";
import EmptyOverview from "../overview/EmptyOverview";
import generatePDF, { Resolution, Margin } from "react-to-pdf";
import { useReactToPrint } from "react-to-print";
import StatisticPdf from "./StatisticPdf";
import { useAppSelector } from "@mfc/redux/hooks";
import CircularProgress from "@mui/material/CircularProgress";
import dayjs, { Dayjs } from "dayjs";
import { useTranslations } from "next-intl";
import TableIncom from "@mfc/nobi-components/statistic/TableIncom";

let thisYear = new Date().getFullYear();

const Statistic = () => {
  const t = useTranslations();
  const pagePdfRef = useRef<any>();
  const windowDimensions = useWindowDimensions();
  const isMobile = windowDimensions.width < 768;
  const { profile } = useAppSelector((state) => state.common);

  const [data, setData] = useState<any>({});
  const [dataMonthly, setDataMonthly] = useState<any>({});
  const [getStatistic] = useGetStatistic();
  const [dataChart, setDataChart] = useState<any>({});
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [isLoadingPdf, setIsLoadingPdf] = useState<boolean>(false);
  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;
  // const [value, setValue] = useState("Tất cả");
  // const [hideValue, setHideValue] = useState(true);
  // const [time, setTime] = useState<any>(null);
  // const [pickTime, setPickTime] = useState<any>(null);
  const [date, setDate] = useState<Dayjs>(dayjs(new Date()));
  const [fromMonthYear, setFromMonthYear] = useState<any>(null);
  const [toMonthYear, setToMonthYear] = useState<any>(null);
  const [yearStatistic, setYearStatistic] = useState<any>(thisYear);

  const [anchorElChart, setAnchorElChart] = useState<HTMLButtonElement | null>(
    null
  );

  const openChart = Boolean(anchorElChart);
  const idChart = openChart ? "simple-popover" : undefined;
  const [valueChart, setValueChart] = useState("Mặc định");
  const options: any = {
    // default is `save`
    method: "save",
    // default is Resolution.MEDIUM = 3, which should be enough, higher values
    // increases the image quality but also the size of the PDF, so be careful
    // using values higher than 10 when having multiple pages generated, it
    // might cause the page to crash or hang.
    resolution: Resolution.LOW,
    page: {
      // margin is in MM, default is Margin.NONE = 0
      margin: Margin.NONE,
      // default is 'A4'
      format: "A4",
      // default is 'portrait'
      orientation: "p",
    },
    canvas: {
      // default is 'image/jpeg' for better size performance
      mimeType: "image/jpeg",
      qualityRatio: 1,
    },
    // Customize any value passed to the jsPDF instance and html2canvas
    // function. You probably will not need this and things can break,
    // so use with caution.
    overrides: {
      // see https://artskydj.github.io/jsPDF/docs/jsPDF.html for more options
      pdf: {
        compress: true,
      },
      // see https://html2canvas.hertzen.com/configuration for more options
      canvas: {
        useCORS: true,
      },
    },
    filename: `Class for me _ Báo cáo thành tích ${profile?.name}`,
  };
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleClickChart = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorElChart(event.currentTarget);
  };
  const handleCloseChart = () => {
    setAnchorElChart(null);
  };
  // useEffect(() => {
  //   let params: any = { "fromDate": "2023-12-02", "toDate": "2024-12-31","year":"2021" }
  //   getStatistic(params, setData, () => { })
  // }, [])
  useEffect(() => {
    if (date) {
      getStatistic(
        { month: dayjs(date).format("YYYY-MM") },
        setDataMonthly,
        () => {}
      );
    }
  }, [date]);

  useEffect(() => {
    getStatistic({ year: yearStatistic }, setData, () => {});
  }, [yearStatistic]);
  // useEffect(() => {
  //   if (time) {
  //     getStatistic(
  //       {
  //         fromDate: time.fromDate ? format(time.fromDate, "yyyy-MM-dd") : "",
  //         toDate: time.toDate ? format(time.toDate, "yyyy-MM-dd") : "",
  //         year: yearStatistic,
  //         timeRange: time.timeRange,
  //         month: time.fromDate ? format(time.fromDate, "yyyy-MM") : ""
  //       },
  //       setData,
  //       () => { }
  //     );
  //   }
  // }, [time, yearStatistic]);
  // useEffect(() => {
  //   if (pickTime) {
  //     getStatistic(
  //       {
  //         fromDate: pickTime.fromDate
  //           ? format(pickTime.fromDate, "yyyy-MM-dd")
  //           : "",
  //         toDate: pickTime.toDate ? format(pickTime.toDate, "yyyy-MM-dd") : "",
  //         year: yearStatistic,
  //         month: pickTime.fromDate ? format(pickTime.fromDate, "yyyy-MM") : ""
  //       },
  //       setData,
  //       () => { }
  //     );
  //   }
  // }, [pickTime, yearStatistic]);
  useEffect(() => {
    const currentDate = new Date();
    if (valueChart === "Mặc định") {
      setYearStatistic(currentDate.getFullYear());
    }
  }, [valueChart]);
  // useEffect(() => {
  //   const currentDate = new Date();

  //   if (value === "Tuần này" || value === "Chọn báo cáo theo thời gian") {
  //     const startOfCurrentWeek = startOfWeek(currentDate);
  //     const mondayOfWeek = addDays(startOfCurrentWeek, 1);
  //     setTime({
  //       fromDate: mondayOfWeek,
  //       toDate: new Date(),
  //     });
  //     setHideValue(true);
  //     setPickTime(null);
  //   }
  //   if (value === "7 ngày trước") {
  //     const sevenDaysAgo = subDays(currentDate, 6);
  //     setTime({
  //       fromDate: sevenDaysAgo,
  //       toDate: new Date(),
  //     });
  //     setHideValue(true);
  //     setPickTime(null);
  //   }
  //   if (value === "Tháng này") {
  //     const firstDayOfMonth = startOfMonth(currentDate);
  //     setTime({
  //       fromDate: firstDayOfMonth,
  //       toDate: new Date(),
  //     });
  //     setHideValue(true);
  //     setPickTime(null);
  //   }
  //   if (value === "30 ngày trước") {
  //     const thirtyDayAgo = subDays(currentDate, 29);
  //     setTime({
  //       fromDate: thirtyDayAgo,
  //       toDate: new Date(),
  //     });
  //     setHideValue(true);
  //     setPickTime(null);
  //   }
  //   if (value === "Tất cả") {
  //     setTime({
  //       fromDate: new Date(),
  //       toDate: new Date(),
  //       timeRange: "ALL",
  //     });
  //     setHideValue(true);
  //     setPickTime(null);
  //   }
  // }, [value]);
  useEffect(() => {
    let dataReceiveHandle: Array<any> = [];
    (data?.monthlyReports ?? []).map((item: any, idx: number) => {
      dataReceiveHandle.push({ ...item, month: `${item?.month}` });
    });
    if (!isEmpty(data?.monthlyReports)) {
      setFromMonthYear(
        `T${data?.monthlyReports[0]?.month}/${data?.monthlyReports[0]?.year}`
      );
      setToMonthYear(
        `T${data?.monthlyReports[data?.monthlyReports?.length - 1]?.month}/${
          data?.monthlyReports[data?.monthlyReports?.length - 1]?.year
        }`
      );
    }
    setDataChart(dataReceiveHandle);
  }, [data]);

  const handlePrint = useReactToPrint({
    content: () => pagePdfRef.current,
    print: async (printIframe: any) => {
      const document = printIframe.contentDocument;
      if (document) {
        let html = document.getElementsByTagName("html")[0];
        let element = html.getElementsByClassName("statistic-print-none");
        for (let i = 0; i < element.length; i++) {
          element[i].classList.remove("statistic-print-none");
        }
        const getTargetElement = () => document.getElementById("idPdf");
        setIsLoadingPdf(true);
        await generatePDF(getTargetElement, options);
        setIsLoadingPdf(false);
        // await get_PDF_in_base64(html)
      }
      // Do whatever you want here, including asynchronous work
    },
  });
  const onChange = (newValue: Dayjs) => {
    setDate(newValue);
  };
  if (isEmpty(data) && isEmpty(dataMonthly)) {
    return <EmptyOverview />;
  }
  return (
    <div className="flex flex-col">
      {/*<div ref={pagePdfRef} className="abc"> bac</div>*/}
      <StatisticPdf
        fromMonthYear={fromMonthYear}
        toMonthYear={toMonthYear}
        pagePdfRef={pagePdfRef}
        data={dataMonthly}
        dataChart={dataChart}
        // time={time}
        yearStatistic={yearStatistic}
        date={date}
      />
      <div className="flex-row justify-end hidden md:flex pb-6">
        <button
          onClick={() => {
            handlePrint();
          }}
          className="bg-sec-3 text-16-24 font-inter-500 text-white py-2 px-4 rounded hidden md:flex items-center justify-center"
        >
          {t("IDS_DOWNLOAD_ACHIEVEMENT_REPORT")}
          {isLoadingPdf && (
            <>
              &nbsp;&nbsp;&nbsp;
              <CircularProgress
                size={16}
                style={{ color: "white" }}
                thickness={8}
              />
            </>
          )}
        </button>
      </div>
      <div className="flex flex-col items-start md:flex-row md:justify-between md:items-center gap-4">
        <p className="font-inter-700 md:text-24-32 text-20-28 text-[#252EAE]">
          {t("IDS_SUMMARY_STATISTICS")}
        </p>
        <>
          <button onClick={handleClick} className="w-full md:w-[324px]">
            <div className="text-primary font-inter-500 px-4 py-2 rounded border border-blue-300 bg-blue-100 flex justify-between">
              <p className="text-14-20 md:text-16-24 font-inter-500 text-[#252EAE]">
                {date.format("MM-YYYYY")?.split("+")?.[0]}
              </p>
              <Image alt="" src={CaretDownPrimary.src} width={16} height={16} />
            </div>
          </button>
          <Popover
            id={id}
            open={open}
            anchorEl={anchorEl}
            onClose={handleClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
            sx={{
              "& .MuiPaper-root": { width: isMobile ? "100%" : "auto" },
            }}
          >
            <SelectTimeCommon
              date={date}
              onChange={onChange}
              // setAnchorEl={setAnchorEl}
              // setTime={setTime}
              // setValue={setValue}
              // time={time}
              // value={value}
              // hideValue={hideValue}
              // setHideValue={setHideValue}
              // pickTime={pickTime}
              // setPickTime={setPickTime}
            />
          </Popover>
        </>
      </div>
      <div>
        {/* Thành tích */}
        <div className="md:gap-6 gap-4 flex flex-col pt-4 md:pt-6">
          <p className="text-16-24 md:text-20-28 font-inter-700 text-[#252EAE]">
            {t("IDS_ACHIEVEMENT")}
          </p>
          <Result
            dataAchievement={dataMonthly?.achievement}
            myStudentStat={dataMonthly?.myStudentStat}
            isPdf={false}
          />
        </div>
        {/* Lớp học theo khóa  */}
        <div className="flex flex-col md:gap-6 gap-4 py-4 md:py-10">
          <p className="text-16-24 font-inter-700 md:text-20-28 text-[#252EAE]">
            {t("IDS_COURSE_CLASSES")}
          </p>
          <div
            className={`grid grid-cols-2 lg:grid-cols-4 md:grid-cols-3 lg:gap-6`}
          >
            {(dataMonthly?.classes ?? []).map((item: any, idx: number) => {
              return (
                <CircularProgressChart
                  title={item?.name}
                  progress={item.progress.percent}
                  colorTitle={COLORS[idx % COLORS.length]}
                  key={idx}
                  colorProgress={COLORS[idx % COLORS.length]}
                  isPdf={false}
                />
              );
            })}
          </div>
        </div>

        {/* Lớp học */}
        {/* <div className="flex flex-col md:gap-6 gap-4">
          <p className="text-16-24 md:text-20-28 font-inter-700 text-[#252EAE]">
            Sự kiện
          </p>
          <OpenClassStat dataOpenClass={data?.openClassStat} isPdf={false} />
        </div> */}
        {/* Border */}
        <div className="border-[1px] border-[#9CBAFF] border-dashed my-6 md:my-10">
          {/* Chart */}
        </div>

        {/* Chi tiết thu nhập  */}
        <div className="flex flex-col md:gap-6 gap-4 py-4 md:py-10">
          <p className="text-20-28 font-inter-700 md:text-24-32 text-[#252EAE]">
            {t("IDS_INCOME_DETAILS")}
          </p>
          <TableIncom date={date} />
        </div>

        <div className="flex md:flex-row flex-col md:justify-between gap-4 md:items-center">
          <p className="text-20-28 font-inter-700 md:text-24-32 text-[#252EAE]">
            {t("IDS_STATISTICS_CHART")}
          </p>
          <button onClick={handleClickChart} className="w-full md:w-[324px]">
            <div className="text-primary font-inter-500 px-4 py-2 rounded border border-blue-300 bg-blue-100 flex justify-between">
              <p className="md:text-16-24 text-14-20">{valueChart}</p>
              <Image alt="" src={CaretDownPrimary.src} width={16} height={16} />
            </div>
          </button>
          <Popover
            id={idChart}
            open={openChart}
            anchorEl={anchorElChart}
            onClose={handleCloseChart}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
            sx={{
              "& .MuiPaper-root": { width: isMobile ? "100%" : "auto" },
            }}
          >
            <SelectYearCommon
              valueChart={valueChart}
              setValueChart={setValueChart}
              setAnchorElChart={setAnchorElChart}
              yearStatistic={yearStatistic}
              setYearStatistic={setYearStatistic}
            />
          </Popover>
        </div>

        <div className="flex pt-6 md:pb-[80px] pb-6 justify-center">
          <ComposedChartOverview
            dataChart={dataChart}
            fromMonthYear={fromMonthYear}
            toMonthYear={toMonthYear}
            isPdf={false}
          />
          {/* <LineChartOverview
            dataChart={dataChart}
            fromMonthYear={fromMonthYear}
            toMonthYear={toMonthYear}
            isPdf={false}
          /> */}
        </div>
        {/* <div className="grid md:grid-cols-2 grid-cols-1 justify-center items-center md:gap-10">
          <ComposedChartOverview
            dataChart={dataChart}
            fromMonthYear={fromMonthYear}
            toMonthYear={toMonthYear}
            isPdf={false}
          />
          <SimpleBarChartOverview
            dataChart={dataChart}
            fromMonthYear={fromMonthYear}
            toMonthYear={toMonthYear}
            isPdf={false}
          />
        </div> */}
      </div>
      <button
        onClick={() => {
          handlePrint();
        }}
        className="bg-sec-3 text-16-24 font-inter-500 text-white py-2 px-4 rounded m-auto md:hidden flex items-center justify-center"
      >
        {t("IDS_DOWNLOAD_ACHIEVEMENT_REPORT")}
        {isLoadingPdf && (
          <>
            &nbsp;&nbsp;&nbsp;
            <CircularProgress
              size={14}
              style={{ color: "white" }}
              thickness={8}
            />
          </>
        )}
      </button>
    </div>
  );
};
export default Statistic;
