import Image from "next/image";
import TitleComponent from "../TitleComponent";
import UserDefaultImg from "@mfc/assests/images/user_default.svg";
import CustomItemComponent from "../CustomItemComponent";
import { useAppSelector } from "@mfc/redux/hooks";
import { Avatar } from "@mui/material";
import React from "react";
import { handleDownload, isEmpty } from "@mfc/helpers/utils/common";
import { useTranslations } from "next-intl";
import dayjs from "dayjs";
import { useDownloadUrl } from "@mfc/nobi-hooks/my-courses/useDownloadUrl";
import IcArrowLineDownBlue from "@mfc/assests/icons/IcArrowLineDownBlue.svg";

interface Props {
  detailProfile: any;
  isCollapse?: boolean;
  noPaddingTop?: boolean;
  listCurrentWorks?: Array<any>;
  listTeachingLevels?: Array<any>;
}

const ViewInfomationComponent = (props: Props) => {
  const {
    detailProfile,
    isCollapse = true,
    noPaddingTop = false,
    listTeachingLevels = [],
    listCurrentWorks = [],
  } = props;
  const { profile } = useAppSelector((state) => state.common);
  const t = useTranslations();
  const renderAvatar = () => {
    if (detailProfile.avatar) {
      return (
        <Image
          src={detailProfile.avatar}
          alt="user"
          className="w-[220px] h-[220px] object-cover rounded-xl"
          width={220}
          height={220}
        />
      );
    }
    if (profile?.avatar) {
      return (
        <Image
          src={profile?.avatar}
          alt="user"
          className="w-[220px] h-[220px] object-cover rounded-xl"
          width={220}
          height={220}
        />
      );
    }
    return (
      <Avatar
        sx={{ width: 220, height: 220 }}
        className="uppercase text-64-64 font-inter-700 w-[220px] h-[220px] object-cover rounded-xl bg-primary"
      >
        {profile?.name?.substring(0, 1)}
      </Avatar>
    );
  };
  const renderWorkplaceInfo = () => {
    if (!detailProfile?.currentWork) return null;

    switch (detailProfile.currentWork) {
      case "STUDENT": // Sinh viên
        return (
          <>
            <div>
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_MAJOR")}
              </div>
              <div className="text-14-20 lg:text-16-24 text-gray-5c5c5c font-inter-400">
                {detailProfile?.major || "-"}
              </div>
            </div>
            <div>
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_SCHOOL_STUDENT")}
              </div>
              <div className="text-14-20 lg:text-16-24 text-gray-5c5c5c font-inter-400">
                {detailProfile?.school || "-"}
              </div>
            </div>
          </>
        );

      case "TEACHER": // Giáo viên
        return (
          <div>
            <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
              {t("IDS_ENTER_CURRENT_WORK")}
            </div>
            <div className="text-14-20 lg:text-16-24 text-gray-5c5c5c font-inter-400">
              {detailProfile?.workplace || "-"}
            </div>
          </div>
        );

      case "OTHER": // Hoạt động tự do
        return null;

      default:
        return null;
    }
  };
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
    <div
      className={`${
        noPaddingTop ? "" : "pt-4 lg:pt-5"
      } pb-4 lg:pb-5 border-b border-gray-1D`}
    >
      <TitleComponent
        isCollapse={isCollapse}
        title={`1. ${t("IDS_GENERAL_INFO")}`}
      >
        <div className="flex flex-col gap-4 lg:gap-5">
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-10">
            <div>
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_AVATAR")}
              </div>
              {renderAvatar()}
            </div>
            <div className="flex-1 flex flex-col gap-4 lg:gap-5">
              <div>
                <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                  {t("IDS_FULL_NAME")}
                </div>
                <div className="text-14-20 lg:text-16-24 text-gray-5c5c5c font-inter-400">
                  {detailProfile?.name || profile?.name || "-"}
                </div>
              </div>
              <div>
                <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                  {t("IDS_DATE_OF_BIRTH")}
                </div>
                <div className="text-14-20 lg:text-16-24 text-gray-5c5c5c font-inter-400">
                  {detailProfile?.birthDate
                    ? dayjs(detailProfile?.birthDate).format("DD/MM/YYYY")
                    : "-"}
                </div>
              </div>
              <div>
                <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                  {t("IDS_PHONE_NUMBER")}
                </div>
                <div className="text-14-20 lg:text-16-24 text-gray-5c5c5c font-inter-400">
                  {detailProfile?.phone || "-"}
                </div>
              </div>
              <div>
                <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                  {t("IDS_EMAIL")}
                </div>
                <div className="text-14-20 lg:text-16-24 text-gray-5c5c5c font-inter-400">
                  {detailProfile?.email || "-"}
                </div>
              </div>
            </div>
          </div>

          {/* <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
            <div className="flex-1">
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                Môn học
              </div>
              <div className="flex gap-1 flex-wrap">
                {detailProfile.categories && detailProfile.categories.length ? (
                  detailProfile.categories.map((it: any) => {
                    return <CustomItemComponent name={it.name} key={it.code} />;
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
                Chủ đề
              </div>
              <div className="flex gap-1 flex-wrap">
                {detailProfile.subCategories &&
                  detailProfile.subCategories.length ? (
                  detailProfile.subCategories.map((it: any) => {
                    return <CustomItemComponent name={it.name} key={it.code} />;
                  })
                ) : (
                  <div className="text-14-20 text-gray-5c5c5c font-inter-400">
                    -
                  </div>
                )}
              </div>
            </div>
          </div> */}
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
            <div className="flex-1">
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_CURRENT_POSITION")}
              </div>
              <div className="flex gap-1 flex-wrap">
                {detailProfile.currentWork ? (
                  <div className="text-14-20 lg:text-16-24 text-gray-5c5c5c font-inter-400">
                    {
                      listCurrentWorks?.find(
                        (el) => el.value == detailProfile.currentWork
                      )?.title
                    }
                  </div>
                ) : (
                  <div className="text-14-20 text-gray-5c5c5c font-inter-400">
                    -
                  </div>
                )}
              </div>
            </div>
          </div>
          {renderWorkplaceInfo()}
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
            <div className="flex-1">
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_DEGREE_CERTIFICATE")}
              </div>
              <div className="flex gap-1 flex-wrap">
                {detailProfile.degreeDescription ? (
                  <CustomItemComponent
                    name={detailProfile.degreeDescription?.name}
                    key={detailProfile.degreeDescription?.id}
                  />
                ) : (
                  <div className="text-14-20 text-gray-5c5c5c font-inter-400">
                    -
                  </div>
                )}
              </div>
              <div className="pt-2">
                <div className="flex flex-col gap-2">
                  {detailProfile.degrees && detailProfile.degrees.length ? (
                    detailProfile.degrees.map((it: any, idx: any) => {
                      return (
                        <div className="flex" key={idx}>
                          <div
                            key={idx}
                            className="cursor-pointer overflow-hidden flex gap-1 px-1 py-0.5 rounded bg-blue-100 text-14-20 font-inter-500 text-primary"
                            onClick={() => {
                              onDownloadUrl(it?.url, it.fileName).then(
                                (r) => {}
                              );
                            }}
                          >
                            <div className="one-line-text">{it.fileName}</div>
                            <div className="m-auto">
                              <Image
                                src={IcArrowLineDownBlue.src}
                                alt="ic-close"
                                className="cursor-pointer"
                                width={16}
                                height={16}
                              />
                            </div>
                          </div>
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
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
            <div className="flex-1">
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_CERTIFICATE_DESCRIPTION")}
              </div>
              <div className="flex gap-1 flex-wrap">
                {detailProfile?.certificateDescription || "-"}
              </div>
            </div>
          </div>
          <div className="pt-2">
            <div className="flex flex-col gap-2">
              {detailProfile.certificates && detailProfile.certificates.length ? (
                detailProfile.certificates.map((it: any, idx: any) => {
                  return (
                    <div className="flex" key={idx}>
                      <div
                        key={idx}
                        className="cursor-pointer overflow-hidden flex gap-1 px-1 py-0.5 rounded bg-blue-100 text-14-20 font-inter-500 text-primary"
                        onClick={() => {
                          onDownloadUrl(it?.url, it.fileName).then((r) => {});
                        }}
                      >
                        <div className="one-line-text">{it.fileName}</div>
                        <div className="m-auto">
                          <Image
                            src={IcArrowLineDownBlue.src}
                            alt="ic-close"
                            className="cursor-pointer"
                            width={16}
                            height={16}
                          />
                        </div>
                      </div>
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
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
            <div className="flex-1">
              <div className="text-14-20 lg:text-16-24 font-inter-500 pb-2">
                {t("IDS_SHORT_INTRO_TEACHER")}
              </div>
              <div className="text-14-20 lg:text-16-24 text-gray-5c5c5c font-inter-400">
                {detailProfile?.headline || "-"}
              </div>
            </div>
          </div>
        </div>
      </TitleComponent>
    </div>
  );
};

export default ViewInfomationComponent;
