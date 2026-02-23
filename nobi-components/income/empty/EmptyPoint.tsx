import IcEmptyPoint from "@mfc/assests/icons/ic_empty_point.svg";
import Image from "next/image";

interface EmptyPointProps {
  title: string;
  className?: string;
  icon: any;
  content?: string;
}

const EmptyPoint = ({title, icon, content, className = "flex"}: EmptyPointProps) => {
  return (
    <div className={`${className} md:flex-1 flex-col justify-center items-center md:px-[80px] md:py-[72px] gap-6 h-[268px] md:h-auto`}>
      <Image src={icon.src} alt="" width={100} height={100} className="w-[100px] h-[100px] md:w-[160px] md:h-[160px]"/>
      <div className={"flex flex-col items-center"}>
        <span className={`text-14-20 md:text-20-28 text-black font-inter-500 text-center`}>{title}</span>
        {
          content ?
            <span className={`text-14-20 md:text-20-28 text-black font-inter-500 text-center`}>{content}</span>
            : null
        }
      </div>
    </div>
  )
}

export default EmptyPoint;