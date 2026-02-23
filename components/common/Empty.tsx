import EmptyImg from "@mfc/assests/images/practice/404.png";
import { useTranslations } from "next-intl";

const Empty = () => {
  const t = useTranslations()
  return (
    <div className="w-full flex flex-col items-center justify-center p-8">
      <img
        className="max-w-[432px] w-full"
        src={EmptyImg.src}
        alt=""
      />
      <p className="text-20-28 font-medium text-black-0.85 pt-4 pb-2">
        {t('IDS_EMPTY_LIST')}
      </p>
      <p className="text-14-22 text=black-0.85 font-normal">
        {t('IDS_NO_SEARCH_RESULT')}
      </p>
    </div>
  );
};

export default Empty;
