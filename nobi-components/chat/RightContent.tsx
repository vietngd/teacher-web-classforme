import IcStar from "@mfc/assests/icons/chat/ic_star.svg";
import IcMegaPhone from "@mfc/assests/icons/chat/ic_mega_phone.svg";
import IcMegaPhoneActive from "@mfc/assests/icons/chat/ic_mega_phone_blue.svg";
import { Lesson, Teacher } from "@mfc/helpers/interfaces/chat";
import ClassInformation from "@mfc/nobi-components/chat/ClassInformation";
import { useGetListLesson } from "@mfc/nobi-hooks/chat/useGetListLesson";
import Image from "next/image";
import { useEffect, useState } from "react";
import ListAttachment from "./ListAttachment";
import IcFolder from "@mfc/assests/icons/chat/ic_folder_right_menu.svg";
import IcFolderActive from "@mfc/assests/icons/chat/ic_folder_blue.svg";
import IcInfo from "@mfc/assests/icons/chat/ic_info.svg";
import IcArrowLeft from "@mfc/assests/icons/chat/ic_arrow_left.svg";
import { GROUP_TYPES } from "@mfc/helpers/constants/constants";
import { useAppSelector } from "@mfc/redux/hooks";
import { useRouter } from "next/router";
import clsx from "clsx";
import { useTranslations } from "next-intl";

interface Props {
  isListAttachment: boolean;
  groupSelected: any;
  closeListAttachmentByGroup: Function;
  hiddenGroupChat: boolean;
  onStepMessageMobile: Function;
  stepRightContent: any;
}

const RightContent = (
  {
    isListAttachment,
    groupSelected,
    closeListAttachmentByGroup,
    hiddenGroupChat,
    onStepMessageMobile,
    stepRightContent
  }: Props) => {
  const router = useRouter()
  const t = useTranslations();
  const [requestListLesson] = useGetListLesson();
  const [listLesson, setListLesson] = useState<Array<Lesson>>([]);
  const { profile, users } = useAppSelector((state) => state.common);

  const member = (groupSelected?.members ?? []).find((member: any) => member?.refId !== profile?.uai);
  const userDetail = (users ?? []).find((v: any) => v.id === member?.refId);

  const getListLesson = async () => {
    await requestListLesson(
      groupSelected.refId,
      (res: any) => {
        setListLesson(res.lessons || []);
      },
      (error: any) => {
        setListLesson([]);
      }
    ).then((r) => {
    });
  }

  useEffect(() => {
    if (groupSelected.refId) {
      getListLesson().then(r => {
      });
    } else {
      setListLesson([]);
    }
  }, [groupSelected]);

  return (
    <div className={`flex flex-col  w-full lg:w-[334px] h-full overflow-hidden ${(hiddenGroupChat) ? "mobile-none" : ""}`}>
      <div className="lg:hidden">
        <div className="flex flex-row justify-between px-3 py-3 border-b border-b-Neutral-Gray-4">
          <div className="flex gap-2 cursor-pointer" onClick={() => onStepMessageMobile(null)}>
            <Image src={IcArrowLeft.src} alt="" width={24} height={24} />
            <p className="text-16-24 m-auto font-inter-700 text-blueBorder">{t("IDS_DETAILS")} </p>
          </div>
        </div>
        <div className="flex flex-row mx-5 mt-4 rounded border border-blueBorder">
          <div
            className={`${stepRightContent == 1 ? 'bg-[#ECF3FF]' : ''} flex cursor-pointer flex-row flex-1 justify-center items-center px-3 py-1 rounded-l`}
            onClick={() => onStepMessageMobile(1)}
          >
            <Image src={stepRightContent == 1 ? IcMegaPhoneActive.src : IcMegaPhone.src} alt="" width={16} height={16} className="mr-2" />
            <span className="text-14-20 font-inter-400">{t("IDS_REVIEW")}</span>
          </div>
          <div
            className={`${stepRightContent == 2 ? 'bg-[#ECF3FF]' : ''} flex cursor-pointer flex-row flex-1 justify-center items-center px-3 py-1 rounded-r`}
            onClick={() => onStepMessageMobile(2)}
          >
            <Image src={stepRightContent == 2 ? IcFolderActive.src : IcFolder.src} alt="" width={16} height={16} className="mr-2" />
            <span className="text-14-20 font-inter-400">{t("IDS_ATTACHMENTS")}</span>
          </div>
        </div>
      </div>

      {isListAttachment && stepRightContent == 2 ? (
        <div className="flex flex-1 flex-col overflow-hidden h-full mx-5 mb-5 mt-4 lg:mt-0 lg:mx-0 lg:mb-0 rounded-lg lg:rounded-none">
          <ListAttachment
            groupSelected={groupSelected}
            closeListAttachmentByGroup={closeListAttachmentByGroup}
          />
        </div>

      ) : (
        <div className="overflow-hidden h-full flex flex-col">
          <div className="flex flex-row justify-start items-center mx-5 lg:px-5 lg:mx-0 pt-4 pb-2 border-b border-b-Neutral-Gray-4 h-[48px]">
            <span
              className={clsx(
                "text-14-20 lg:text-16-24 text-primary font-inter-700 mr-6 line-clamp-1 flex-1",
                groupSelected?.type === GROUP_TYPES.ROOM && "cursor-pointer"
              )}
              onClick={() => {
                if (groupSelected?.type === GROUP_TYPES.ROOM) {
                  let _refId = groupSelected?.refId?.replace("CL", "");
                  router.push({ pathname: `/account/my-courses/${_refId}` });
                }
              }}
            >
              {groupSelected?.type === GROUP_TYPES.ROOM ? groupSelected.name : (userDetail?.name || groupSelected.name)}
            </span>
            {/*<div className="flex flex-row items-center">*/}
            {/*  <Image src={IcStar.src} alt="" width={14} height={14} />*/}
            {/*  <span className="text-14-20 text-orange font-inter-700 mx-1">*/}
            {/*    4.8*/}
            {/*  </span>*/}
            {/*  <span className="text-14-20 text-gray5C font-inter-400">*/}
            {/*    (12 đánh giá)*/}
            {/*  </span>*/}
            {/*</div>*/}
          </div>
          {listLesson && listLesson.length ? (
            <div className="flex flex-1 flex-col p-5 overflow-y-auto hidden-scroll-bar gap-4">
              {listLesson.filter(
                (item: Lesson) => item.classStatus == "IN_PROGRESS"
              ).length ? (
                <div>
                  <div className="text-18-24 text-[#FD7D9E] font-inter-700 mb-2">
                    {t("IDS_ONGOING_COURSE")}
                  </div>
                  <div className="flex flex-col space-y-4">
                    {listLesson
                      .filter(
                        (item: Lesson) => item.classStatus == "IN_PROGRESS"
                      )
                      .map((item: Lesson, index: number) => {
                        return (
                          <ClassInformation
                            key={index}
                            isFinished={false}
                            data={item}
                            groupSelected={groupSelected}
                            onReloadRightPanel={() => {
                              getListLesson().then(r => {
                              });
                            }}
                          />
                        );
                      })}
                  </div>
                </div>
              ) : null}
              {listLesson.filter(
                (item: Lesson) =>
                  item.classStatus == "ENDED" || item.classStatus == "FINISHED"
              ).length ? (
                <div>
                  <div className="text-18-24 text-[#FD7D9E] font-inter-700 mb-2">
                  {t("IDS_COMPLETED_COURSE")}
                  </div>
                  <div className="flex flex-col space-y-4">
                    {listLesson
                      .filter(
                        (item: Lesson) =>
                          item.classStatus == "ENDED" ||
                          item.classStatus == "FINISHED"
                      )
                      .map((item: Lesson, index: number) => {
                        return (
                          <ClassInformation
                            key={index}
                            isFinished={true}
                            data={item}
                            groupSelected={groupSelected}
                            onReloadRightPanel={() => {
                              getListLesson().then(r => {
                              });
                            }}
                          />
                        );
                      })}
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default RightContent;
