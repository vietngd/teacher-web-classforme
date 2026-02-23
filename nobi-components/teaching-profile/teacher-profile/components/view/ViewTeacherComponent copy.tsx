import { useTranslations } from "next-intl";
import TitleComponent from "../TitleComponent";
import parse from "html-react-parser";

interface Props {
  detailProfile: any;
  isCollapse?: boolean;
}

const ViewTeacherComponent = (props: Props) => {
  const { detailProfile, isCollapse = true } = props;
  const t = useTranslations();
  return (
    <div className="py-4 lg:py-5 border-b border-gray-1D border-dashed	">
      <TitleComponent
        isCollapse={isCollapse}
        title={`2. ${t("IDS_ABOUT_TEACHER")}`}
      >
        <div className="flex flex-col gap-4 lg:gap-5">
          <div>
            <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
              {t("IDS_DETAILED_INTRO_TEACHER")}
            </div>
            <div className="text-14-20 lg:text-16-24 border-2 p-4 border-disabled text-gray-5c5c5c rounded no-tailwindcss-base">
              {detailProfile?.description
                ? parse(`${detailProfile?.description}`)
                : "-"}
            </div>
          </div>

          <div>
            <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
              {t("IDS_TEACHER_INTRO_VIDEO")}
            </div>
            {detailProfile?.videoIntro ? (
              <div
                className={`text-14-20 lg:text-16-24 text-primary font-inter-400 cursor-pointer`}
                onClick={() => window.open(detailProfile?.videoIntro)}
              >
                {detailProfile?.videoIntro || "-"}
              </div>
            ) : (
              <div
                className={`text-14-20 lg:text-16-24 text-gray-5c5c5c font-inter-400`}
              >
                {detailProfile?.videoIntro || "-"}
              </div>
            )}
          </div>
        </div>
      </TitleComponent>
    </div>
  );
};

export default ViewTeacherComponent;
