import { useEffect, useState } from "react";
import CircularProgressChart from "./CircularProgressChart";
import { useGetOverview } from "@mfc/nobi-hooks/overview/useGetOverview";
import Result from "./Result";
// import LineChartOverview from "./chart/LineChartOverview";
import ComposedChartOverview from "./chart/ComposedChartOverview";
// import SimpleBarChartOverview from "./chart/SimpleBarChartOverview";
import { isEmpty } from "@mfc/helpers/utils/common";
import EmptyOverview from "@mfc/nobi-components/overview/EmptyOverview";
import { COLORS } from "@mfc/helpers/constants/constants";
import { checkToday, checkTomorow } from "@mfc/helpers/utils/calendar";
import { UpcomingLessons } from "@mfc/helpers/interfaces/overview";
import { LessonReminderV2 } from "./LessonReminderV2";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { getBanner } from "@mfc/helpers/api/overview";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
const Overview = () => {
	const t = useTranslations();
	const [requestGetOverview] = useGetOverview();
	const [dataOverview, setDataOverview] = useState<any>({});
	const [dataChart, setDataChart] = useState<Array<any>>([]);
	const [fromMonthYear, setFromMonthYear] = useState<any>(null);
	const [toMonthYear, setToMonthYear] = useState<any>(null);
	const [loading, setLoading] = useState<boolean>(false);
	const [data, setData] = useState<any>({});

	const settings = {
		dots: true,
		fade: true,
		infinite: true,
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1,
		waitForAnimate: false,
		autoplay: true,
		autoplaySpeed: 5000,
		arrows: false,
		appendDots: (dots: any) => (
			<div
				style={{
					borderRadius: "10px",
					padding: "10px",
					position: "absolute",
					bottom: "0",
					left: "0",
					right: "0",
				}}>
				<ul style={{ margin: "0px" }}> {dots} </ul>
			</div>
		),
	};
	useEffect(() => {
		requestGetOverview(setDataOverview, () => {});
	}, []);
	const fetchDataBanner = async () => {
		let params = {
			service: "TEACHER_OVERVIEW",
		};
		try {
			setLoading(true);
			const res = await getBanner(params);
			if (res.data.data) {
				setData({ ...res.data.data });
			}
		} catch (error: any) {
			console.error(error?.data?.message);
		} finally {
			setLoading(false);
		}
	};
	useEffect(() => {
		let dataReceiveHandle: Array<any> = [];
		(dataOverview?.monthlyReports ?? []).map((item: any, idx: number) => {
			dataReceiveHandle.push({ ...item, month: `${item?.month}` });
		});
		if (!isEmpty(dataOverview?.monthlyReports)) {
			setFromMonthYear(
				`T${dataOverview?.monthlyReports[0]?.month}/${dataOverview?.monthlyReports[0]?.year}`
			);
			setToMonthYear(
				`T${dataOverview?.monthlyReports[dataOverview?.monthlyReports?.length - 1]?.month}/${
					dataOverview?.monthlyReports[dataOverview?.monthlyReports?.length - 1]?.year
				}`
			);
		}
		setDataChart(dataReceiveHandle);
		fetchDataBanner();
	}, [dataOverview]);

	if (isEmpty(dataOverview?.classes)) {
		return <EmptyOverview />;
	}
	const bannersTeacher = data?.items?.map((el: any) => el?.displayOrder);
	return (
		<div className='flex flex-col lg:gap-10 gap-6 md:text-20-28 text-16-24'>
			<div className='flex flex-col gap-4 md:gap-6'>
				<p className='font-inter-700 md:text-20-28 text-16-24 text-[#252EAE]'>
					{t("IDS_COURSE_UPCOMING")}
				</p>
				<div className={`${!isEmpty(bannersTeacher) ? "lg:grid lg:grid-cols-2 lg:gap-4" : ""}`}>
					<div className='flex flex-col gap-3'>
						{isEmpty(
							dataOverview?.upcomingLessons.filter(
								(lesson: UpcomingLessons) =>
									checkToday(new Date(lesson.startAt)) || checkTomorow(new Date(lesson.startAt))
							)
						) ? (
							<span className={"text-12-16 md:text-16-24 font-inter-500 text-[#454545]"}>
								{t("IDS_YOU_NO_LESSON_TODAY_AND_TOMORROW")}
							</span>
						) : (
							(dataOverview?.upcomingLessons || [])
								.filter(
									(lesson: UpcomingLessons) =>
										checkToday(new Date(lesson.startAt)) || checkTomorow(new Date(lesson.startAt))
								)
								.slice(0, 2)
								.map((item: any, idx: number) => {
									return <LessonReminderV2 lesson={item} key={idx} />;
								})
						)}
					</div>
					<div className={`${!isEmpty(bannersTeacher) ? "lg:pt-0 pt-6" : ""}`}>
						<Slider {...settings}>
							{data?.items?.map(
								(el: any, i: number) =>
									el?.displayOrder && (
										<div key={i}>
											<Image
												src={el?.imageLink}
												alt=''
												width={600}
												height={148}
												className='w-full aspect-[600/148] object-cover rounded-lg'
											/>
										</div>
									)
							)}
						</Slider>
					</div>
				</div>
			</div>
			<Result dataOverview={dataOverview} />
			<div className='flex flex-col md:gap-6 gap-4'>
				<p className='text-16-24 font-inter-700 md:text-20-28 text-[#252EAE]'>
					{t("IDS_COURSE_CLASSES")}
				</p>
				<div className={`grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-20`}>
					{(dataOverview?.classes ?? []).map((item: any, idx: number) => {
						return (
							<CircularProgressChart
								isPdf={false}
								title={item?.name}
								progress={item.progress.percent}
								colorProgress={COLORS[idx % COLORS.length]}
								key={idx}
								colorTitle={COLORS[idx % COLORS.length]}
							/>
						);
					})}
				</div>
			</div>
			<div className='flex flex-col gap-6'>
				<p className='text-16-24 md:text-20-28 text-[#252EAE] font-inter-700'>
					{t("IDS_YEARLY_STATISTICS")}
				</p>
				{/* <LineChartOverview dataChart={dataChart} fromMonthYear={fromMonthYear} toMonthYear={toMonthYear} isPdf={false}/> */}
				<ComposedChartOverview
					dataChart={dataChart}
					fromMonthYear={fromMonthYear}
					toMonthYear={toMonthYear}
					isPdf={false}
				/>
			</div>
			{/* <div className="flex md:flex-row flex-col md:gap-10">
      <ComposedChartOverview dataChart={dataChart} fromMonthYear={fromMonthYear} toMonthYear={toMonthYear} isPdf={false}/>
      <SimpleBarChartOverview dataChart={dataChart} fromMonthYear={fromMonthYear} toMonthYear={toMonthYear} isPdf={false}/>
    </div> */}
		</div>
	);
};
export default Overview;
