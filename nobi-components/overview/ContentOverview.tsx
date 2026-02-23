import { useTranslations } from "next-intl";

const ContentOverview = () => {
  const t = useTranslations()
  return <div className="p-3 border-[1px] border-[#888888]">
    <p className="font-inter-500 md:text-16-24 text-14-20">
      {t('IDS_APPLE_POLICY')}
      {t('IDS_ANDROID_POLICY')}
    </p>
  </div>
}
export default ContentOverview;