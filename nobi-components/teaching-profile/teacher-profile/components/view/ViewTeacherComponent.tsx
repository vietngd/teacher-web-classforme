import { useTranslations } from "next-intl";
import TitleComponent from "../TitleComponent";
import parse from "html-react-parser";
import CustomItemComponent from "../CustomItemComponent";
import { handleDownload, isEmpty } from "@mfc/helpers/utils/common";
import Image from "next/image";
import { useDownloadUrl } from "@mfc/nobi-hooks/my-courses/useDownloadUrl";
import IcArrowLineDownBlue from "@mfc/assests/icons/IcArrowLineDownBlue.svg";

interface Props {
  detailProfile: any;
  isCollapse?: boolean;
  listTeachingLevels?: Array<any>;
}

const ViewTeacherComponent = (props: Props) => {
  const { detailProfile, isCollapse = true, listTeachingLevels = [] } = props;
  const t = useTranslations();
  const [requestDownloadUrl] = useDownloadUrl();

  const onDownloadUrl = async (url: string, fileName: string) => {
    requestDownloadUrl(
      url,
      (res: any) => {
        handleDownload(
          `${res?.downloadUrl}&response-content-disposition=attachment;filename=${fileName}`
        );
      },
      () => {}
    ).then((r) => {});
  };
  return (
    <div className="py-4 lg:py-5 border-b border-gray-1D">
      <TitleComponent
        isCollapse={isCollapse}
        title={`2. ${t("IDS_EXPERIENCE_DESCRIPTION")}`}
      >
        <div className="flex flex-col gap-4 lg:gap-5">
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
            <div className="flex-1">
              {!isEmpty(detailProfile.categories) ? (
                <div className="flex flex-col gap-2">
                  <div className="grid grid-cols-2 gap-1 lg:gap-2">
                    <div className="text-14-20 lg:text-16-24 font-inter-500 text-black whitespace-nowrap">
                      {t("IDS_SUBJECT_CAP")}
                    </div>
                    <div className="text-14-20 lg:text-16-24 font-inter-500 text-black whitespace-nowrap">
                      {t("IDS_TOPIC_CAP")}
                    </div>
                  </div>
                  {detailProfile.categories.map((el: any, idx: number) => {
                    return (
                      <div
                        key={idx}
                        className="grid grid-cols-2 gap-1 lg:gap-2"
                      >
                        <span className="text-14-20 lg:text-16-24 font-inter-400 text-black whitespace-nowrap">
                          {el.name}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {(el?.subCategories || []).map((it: any) => (
                            <CustomItemComponent name={it.name} key={it.code} />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                "-"
              )}
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
            <div className="flex-1">
              {detailProfile.otherCategories &&
              detailProfile.otherCategories.length > 0 ? (
                <div className="flex flex-col gap-2">
                  <div className="grid grid-cols-2 gap-1 lg:gap-2">
                    <div className="text-14-20 lg:text-16-24 font-inter-500 text-black whitespace-nowrap">
                      {t("IDS_SUBJECT_CAP_OTHER")}
                    </div>
                    <div className="text-14-20 lg:text-16-24 font-inter-500 text-black whitespace-nowrap">
                      {t("IDS_TOPIC_CAP_OTHER")}
                    </div>
                  </div>
                  {detailProfile.otherCategories.map((el: any, idx: number) => {
                    return (
                      <div
                        key={idx}
                        className="grid grid-cols-2 gap-1 lg:gap-2"
                      >
                        <span className="text-14-20 lg:text-16-24 font-inter-400 text-black whitespace-nowrap">
                          {el.subject}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          <CustomItemComponent name={el.topic} key={el.topic} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                "-"
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
            <div className="flex-1">
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_TEACHING_LEVEL")}
              </div>
              <div className="flex gap-1 flex-wrap">
                {detailProfile.teachingLevels &&
                detailProfile.teachingLevels.length > 0 ? (
                  listTeachingLevels
                    .filter((el) =>
                      detailProfile.teachingLevels.includes(el.value)
                    )
                    .map((it) => (
                      <CustomItemComponent name={it.title} key={it.value} />
                    ))
                ) : (
                  <div className="text-14-20 text-gray-5c5c5c font-inter-400">
                    -
                  </div>
                )}
              </div>
            </div>
            <div className="flex-1">
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_LANGUAGE")}
              </div>
              <div className="flex gap-1 flex-wrap">
                {detailProfile.languages && detailProfile.languages.length ? (
                  detailProfile.languages.map((it: any) => {
                    return (
                      <CustomItemComponent name={it.vname} key={it.code} />
                    );
                  })
                ) : (
                  <div className="text-14-20 text-gray-5c5c5c font-inter-400">
                    -
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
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
          </div>
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
            <div className="flex-1">
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_WORK_EXPERIENCE_DESCRIPTION")}
              </div>
              <div className="border-2 p-4 border-disabled text-gray-5c5c5c rounded text-14-20 lg:text-16-24 no-tailwindcss-base">
                {detailProfile?.experiences
                  ? parse(`${detailProfile?.experiences}`)
                  : "-"}
              </div>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
            <div className="flex-1">
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_ACHIEVEMENT_DESCRIPTION")}
              </div>
              <div className="text-14-20 lg:text-16-24 text-gray-5c5c5c font-inter-400 whitespace-pre-wrap">
                {detailProfile?.achievement || "-"}
              </div>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
            <div className="flex-1">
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
        </div>
      </TitleComponent>
    </div>
  );
};

export default ViewTeacherComponent;
