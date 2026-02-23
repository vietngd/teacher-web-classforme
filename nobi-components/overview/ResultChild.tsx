import Image from "next/image";
import caretDownFillRed from "@mfc/assests/icons/CaretDownFillRed.svg";
import caretUpFillGreen from "@mfc/assests/icons/CaretUpFillGreen.svg";
import { COLORS } from "@mfc/helpers/constants/constants";
import starFillYellow from "@mfc/assests/icons/StarFillYellow.svg";
import { useTranslations } from "next-intl";

interface ResultChildProps {
  title: string,
  content: string,
  order: number,
  subcontent: string,
  growthRate?: number | null,
  review?: number | null,

}
const ResultChild = ({ title, content, growthRate, review, subcontent, order }: ResultChildProps) => {
  const t = useTranslations();
  return <div className="md:py-4 md:px-4 py-3 px-2 bg-[#FFFFFF] rounded-lg w-full md:w-auto flex flex-col md:gap-3 gap-1">
    <p className="md:text-16-24 text-12-16 md:font-inter-700 font-inter-500">{title}</p>
    <div className="flex flex-row gap-1 items-end">
      {growthRate ? (
        <>
          <p className={`font-inter-700 md:text-24-32 text-16-24 text-[${COLORS[order]}]`}>{content}</p>
          <p className={`text-[${COLORS[order]}] md:text-16-24 text-12-16 font-inter-500 py-[2px]`}>{subcontent}</p>
        </>
      ) : (
        <>
          <p className={`font-inter-700 md:text-24-32 text-16-24 text-[${COLORS[order]}]`}>{content}</p>
          <p className={`md:text-16-24 text-12-16 font-inter-500 py-[2px] text-[${COLORS[order]}]`}>{subcontent}</p>
        </>
      )}
    </div>
    <div className="flex flex-row gap-1 items-center">
      {(growthRate || growthRate === 0) ?
        (growthRate > 0 ?
          <>
            <Image className="md:w-[24px] md:h-[24px] w-[16px] h-[16px]" src={caretUpFillGreen?.src} alt="" width={24} height={24} />
            <p className="md:text-16-24 text-14-20 font-inter-400 text-[#059341]">{growthRate}%</p>
          </>
          :
          <></>
        ) :
        <>
          <div className="flex flex-row gap-1 items-center">
            <Image className="md:w-[24px] md:h-[24px] w-[16px] h-[16px]" src={starFillYellow?.src} alt="" width={24} height={24} />
            <p className="md:text-16-24 text-14-20 text-[#FB9F21] font-inter-400">{review} {t('IDS_REVIEW_COUNT')}</p>
          </div>
        </>
      }
    </div>
  </div>
}
export default ResultChild;