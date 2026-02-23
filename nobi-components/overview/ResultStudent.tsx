import caretDownFillRed from "@mfc/assests/icons/CaretDownFillRed.svg";
import caretUpFillGreen from "@mfc/assests/icons/CaretUpFillGreen.svg";
import { COLORS } from "@mfc/helpers/constants/constants";
import { isEmpty } from "@mfc/helpers/utils/common";
import { Decimal } from 'decimal.js';


import Image from "next/image";
interface ResultStudentProps {
  title: string,
  content: number,
  growthRate: number,
  order: number,
  isPdf: boolean,
  className?: any,
}
const ResultStudent = ({ title, content, growthRate, order, className, isPdf }: ResultStudentProps) => {
  return (
    <div className={`bg-[#F5F5F5] md:px-4 px-3 py-2 rounded gap-[10px] flex flex-col ${className} 
      ${isPdf && "px-4"}
    `}>
      <p className={`text-12-16 md:text-16-24 font-inter-400 text-[#5C5C5C] ${isPdf && "text-16-24"}`}>{title}</p>
      <div className={`flex flex-row md:gap-2 gap-0.5 ${isPdf && "gap-2"}`}>
        {growthRate >= 0 ?
          <>
            <p className={`text-16-24 font-inter-700 md:text-24-32 text-[${COLORS[order]}] ${isPdf && "text-24-32"}`}>{content}</p>
            {growthRate > 0 &&
              <div className="flex flex-row gap-1 items-center">
                <Image className={`md:w-[24px] md:h-[24px] w-[16px] h-[16px] ${isPdf && "w-[24px] h-[24px]"}`} src={caretUpFillGreen?.src} alt="" width={24} height={24} />
                <p className={`md:text-16-24 text-14-20 font-inter-400 text-[#059341] ${isPdf && "text-16-24"}`}>{!isEmpty(growthRate) ? (new Decimal(growthRate).mul(new Decimal(100)).toNumber()) : ""}%</p>
              </div>
            }
          </> :
          <>
            <p className={`text-16-24 font-inter-700 md:text-24-32 text-[${COLORS[order]}] ${isPdf && "text-24-32"}`}>{content}</p>
            {!isEmpty(growthRate) && growthRate > 0 &&
              <div className="flex flex-row gap-1 items-center">
                <Image className={`md:w-[24px] md:h-[24px] w-[16px] h-[16px] ${isPdf && "text-16-24"}`} src={caretDownFillRed?.src} alt="" width={24} height={24} />
                <p className={`md:text-16-24 text-14-20 font-inter-400 text-[#F43434] ${isPdf && "text-16-24"}`}>{!isEmpty(growthRate) ? (new Decimal(growthRate).mul(new Decimal(100)).toNumber()) : ""}%</p>
              </div>
            }
          </>
        }
      </div>
    </div>
  )
}
export default ResultStudent;