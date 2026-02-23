import Image from "next/image";
import UserDefaultImg from "@mfc/assests/images/user_default.svg";
import TitleComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/TitleComponent";
import CustomItemComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomItemComponent";
import CustomInputNumberComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomInputNumberComponent";
import Line from "@mfc/assests/icons/Line.svg";
import { COURSES_LEVEL } from "@mfc/helpers/constants/constants";
import { useTranslations } from "next-intl";

interface Props {
  detailCourse: any;
  isCollapse?: boolean;
  noPaddingTop?: boolean;
}

export const ViewInformation = (props: Props) => {
  const t = useTranslations();
  const { detailCourse, isCollapse = true, noPaddingTop = false } = props;
  return (
    <div
      className={`${noPaddingTop ? "" : "pt-4 lg:pt-5"
        } pb-4 lg:pb-5 border-b border-gray-1D border-dashed`}
    >
      <TitleComponent isCollapse={isCollapse} title={`1. ${t('IDS_GENERAL_INFO')}`}>
        <div className="flex flex-col gap-4 lg:gap-5">
          <div>
            <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
              {t("IDS_TITLE")}
            </div>
            <div className="text-14-20 lg:text-16-24 text-gray-5c5c5c font-inter-400">
              {detailCourse.name}
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
            <div className="flex-1">
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_SUBJECT_CAP")}
              </div>
              <div className="flex gap-1 flex-wrap">
                {detailCourse?.categories && detailCourse?.categories.length ? (
                  detailCourse?.categories.map((it: any) => {
                    return (
                      <span
                        key={it.code}
                        className="text-14-20 lg:text-16-24 font-inter-400 text-gray-5c5c5c"
                      >
                        {it.name}
                      </span>
                    );
                  })
                ) : (
                  <div className="text-14-20 text-gray-5c5c5c font-inter-400">
                    -
                  </div>
                )}
              </div>
            </div>
            <div className="flex-1">
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_TOPIC_CAP")}
              </div>
              <div className="flex gap-1 flex-wrap">
                {detailCourse.subCategories &&
                  detailCourse.subCategories.length ? (
                  detailCourse.subCategories.map((it: any) => {
                    return <CustomItemComponent name={it.name} key={it.code} />;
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
            <div className="flex-1">
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_LEVEL")}
              </div>
              <div className="flex gap-1 flex-wrap">
                {detailCourse?.level ? (
                  <span className="text-14-20 lg:text-16-24 font-inter-400 text-gray-5c5c5c">
                    {COURSES_LEVEL.map(v => ({ ...v, label: t(v.label) })).find((e: any) => e.value == detailCourse?.level)?.label}
                  </span>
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
                {detailCourse.languages && detailCourse.languages.length ? (
                  detailCourse.languages.map((it: any) => {
                    return <CustomItemComponent name={it.name} key={it.code} />;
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
            <div className="flex-1">
              <CustomInputNumberComponent
                label={t("IDS_CLASS_DURATION")}
                attribute={"durationPerLessonInMinute"}
                dataAttribute={detailCourse?.durationPerLessonInMinute}
                setData={() => { }}
                data={detailCourse}
                setValidate={() => { }}
                validate={null}
                placeholder={"0"}
                // isRequired
                maxLength={6}
                rules={[
                  {
                    pattern: /^2[6-9]|[3-9][0-9]|[1-9][0-9]{2,}$/,
                    message: t("IDS_MINIMUM_25_MINUTES"),
                  },
                ]}
                suffix={
                  <div className="text-14-20 font-inter-700 text-black">
                    {t("IDS_MINUTES")}
                  </div>
                }
                disabled={true}
              />
            </div>
            <div className="flex-1 flex">
              <div className="w-[45%]">
                <CustomInputNumberComponent
                  label={t("IDS_AV_AGE")}
                  attribute={"minAge"}
                  dataAttribute={detailCourse?.minAge}
                  setData={() => { }}
                  data={detailCourse}
                  setValidate={() => { }}
                  validate={null}
                  placeholder={"Từ"}
                  hiddenMsgError
                  maxLength={3}
                  suffix={
                    <div className="text-14-20 font-inter-700 text-black">
                      {t("IDS_AGE")}
                    </div>
                  }
                  disabled={true}
                />
              </div>
              <div className="w-[10%] flex flex-col">
                <div>
                  <div className="flex flex-1 justify-center items-center pt-10 lg:pt-11">
                    <Image src={Line.src} alt={""} height={16} width={16} />
                  </div>
                </div>
              </div>
              <div className="w-[45%]">
                <CustomInputNumberComponent
                  label={t("IDS_AV_AGE")}
                  attribute={"maxAge"}
                  dataAttribute={detailCourse?.maxAge}
                  setData={() => { }}
                  data={detailCourse}
                  setValidate={() => { }}
                  validate={null}
                  placeholder={"Đến"}
                  hiddenMsgError
                  maxLength={3}
                  suffix={
                    <div className="text-14-20 font-inter-700 text-black">
                      {t("IDS_AGE")}
                    </div>
                  }
                  disabled={true}
                />
              </div>
            </div>
          </div>
        </div>
      </TitleComponent>
    </div>
  );
};
