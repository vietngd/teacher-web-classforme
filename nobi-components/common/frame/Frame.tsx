import Image from "next/image";

export default function Frame({
                                logo,
                                bgcolor,
                                title,
                                description,
                                textColor,
                              }: {
  logo: any;
  bgcolor: string;
  title: string;
  description: string | JSX.Element;
  textColor: string;
}) {
  return (
    <div className="flex bg-blue-100 sm:px-5 sm:py-4 px-3 gap-3 md:gap-10 py-2 rounded-lg border border-blue-200">
      <div className="justify-center items-center flex">
        <div
          className={`sm:w-20 sm:h-20 h-10 w-10 ${bgcolor} rounded-full flex items-center justify-center`}
        >
          <Image
            className="sm:w-[45px] sm:h-[45px] w-[22px] h-[23px]"
            src={logo}
            alt=""
            width={45}
            height={45}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div
          className={`font-inter-700 text-16-24 tracking-tight ${textColor}`}
        >
          {title}
        </div>
        <p className="font-inter-400 sm:text-16-24 text-14-20 ">
          {description}
        </p>
      </div>
    </div>
  );
}
