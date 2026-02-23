import useWindowDimensions from '@mfc/helpers/hooks/useWindowDimensions';
import { isEmpty, lengthData } from '@mfc/helpers/utils/common';
import React, { useEffect, useState } from 'react';
import {
  ComposedChart,
  Line,
  Area,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useTranslations } from 'use-intl';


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
        <div className="custom-tooltip rounded-lg bg-white px-[10px] py-2 flex flex-col gap-1">
          <p className="font-inter-500 text-14-20">{label}/{dataChart?.find((s: any) => s.month === label)?.year}</p>
          <p className="font-inter-400 text-12-16">{payload[0].value} {t('IDS_HOURS')}</p>
        </div>
      );
    }
    return (
      <div className="custom-tooltip rounded-lg bg-white px-[10px] py-2 flex flex-col gap-1">
        <p className="font-inter-500 text-14-20">{label}/{dataChart?.find((s: any) => `T${s.month}` === label)?.year}</p>
        <p className="font-inter-400 text-12-16">{payload[0].value} {t('IDS_HOURS')}</p>
      </div>
    );
  }
  return null;
};
const ComposedChartOverview = ({ dataChart, fromMonthYear, toMonthYear, isPdf }: dataChartProps) => {
  const t = useTranslations()
  const windowDimensions = useWindowDimensions();
  const isMobile = windowDimensions.width < 768;
  const [taughtHours, setTaughtHours] = useState<Array<any>>([])
  const [leftChart, setLeftChart] = useState<number>(1);

  useEffect(() => {
    if (!isEmpty(dataChart)) {
      setLeftChart(lengthData(dataChart, 'taughtHours'));
    }
  }, [dataChart])

  useEffect(() => {
    let dataReceiveHandle: Array<any> = [];
    if (!isEmpty(dataChart)) {
      if (isMobile) {
        (dataChart ?? []).forEach((item: any, idx: number) => {
          dataReceiveHandle.push({ "month": `${item?.month}`, "taughtHours": item?.taughtHours })
        });
      } else {
        (dataChart ?? []).forEach((item: any, idx: number) => {
          dataReceiveHandle.push({ "month": `T${item?.month}`, "taughtHours": item?.taughtHours })
        });
      }
    }
    setTaughtHours(dataReceiveHandle)
  }, [dataChart, isMobile])

  return (
    <div className="w-full md:h-[550px] h-[350px] flex flex-col justify-end text-10-12 md:text-14-20 gap-4 md:gap-[56px] pdf-chart-composed">
      <div className='flex flex-col justify-center items-center md:pt-[16px] gap-1 pdf-composed-legend'>
        <p className="text-14-20 md:text-16-24 font-inter-700">{t('IDS_MONTHLY_TEACHING_HOURS')}</p>
        <p className="text-14-20 font-inter-500">{`(${t('IDS_FROM')?.toLowerCase()} ${fromMonthYear} - ${toMonthYear})`}</p>
      </div>

      <div className="w-full h-full">
        <ResponsiveContainer width={isPdf ? 600 : "100%"} height={isPdf ? 400 : "99%"}>
          <ComposedChart
            width={500}
            height={400}
            data={taughtHours}
            margin={{
              top: 20,
              right: 10,
              bottom: 5,
              left: (-40 + (10 * (leftChart - 1))),
            }}
          >
            <CartesianGrid horizontal={true} vertical={false}
            />
            <XAxis tickLine={false} dataKey="month" />
            <YAxis
              dy={-5}
              dx={(-40 - (-30 + (10 * (leftChart - 1)))) + leftChart * (isMobile ? 6.25 : 9.25)}
              tickLine={false}
              axisLine={false}
            />
            <Bar dataKey="taughtHours" barSize={30} fill="#07BAC6" />
            <Line type="linear" dataKey="taughtHours" stroke="#FF5883" dot={{ fill: "#7B4DFF", r: 4, strokeWidth: 0 }} />
            <Tooltip content={<CustomTooltip dataChart={dataChart} isMobile={isMobile} />} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
export default ComposedChartOverview;