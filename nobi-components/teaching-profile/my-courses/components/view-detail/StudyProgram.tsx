import TitleComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/TitleComponent";
import { isEmpty } from "@mfc/helpers/utils/common";
import { useTranslations } from "next-intl";

interface Props {
  detailCourse: any;
  isCollapse?: boolean;
}

export const StudyProgramComponent = (props: Props) => {
  const { detailCourse, isCollapse = true } = props;
  const t = useTranslations();
  return (
    <div className="py-4 lg:py-5 border-b border-gray-1D border-dashed">
      <TitleComponent isCollapse={isCollapse} title={`3. ${t("IDS_COURSE_PROGRAM")}`}>
        <div className="flex flex-col gap-4 lg:gap-5">
          <div className="flex flex-col gap-4">
            {!isEmpty(detailCourse?.lessons) ? (
              detailCourse?.lessons.map((item: any, index: number) => {
                return (
                  <div key={index} className={"flex flex-col gap-2"}>
                    <span className={"font-inter-500 text-14-20 lg:text-16-24"}>
                      {t("IDS_SESSIONS_SHORT_CAP")} {index + 1}
                    </span>
                    <span className={"font-inter-400 text-14-20 lg:text-16-24"}>
                      {item?.name}
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="text-14-20 text-gray-5c5c5c font-inter-400">
                -
              </div>
            )}
          </div>
        </div>
      </TitleComponent>
    </div>
  );
};
