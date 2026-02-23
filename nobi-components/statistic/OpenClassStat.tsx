import { OpenClassStat } from "@mfc/helpers/interfaces/statistic";
import { useTranslations } from "next-intl";

interface OpenClassStatProps {
  dataOpenClass: OpenClassStat,
  isPdf: boolean
}
const OpenClassStat = ({ dataOpenClass, isPdf }: OpenClassStatProps) => {
  const t = useTranslations()
  return <div className={`flex md:flex-row md:justify-between flex-col rounded-lg gap-2 ${isPdf && "!flex-row !justify-between"}`}>
    <div className={`md:p-4 py-3 px-2 bg-white md:rounded-lg rounded flex-1 flex flex-col justify-between gap-1
            ${isPdf && "!p-4 !rounded-lg"}
    `}>
      <p className={`font-inter-500 md:font-inter-700 text-14-20 md:text-16-24 ${isPdf && "!text-16-24 !font-inter-700"}`}>{t('IDS_FOLLOW_TO_TRIAL_CONVERSION_RATE')}</p>
      <p className={`font-inter-700 text-16-24 md:text-24-32 text-[#FF5883] ${isPdf && "!text-24-32"}`}>{dataOpenClass?.followToTrialConversionRate * 100}%</p>
    </div>

    <div className={`md:p-4 py-3 px-2 bg-white md:rounded-lg rounded flex-1 flex flex-col justify-between gap-1
            ${isPdf && "!p-4 !rounded-lg"}
    `}>
      <p className={`font-inter-500 md:font-inter-700 text-14-20 md:text-16-24 ${isPdf && "!text-16-24 !font-inter-700"}`}>{t('IDS_FOLLOW_TO_STUDENT_CONVERSION_RATE')}</p>
      <p className={`font-inter-700 text-16-24 md:text-24-32 text-[#2178FB] ${isPdf && "!text-24-32"}`}>{dataOpenClass?.trialToMemberConversionRate * 100}%</p>
    </div>

    <div className={`md:p-4 py-3 px-2 bg-white md:rounded-lg rounded flex-1 flex flex-col justify-between gap-1
            ${isPdf && "p-4 rounded-lg"}
    `}>
      <p className={`font-inter-500 md:font-inter-700 text-14-20 md:text-16-24 ${isPdf && "!text-16-24 !font-inter-700"}`}>{t('IDS_NEW_STUDENTS')}</p>
      <p className={`font-inter-700 text-16-24 md:text-24-32 text-[#FB9F21] flex flex-row gap-1 items-end ${isPdf && "!text-24-32"}`}>{dataOpenClass?.newStudentNo}
        <span className={`font-inter-500 text-16-24 hidden md:flex ${isPdf && "!flex"}`}>{t('IDS_STUDENTS')}</span></p>
    </div>


  </div>
}
export default OpenClassStat;