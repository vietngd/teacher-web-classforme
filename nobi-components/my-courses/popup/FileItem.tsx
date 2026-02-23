import Image from "next/image";
import FileText from "@mfc/assests/icons/FileText.svg";
import DowloadFile from "@mfc/assests/icons/ArrowLineDown.svg";
import DeleteFile from "@mfc/assests/icons/TrashRed.svg";
import { MaterialItem } from "@mfc/helpers/interfaces/my-courses";
import { convertFileSize, handleDownload } from "@mfc/helpers/utils/common";
import { useDownloadUrl } from "@mfc/nobi-hooks/my-courses/useDownloadUrl";
import clsx from "clsx";

interface Props {
  fileData: MaterialItem;
  canDelete?: boolean;
  isLastItem: boolean;
}

const FileItem = ({
  fileData,
  canDelete = false,
  isLastItem = false,
}: Props) => {
  const [requestDownloadUrl] = useDownloadUrl();
  const onDownloadUrl = async (url: string, fileName: string) => {
    requestDownloadUrl(
      url,
      (res: any) => {
        handleDownload(
          `${res?.downloadUrl}&response-content-disposition=attachment;filename=${fileName}`
        );
      },
      () => {
      }
    ).then((r) => {
    });
  };

  return (
    <div
      className={clsx("flex flex-row")}
    >
      <div>
        <Image
          src={FileText.src}
          alt={""}
          width={48}
          height={48}
          className={"w-[24px] h-[24px] md:w-[48px] md:h-[48px]"}
        />
      </div>
      <div className="flex flex-col flex-1 pl-1 md:pl-[10px]">
        <div className="text-12-16 md:text-16-24 text-gray-5c5c5c font-inter-500 line-clamp-1 md:pb-1">
          {fileData.name || ""}
        </div>
        <div className="text-10-14 md:text-12-16 text-gray-1 font-inter-400">
          {fileData.fileSize ? convertFileSize(fileData?.fileSize || 0) : ""}
        </div>
      </div>
      <div className="flex items-center">
        <div className={"w-[24px] h-[24px] md:w-[40px] md:h-[40px] flex justify-center items-center"}>
          <Image
            src={DowloadFile.src}
            alt={""}
            width={24}
            height={24}
            className="cursor-pointer w-[16px] h-[16px] md:w-[24px] md:h-[24px]"
            onClick={() => onDownloadUrl(fileData.url, fileData.name)}
          />
        </div>
        {canDelete ? (
          <div className={"w-[24px] h-[24px] md:w-[40px] md:h-[40px] flex justify-center items-center"}>
            <Image
              src={DeleteFile.src}
              alt={""}
              width={24}
              height={24}
              className={
                "cursor-pointer w-[16px] h-[16px] md:w-[24px] md:h-[24px]"
              }
            />
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default FileItem;
