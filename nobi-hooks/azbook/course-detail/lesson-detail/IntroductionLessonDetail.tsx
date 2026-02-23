import {
  IcArrowDown,
  IcDownloadSimple,
  IconDownload,
} from "@mfc/components/common/Icons";
import {
  getMaterialDetail,
  getMaterialDownload,
} from "@mfc/helpers/api/course";
import { isEmpty } from "@mfc/helpers/utils/common";
import FilesPreview from "@mfc/nobi-components/my-courses/courses-detail/lesson/FilesPreview";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  CircularProgress,
  Switch,
} from "@mui/material";
import { useTranslations } from "next-intl";
import { memo, useEffect, useState } from "react";
import FilesPreviewV2 from "./FilesPreviewV2";

export const IntroductionLessonDetail = (props: any) => {
  const { courseDetail } = props;
  const t = useTranslations();
  const [showAll, setShowAll] = useState(false);
  const [expandedItems, setExpandedItems] = useState<number[]>([0]);
  const [lessonDetailSelected, setLessonDetailSelected] = useState<any>({});

  useEffect(() => {
    if (courseDetail?.contents?.length) {
      setLessonDetailSelected(courseDetail?.contents[0]);
    }
  }, [courseDetail]);

  return (
    <div className="bg-white p-4 rounded-lg flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <div className="text-24-32 font-inter-700">{courseDetail?.title}</div>
        <div
          className="text-16-24  font-inter-500 text-black"
          dangerouslySetInnerHTML={{ __html: courseDetail?.description }}
        ></div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-end gap-2">
            <div className="text-16-24 font-inter-500 text-[#252EAE]">
              Hiển thị tất cả nội dung buổi học
            </div>
            <Switch
              size="small"
              checked={showAll}
              onChange={(e) => setShowAll(e.target.checked)}
            />
          </div>
          <div className="flex items-stretch gap-4">
            <div className="w-6  flex items-center justify-center">
              <div className="border-l border-dashed border-[#D1D1D1] h-full border-spacing-6"></div>
            </div>
            <div className="flex flex-col flex-1 gap-[64px] pt-10 pb-6">
              {courseDetail?.contents?.map((item: any, idx: number) => (
                <div key={idx} className="relative">
                  <div className="hidden md:flex items-center gap-4 absolute top-[-40px] left-[-40px]">
                    <div
                      className={`w-6 h-6 rounded-full  border-[7px] bg-white ${
                        expandedItems.includes(idx) || showAll
                          ? "border-[#4D67FF]"
                          : "border-[#C2D7FF]"
                      }`}
                    ></div>
                    <div className="text-14-20 font-inter-500 text-[#059341] py-[2px] px-[8px] rounded bg-[#DFF6E4]">
                      {item?.durationInMinutes} phút
                    </div>
                  </div>
                  <Accordion
                    expanded={showAll || expandedItems.includes(idx)}
                    onChange={(_, isExpanded) => {
                      if (!showAll) {
                        if (isExpanded) {
                          setExpandedItems([...expandedItems, idx]);
                        } else {
                          setExpandedItems(
                            expandedItems.filter((item) => item !== idx)
                          );
                        }
                      }
                    }}
                    sx={{
                      boxShadow: "2px 2px 10px 0px #00000040",
                      backgroundColor: "white",
                      borderRadius: "8px",
                      border: "1px solid #C2D7FF",
                      "&::before": {
                        height: "0px !important",
                      },
                      "&.Mui-expanded": {
                        margin: "0px !important",
                      },
                      "&:first-of-type": {
                        borderRadius: "8px !important",
                      },
                      "&:last-of-type": {
                        borderRadius: "8px !important",
                      },
                    }}
                  >
                    <AccordionSummary
                      sx={{
                        "& .MuiAccordionSummary-content": {
                          margin: "16px 0px !important",
                        },
                        "&.Mui-expanded": {
                          borderBottom: "1px solid #F5F5F5",
                        },
                      }}
                    >
                      <div className="flex justify-between  items-center w-full">
                        <div className="font-inter-700 text-18-24">
                          {item.name}
                        </div>
                        <div className="text-[#454545] font-inter-400 text-12-16">
                          Thời lượng: {item?.durationInMinutes} phút
                        </div>
                      </div>
                    </AccordionSummary>
                    <AccordionDetails sx={{ border: "none" }}>
                      <div className="flex flex-col gap-2">
                        <div>
                          <div className="font-inter-500 text-16-24">
                            Mô tả:
                          </div>
                          <div
                            className="text-14-20"
                            dangerouslySetInnerHTML={{
                              __html: item.description,
                            }}
                          ></div>
                        </div>
                        {!isEmpty(item?.detailFiles) && (
                          <div className="flex items-center flex-wrap gap-2">
                            {item?.detailFiles?.map(
                              (file: any, fileIdx: number) => (
                                <button className="text-[#252EAE] text-14-20 hover:underline flex items-center gap-2 bg-[#ECF3FF] py-[2px] px-[8px] ">
                                  {file?.name} <IcArrowDown />
                                </button>
                              )
                            )}
                          </div>
                        )}
                        {item?.detailFiles?.length > 0 && (
                          <FilesPreviewV2
                            title={item?.name}
                            btnTitle={t("IDS_PREVIEW_LECTURE")}
                            files={item?.detailFiles}
                          >
                            <div className="flex justify-end gap-2">
                              <button className="text-14-20 font-inter-500 text-[#252EAE]">
                                Xem trước
                              </button>
                            </div>
                          </FilesPreviewV2>
                        )}
                      </div>
                    </AccordionDetails>
                  </Accordion>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const AssignmentLessonDetail = (props: any) => {
  const { courseDetail } = props;
  const t = useTranslations();
  return (
    <div className="bg-white p-4 rounded-lg flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <div className="text-24-32 font-inter-700">{courseDetail?.title}</div>
        <div
          className="text-16-24  font-inter-500 text-black"
          dangerouslySetInnerHTML={{ __html: courseDetail?.question }}
        ></div>
        {!isEmpty(courseDetail?.detailFiles) && (
          <div className="flex items-center flex-wrap gap-2">
            {courseDetail?.detailFiles?.map((file: any, fileIdx: number) => (
              <button className="text-[#252EAE] text-14-20 hover:underline flex items-center gap-2 bg-[#ECF3FF] py-[2px] px-[8px] ">
                {file?.name} <IcArrowDown />
              </button>
            ))}
          </div>
        )}
        <FilesPreviewV2
          title={courseDetail?.title}
          btnTitle={t("IDS_PREVIEW_LECTURE")}
          files={courseDetail?.detailFiles}
        >
          <div className="flex justify-end gap-2">
            <button className="text-14-20 font-inter-500 text-[#252EAE]">
              Xem trước
            </button>
          </div>
        </FilesPreviewV2>
      </div>
    </div>
  );
};
