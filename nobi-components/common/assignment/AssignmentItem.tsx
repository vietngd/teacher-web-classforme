import ArrowLineDown from "@mfc/assests/icons/ArrowLineDown.svg";
import FileText from "@mfc/assests/icons/FileTextPurple.svg";
import TrashRed from "@mfc/assests/icons/TrashRed.svg";
import Image from "next/image";
import {useDownloadUrl} from "@mfc/nobi-hooks/my-courses/useDownloadUrl";
import {convertFileSize, handleDownload} from "@mfc/helpers/utils/common";
import clsx from "clsx";
import { useTranslations } from "next-intl";

const AssignmentItem = (
  {
    item,
    submitedFiles,
    setSubmitedFiles,
    downloadable = true,
    deleteable = true,
    setIsNew,
    isLastItem = false,
    uploadedFiles,
    setUploadedFiles,
  }: {
    item: any;
    uploadedFiles?: any[];
    setUploadedFiles: any;
    submitedFiles: any[];
    setSubmitedFiles: any;
    assignment: any;
    refetch: any;
    downloadable?: boolean;
    isSubmittedFile?: boolean;
    deleteable?: boolean;
    setIsNew: any;
    isLastItem: boolean;
  }) => {
  const [requestDownloadUrl] = useDownloadUrl();
  const t = useTranslations();
  const onDownloadUrl = async (url: string, fileName: string) => {
    requestDownloadUrl(
      url,
      (res: any) => {
        handleDownload(
          `${res?.downloadUrl}&response-content-disposition=attachment;filename=${fileName}`
        );
      },
      () => { }
    ).then((r) => { });
  };

  return (
    <div
      className={clsx("flex flex-row")}
    >
      <div className="flex flex-1 flex-row items-center gap-[10px] overflow-hidden">
        <Image
          src={FileText.src}
          alt=""
          width={48}
          height={48}
          className={"w-[24px] h-[24px] md:w-[48px] md:h-[48px]"}
        />
        <div className="flex flex-1 flex-col overflow-hidden">
          <p className="font-inter-500 text-12-16 md:text-16-24 text-gray-5c5c5c one-line-text">
            {item?.name}
          </p>
          <p className="font-inter-400 text-10-16 md:text-12-16 text-gray-1">
            {convertFileSize(item?.fileSize || 0)}
          </p>
        </div>
      </div>
      <div className="flex gap-1">
        {downloadable && (
          <div
            onClick={() => {
              onDownloadUrl(item?.url, item?.name).then((r) => { });
            }}
            className="p-2 md:p-4 cursor-pointer"
          >
            <Image
              src={ArrowLineDown.src}
              width={24}
              height={24}
              alt=""
              className={"w-[16px] h-[16px] md:w-[24px] md:h-[24px]"}
            />
          </div>
        )}
        {deleteable && (
          <div
            onClick={() => {
              setSubmitedFiles(
                submitedFiles?.filter((i: any) => i.url !== item.url)
              );
              setUploadedFiles(
                uploadedFiles?.filter((i: any) => i.url !== item.url)
              );
              setIsNew(false);
            }}
            className="p-2 md:p-4 cursor-pointer"
          >
            <Image
              src={TrashRed.src}
              width={24}
              height={24}
              alt=""
              className={"w-[16px] h-[16px] md:w-[24px] md:h-[24px]"}
            />
          </div>
        )}
      </div>
    </div>
  );
};
export default AssignmentItem;
