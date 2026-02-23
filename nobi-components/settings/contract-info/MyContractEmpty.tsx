import IcBirdMac from "@mfc/assests/icons/ic_bird_mac.svg";
import clsx from "clsx";
import Image from "next/image";

interface EmptyOrderProps {
  title?: string;
  subTitle: string;
  // btnText: string
  // handleClick: () => void
  // buttonType?: 'primary' | 'secondary'
}

const MyContractEmpty = ({ title, subTitle }: EmptyOrderProps) => {
  return (
    <div
      className={clsx(
        "w-full h-full min-h-[264px] md:min-h-[352px]",
        "py-[18px] md:py-10 px-0 md:px-[80px]",
        "items-center justify-center flex flex-col gap-3 md:gap-3"
      )}
    >
      <Image
        src={IcBirdMac.src}
        alt={""}
        width={160}
        height={160}
        className={"w-[100px] h-[100px] md:w-[160px] md:h-[160px]"}
      />
      <div>
        <div className="flex flex-col gap-2">
          {title && (
            <div className="text-center text-black text-20-28 font-inter-700">
              {title}
            </div>
          )}
          <div className="text-center text-black text-14-20 font-inter-400 ">
            {subTitle}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyContractEmpty;
