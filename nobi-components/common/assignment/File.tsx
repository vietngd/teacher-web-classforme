import { default as FileTextPrimary } from "@mfc/assests/icons/FileTextPrimary.svg";
import Image from "next/image";
import TrashRed from "@mfc/assests/icons/TrashRed.svg";
import ArrowLineDown from "@mfc/assests/icons/ArrowLineDown.svg";
import { convertFileSize, handleDownload } from "@mfc/helpers/utils/common";
import { useDownloadUrl } from "@mfc/nobi-hooks/my-courses/useDownloadUrl";

interface FileProps {
  item: any;
  setUploadedFiles?: Function;
  uploadedFiles?: any;
  deleteEnable?: boolean;
  downloadEnable?: boolean;
  submittedFiles?: any;
  setSubmittedFiles?: Function;
  isFirstItem?: boolean;
  isLastItem?: boolean;
}
const File = ({
  item,
  setUploadedFiles,
  uploadedFiles,
  deleteEnable = false,
  downloadEnable = false,
  submittedFiles,
  setSubmittedFiles,
  isFirstItem = false,
  isLastItem = false,
}: FileProps) => {
  const [requestDownloadUrl] = useDownloadUrl();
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
  let fileClassName = `p-2 bg-blue-100 items-center gap-2 flex border border-blue-200 `;
  return (
    <div className="">
      <div
        style={{
          borderTopLeftRadius: isFirstItem ? "4px" : "0px",
          borderTopRightRadius: isFirstItem ? "4px" : "0px",
          borderBottomLeftRadius: isLastItem ? "4px" : "0px",
          borderBottomRightRadius: isLastItem ? "4px" : "0px",
          borderBottom: isLastItem ? "1px solid #C2D7FF" : "0px",
        }}
        className={fileClassName}
      >
        <Image
          src={FileTextPrimary.src}
          width={48}
          height={48}
          alt=""
          className={"w-[20px] h-[20px] md:w-[48px] md:h-[48px]"}
        />
        <div className="flex flex-col gap-1 flex-1 overflow-hidden">
          <p className="font-inter-500 text-12-16 md:text-16-24 one-line-text">
            {item?.name}
          </p>
          <p className="font-inter-400 text-10-16 md:text-12-16 text-gray-1">
            {convertFileSize(item?.fileSize || 0)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {downloadEnable && (
            <Image
              className="cursor-pointer w-[16px] h-[16px] md:w-[24px] md:h-[24px]"
              onClick={(e) => onDownloadUrl(item.url, item?.name)}
              src={ArrowLineDown.src}
              width={24}
              height={24}
              alt=""
            />
          )}
          {deleteEnable && (
            <Image
              className="cursor-pointer w-[16px] h-[16px] md:w-[24px] md:h-[24px]"
              onClick={(e) => {
                setUploadedFiles &&
                  setUploadedFiles(
                    uploadedFiles?.filter((i: any) => i.url !== item.url)
                  );
                setSubmittedFiles &&
                  setSubmittedFiles(
                    submittedFiles?.filter((i: any) => i.url !== item.url)
                  );
              }}
              src={TrashRed.src}
              width={24}
              height={24}
              alt=""
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default File;
