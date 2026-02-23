import { useTranslations } from "next-intl";
import MyYearPicker from "./MyYearPicker";

let thisYear = new Date().getFullYear();

export interface ISelectTimeCommonProps {
  valueChart: string;
  setValueChart: any;
  setAnchorElChart: any;
  yearStatistic: any;
  setYearStatistic: any;
}

export function SelectYearCommon(
  {
    valueChart,
    setValueChart,
    setAnchorElChart,
    yearStatistic,
    setYearStatistic,
  }: ISelectTimeCommonProps) {
  const t = useTranslations()
  const selectOption = [
    "Mặc định",
  ];

  return (
    <div className="font-inter-500 rounded border w-full md:w-[324px] py-2">
      {selectOption.map((item, index) => {
        const isSelected = item === valueChart;
        return (
          <div
            key={index}
            onClick={() => {
              setValueChart(item);
              setAnchorElChart(null);
            }}
            className={`hover:text-primary hover:bg-blue-ribbon-100 px-3 md:px-4 py-2 text-black md:text-16-24 text-14-20 ${isSelected ? "bg-blue-ribbon-100 text-primary" : ""
              }`}
          >
            {item}
          </div>
        );
      })}
      <div className="md:text-16-24 text-14-20 px-3 md:px-4 pt-2">{t('IDS_YEARLY_OPTIONS')}</div>
      <div className="px-3 md:px-4 py-2 flex flex-row gap-2 w-full">
        <MyYearPicker
          isMini={true}
          yearSelected={yearStatistic}
          setSelectedYear={setYearStatistic}
          setValueDisplay={setValueChart}
          setAnchorElement={setAnchorElChart}
          placeholder={t('IDS_SELECT_YEAR')}
          valueDisplay={valueChart}
          enableYear={thisYear}
        />
      </div>
    </div>
  );
}

export default SelectYearCommon;