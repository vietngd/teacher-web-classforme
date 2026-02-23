import Image from "next/image";
import UserDefaultImg from "@mfc/assests/images/user_default.svg";
import TitleComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/TitleComponent";
import CustomItemComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomItemComponent";
import parse from "html-react-parser";
import { useTranslations } from "next-intl";

interface Props {
  detailCourse: any;
  isCollapse?: boolean;
}

export const DescriptionComponent = (props: Props) => {
  const t = useTranslations();
  const { detailCourse, isCollapse = true } = props;
  return (
    <div className="py-4 lg:py-5 border-b border-gray-1D border-dashed">
      <TitleComponent
        isCollapse={isCollapse}
        title={`2. ${t("IDS_DESCRIPTION")}`}
      >
        <div className="flex flex-col gap-4 lg:gap-5">
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
            <div className="flex-1">
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_COURSE_IMAGE")}
              </div>
              <div className="text-14-20 text-gray-5c5c5c font-inter-400">
                <div className="flex items-start gap-2">
                  {detailCourse?.imageUrl ? (
                    <Image
                      src={detailCourse.imageUrl}
                      alt="user"
                      className="w-[308px] h-[148px] lg:w-[308px] lg:h-[148px] object-cover rounded"
                      width={308}
                      height={148}
                    />
                  ) : (
                    <div className="text-14-20 text-gray-5c5c5c font-inter-400">
                      -
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_COURSE_INTRO_VIDEO")}
              </div>
              {detailCourse?.previewVideoUrl ? (
                <a
                  href={detailCourse?.previewVideoUrl}
                  className="text-14-20 lg:text-16-24 text-primary font-inter-400"
                  target="_blank"
                >
                  {detailCourse?.previewVideoUrl}
                </a>
              ) : (
                <div className="text-14-20 text-gray-5c5c5c font-inter-400">
                  -
                </div>
              )}
            </div>
          </div>
          <div>
            <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
              {t("IDS_COURSE_INTRO")}
            </div>
            <div className="border-2 p-4 border-disabled rounded text-14-20 lg:text-16-24 text-gray-5c5c5c no-tailwindcss-base">
              {detailCourse?.description
                ? parse(`${detailCourse?.description}`)
                : "-"}
            </div>
          </div>
          <div>
            <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
              {t("IDS_COURSE_BENEFITS")}
            </div>
            <div className="border-2 p-4 border-disabled rounded text-14-20 lg:text-16-24 text-gray-5c5c5c no-tailwindcss-base">
              {detailCourse?.objectives
                ? parse(`${detailCourse?.objectives}`)
                : "-"}
            </div>
          </div>
        </div>
      </TitleComponent>
    </div>
  );
};
