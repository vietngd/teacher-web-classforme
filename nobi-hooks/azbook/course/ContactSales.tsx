import BasicButton from "@mfc/components/common/v3/BasicButton";
import clsx from "clsx";
import Link from "next/link";

const ContactSales = () => {
  return (
    <Link
      // href="https://zalo.me/3540488847363976902"
      href="https://m.me/113014834993126"
      target="_blank"
      className="w-full"
      onClick={(e: any) => {
        e.stopPropagation();
      }}
    >
      <BasicButton
        size="md"
        variant="contained"
        classes={clsx(
          `!w-full h-9 px-[12px] flex items-center justify-center text-14-20 font-inter-500 rounded-[8px] border !bg-[#4D67FF] text-white`
        )}
      >
        <span
          className={clsx(
            `text-14-20 whitespace-nowrap font-inter-500 text-white`
          )}
        >
          Liên hệ
        </span>
      </BasicButton>
    </Link>
  );
};

export default ContactSales;
