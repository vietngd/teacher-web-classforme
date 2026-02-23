import useWindowDimensions from '@mfc/helpers/hooks/useWindowDimensions';
import { isEmpty, lengthData } from '@mfc/helpers/utils/common';
import { useTranslations } from 'next-intl';
import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface dataChartProps {
  dataChart: Array<any>,
  fromMonthYear: any,
  toMonthYear: any,
  isPdf: boolean
}
const CustomTooltip = ({ active, payload, label, dataChart, isMobile }: any) => {
  const t = useTranslations()
  if (active && payload && payload.length) {
    if (isMobile) {
      return (
        <div className="custom-tooltip rounded-lg bg-white px-[10px] py-2 gap-1">
          <p className="md:text-14-20 text-12-16 font-inter-500">{label}/{dataChart?.find((s: any) => s.month === label)?.year}</p>
          <div className="flex flex-row items-center gap-1">
            <span className="w-[8px] h-[8px] bg-sec-8 rounded-lg"></span>
            <p className="text-12-16 font-inter-400">{t('IDS_STUDYING')}: {payload[0].value} học viên</p>
          </div>

          <div className="flex flex-row items-center gap-1">
            <span className="w-[8px] h-[8px] bg-sec-2 rounded-lg"></span>
            <p className="text-12-16 font-inter-400">{t('IDS_SCHEDULED')}: {payload[1].value} học viên</p>
          </div>

          <div className="flex flex-row items-center gap-1">
            <span className="w-[8px] h-[8px] bg-orange rounded-lg"></span>
            <p className="text-12-16 font-inter-400">{t('IDS_INACTIVE')}: {payload[2].value} học viên</p>
          </div>
        </div>
      );
    }
    return (
      <div className="custom-tooltip rounded-lg bg-white px-[10px] py-2 gap-1">
        <p className="md:text-14-20 text-12-16 font-inter-500">{label}/{dataChart?.find((s: any) => `T${s.month}` === label)?.year}</p>
        <div className="flex flex-row items-center gap-1">
          <span className="w-[8px] h-[8px] bg-sec-8 rounded-lg"></span>
          <p className="text-12-16 font-inter-400">Đang học: {payload[0].value} học viên</p>
        </div>

        <div className="flex flex-row items-center gap-1">
          <span className="w-[8px] h-[8px] bg-sec-2 rounded-lg"></span>
          <p className="text-12-16 font-inter-400">Đã lên lịch: {payload[1].value} học viên</p>
        </div>

        <div className="flex flex-row items-center gap-1">
          <span className="w-[8px] h-[8px] bg-orange rounded-lg"></span>
          <p className="text-12-16 font-inter-400">Không hoạt động: {payload[2].value} học viên</p>
        </div>
      </div>
    );
  }

  return null;
};

const SimpleBarChartOverview = ({ dataChart, fromMonthYear, toMonthYear, isPdf }: dataChartProps) => {
  const t = useTranslations()
  const [dataStudent, setDataStudent] = useState<Array<any>>([]);
  const windowDimensions = useWindowDimensions();
  const isMobile = windowDimensions.width < 768;
  const [leftChart, setLeftChart] = useState<number>(1);

  useEffect(() => {
    let dataReceiveHandle: Array<any> = [];
    if (!isEmpty(dataChart)) {
      if (isMobile) {
        (dataChart ?? []).map((item: any, idx: number) => {
          dataReceiveHandle.push({ "month": `${item?.month}`, "activeStudentNo": item?.activeStudentNo, "scheduledStudentNo": item?.scheduledStudentNo, "inactiveStudentNo": item?.inactiveStudentNo })
        });
      } else {
        (dataChart ?? []).map((item: any, idx: number) => {
          dataReceiveHandle.push({ "month": `T${item?.month}`, "activeStudentNo": item?.activeStudentNo, "scheduledStudentNo": item?.scheduledStudentNo, "inactiveStudentNo": item?.inactiveStudentNo })
        });
      }
    }
    setDataStudent(dataReceiveHandle)
  }, [dataChart, isMobile]);

  useEffect(() => {
    if (!isEmpty(dataChart)) {
      setLeftChart(lengthData(dataChart, 'activeStudentNo', 'scheduledStudentNo', 'inactiveStudentNo'));
    }
  }, [dataChart])

  return (
    <div className='w-full md:h-[550px] h-[350px] flex flex-col justify-end text-10-12 md:text-14-20 gap-4 md:gap-10 pdf-bar-chart'>
      <div className="flex justify-center items-center flex-col gap-2 md:gap-4 pdf-bar-legend">
        <div className='flex flex-col gap-1 items-center'>
          <p className="font-inter-700 md:text-16-24 text-14-20">{t('IDS_MONTHLY_STUDENT_COUNT')}</p>
          <p className="text-14-20 font-inter-500">{`(${t('IDS_FROM')?.toLowerCase()} ${fromMonthYear} - ${toMonthYear})`}</p>
        </div>
        <div className="flex flex-row md:gap-6 gap-2">
          <div className="flex flex-row gap-2">
            <div className="w-[17px] h-[16px] bg-sec-8"></div>
            <p className="text-12-16 font-inter-400">{t('IDS_STUDYING')}</p>
          </div>

          <div className="flex flex-row gap-2">
            <div className="w-[17px] h-[16px] bg-sec-2"></div>
            <p className="text-12-16 font-inter-400">{t('IDS_SCHEDULED')}</p>
          </div>

          <div className="flex flex-row gap-2">
            <div className="w-[17px] h-[16px] bg-orange "></div>
            <p className="text-12-16 font-inter-400">{t('IDS_INACTIVE')}</p>
          </div>

        </div>
      </div>
      <div className='w-full h-full'>

        <ResponsiveContainer width={isPdf ? 600 : "100%"} height={isPdf ? 400 : "99%"}>
          <BarChart
            width={500}
            height={400}
            data={dataStudent}
            margin={{
              top: 20,
              right: 10,
              bottom: 5,
              left: (-40 + (10 * (leftChart - 1))),
            }}
          >
            <CartesianGrid vertical={false} horizontal={true} height={100} />
            <XAxis dataKey="month" tickLine={false} />
            <YAxis
              axisLine={false}
              tickLine={false}
              dy={-5}
              dx={(-40 - (-30 + (10 * (leftChart - 1)))) + leftChart * (isMobile ? 6.25 : 9.25)}
            />
            <Bar barSize={13} dataKey="activeStudentNo" fill="#FF5883" />
            <Bar barSize={13} dataKey="scheduledStudentNo" fill="#2178FB" />
            <Bar barSize={13} dataKey="inactiveStudentNo" fill="#FB9F21" />
            <Tooltip
              content={<CustomTooltip dataChart={dataChart} isMobile={isMobile} />}
              cursor={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default SimpleBarChartOverview;
