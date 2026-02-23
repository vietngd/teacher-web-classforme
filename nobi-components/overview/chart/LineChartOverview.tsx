import useWindowDimensions from '@mfc/helpers/hooks/useWindowDimensions';
import { formatPrice, isEmpty, lengthData } from '@mfc/helpers/utils/common';
import { useTranslations } from 'next-intl';
// import { useMediaQuery, useTheme } from '@mui/material';
import React, { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';
interface dataChartProps {
  dataChart: Array<any>,
  fromMonthYear: any,
  toMonthYear: any,
  isPdf: boolean
}

const CustomTooltip = ({ active, payload, label, dataChart }: any) => {
  const t = useTranslations()
  if (isEmpty(label)) {
    return null;
  }
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip rounded-lg bg-white px-[10px] py-2">
        <p className="font-inter-500 text-14-20">{t('IDS_MONTH_INCOME')} {(label?.replace("T", ""))}</p>
        <p className="text-12-16"> {formatPrice(payload[0].value, " VND")}</p>
      </div>
    );
  }
  return null;
};

const LineChartOverview = ({ dataChart, fromMonthYear, toMonthYear, isPdf }: dataChartProps) => {
  const t = useTranslations()
  const [income, setIncome] = useState<Array<any>>([]);
  const windowDimensions = useWindowDimensions();
  const isMobile = windowDimensions.width < 768;
  const isTablet = windowDimensions.width >= 768 && windowDimensions.width <= 1024;
  const [leftChart, setLeftChart] = useState<number>(1);

  useEffect(() => {
    let dataReceiveHandle: Array<any> = [{ "month": "" }];
    if (!isEmpty(dataChart)) {
      for (let i = 0; i < dataChart.length; i++) {
        let income = dataChart[i]?.estimate === true ? { [`estimate${i}`]: dataChart[i]?.income } : { [`income${i}`]: dataChart[i]?.income }
        dataReceiveHandle.push({
          "month": isMobile ?
            `${dataChart[i]?.month}`
            : (isTablet ? `T${dataChart[i]?.month}` : `T${dataChart[i]?.month}/${dataChart[i]?.year}`), ...income
        })
        let dataReceive = dataChart[i]?.estimate === true ? { [`estimate${i}`]: dataChart[i - 1]?.income ?? 0 } : { [`income${i}`]: dataChart[i - 1]?.income ?? 0 }
        dataReceiveHandle[i] = { ...dataReceiveHandle[i], ...dataReceive };
      }
    }
    setIncome(dataReceiveHandle);
  }, [dataChart, isMobile, isTablet])

  useEffect(() => {
    if (!isEmpty(dataChart)) {
      setLeftChart(lengthData(dataChart, 'income'));
    }
  }, [dataChart])

  return (
    <div className={`w-full text-10-12 md:text-14-20 flex flex-col items-center ${isPdf && "!w-[1400px]"}`}>
      <div className='flex flex-col items-center mb-6 md:gap-4 '>
        <div className="flex flex-col gap-1 items-center">
          <p className="font-inter-700 md:text-16-24 text-14-20">{t('IDS_MONTHLY_INCOME')}</p>
          <p className="text-14-20 font-inter-500">{`(${t('IDS_FROM')?.toLowerCase()} ${fromMonthYear} - ${toMonthYear})`}</p>
        </div>
        <div className="flex flex-row gap-6">
          <div className='flex flex-row items-center gap-2'>
            <div className="border-[1.5px] border-[#2178FB] w-[32px] md:w-[60px] h-0"></div>
            <p className={"text-12-16 font-inter-400"}>{t('IDS_RECEIVED_INCOME')}</p>
          </div>
          <div className='flex flex-row items-center gap-2'>
            <div className="border-[1px] border-[#2178FB] border-dashed w-[32px] md:w-[60px] h-0"></div>
            <p className={"text-12-16 font-inter-400"}>{t('IDS_ESTIMATED_INCOME')}</p>
          </div>
        </div>
      </div>
      <div className={`md:w-[600px] md:h-[320px] xxl:w-[70%] lg:h-[370px] w-full h-[270px] lg:w-[85%] ${isPdf && "h-[370px] flex flex-col items-center"}`}>
        <ResponsiveContainer className={"pdf-line-chart-inside"} width={isPdf ? 1000 : "100%"} height="100%">
          <LineChart
            width={402}
            height={853}
            data={income}
            margin={{
              top: 15,
              left: (-40 + (10 * (leftChart - 1))),
              right: 10,
              bottom: 5,
            }}
          >
            <CartesianGrid
              horizontal={true}
              vertical={true}
            />
            <XAxis
              fontSize={12}
              dy={10}
              // dx={!isMobile ? -40 : -10}
              dataKey={"month"}
              tickLine={false}
              textAnchor='middle'
            />
            <YAxis
              dx={(-40 - (-30 + (10 * (leftChart - 1)))) + leftChart * (isMobile ? 7 : 9.25)}
              dy={-5}
              fontSize={isMobile ? 10 : 14}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => Number(value).toLocaleString('en-US').replace(/,/g, '.')}
            // label={{ angle: 0, position: 'insideTop', dy: -35, dx: 15 }}
            />

            <Line type="linear" dataKey="estimate0" stroke="#2178FB" strokeDasharray="5 5" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 0, r: 4 }} />
            <Line type="linear" dataKey="income0" stroke="#2178FB" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 5, r: 2 }} />

            <Line type="linear" dataKey="estimate1" stroke="#2178FB" strokeDasharray="5 5" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 0, r: 4 }} />
            <Line type="linear" dataKey="income1" stroke="#2178FB" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 5, r: 2 }} />

            <Line type="linear" dataKey="estimate2" stroke="#2178FB" strokeDasharray="5 5" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 0, r: 4 }} />
            <Line type="linear" dataKey="income2" stroke="#2178FB" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 5, r: 2 }} />

            <Line type="linear" dataKey="estimate3" stroke="#2178FB" strokeDasharray="5 5" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 0, r: 4 }} />
            <Line type="linear" dataKey="income3" stroke="#2178FB" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 5, r: 2 }} />

            <Line type="linear" dataKey="estimate4" stroke="#2178FB" strokeDasharray="5 5" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 0, r: 4 }} />
            <Line type="linear" dataKey="income4" stroke="#2178FB" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 5, r: 2 }} />

            <Line type="linear" dataKey="estimate5" stroke="#2178FB" strokeDasharray="5 5" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 0, r: 4 }} />
            <Line type="linear" dataKey="income5" stroke="#2178FB" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 5, r: 2 }} />

            <Line type="linear" dataKey="estimate6" stroke="#2178FB" strokeDasharray="5 5" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 0, r: 4 }} />
            <Line type="linear" dataKey="income6" stroke="#2178FB" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 5, r: 2 }} />

            <Line type="linear" dataKey="estimate7" stroke="#2178FB" strokeDasharray="5 5" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 0, r: 4 }} />
            <Line type="linear" dataKey="income7" stroke="#2178FB" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 5, r: 2 }} />

            <Line type="linear" dataKey="estimate8" stroke="#2178FB" strokeDasharray="5 5" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 0, r: 4 }} />
            <Line type="linear" dataKey="income8" stroke="#2178FB" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 5, r: 2 }} />

            <Line type="linear" dataKey="estimate9" stroke="#2178FB" strokeDasharray="5 5" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 0, r: 4 }} />
            <Line type="linear" dataKey="income9" stroke="#2178FB" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 5, r: 2 }} />

            <Line type="linear" dataKey="estimate10" stroke="#2178FB" strokeDasharray="5 5" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 0, r: 4 }} />
            <Line type="linear" dataKey="income10" stroke="#2178FB" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 5, r: 2 }} />

            <Line type="linear" dataKey="estimate11" stroke="#2178FB" strokeDasharray="5 5" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 0, r: 4 }} />
            <Line type="linear" dataKey="income11" stroke="#2178FB" dot={{ fill: "rgba(33, 120, 251, 1)", strokeWidth: 5, r: 2 }} />
            <Tooltip
              content={<CustomTooltip dataChart={dataChart} />} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
export default LineChartOverview;