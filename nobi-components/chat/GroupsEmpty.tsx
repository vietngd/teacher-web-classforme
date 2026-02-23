import MessageEmptyImg from "@mfc/assests/images/message-empty.svg";
import Image from "next/image";
interface GroupsEmptyProps {
  title: string;
  content: string;
  showImg?: boolean;
  className?: string;
}

const GroupsEmpty = ({ title, content, showImg, className = "flex" }: GroupsEmptyProps) => {
  return (
    <div className={`${className} flex-1 flex-col justify-center items-center px-5`}>
      {
        showImg &&
        <Image src={MessageEmptyImg.src} alt="" width={202} height={100} className="lg:hidden mb-3" />
      }

      <span className={`text-14-20 lg:text-16-24 ${showImg? "text-black" : "text-primary"} font-inter-700 mb-1`}>{title}</span>
      <span className="text-14-20 lg:text-16-24 font-inter-400 text-center">{content}</span>
    </div>
  )
}

export default GroupsEmpty;