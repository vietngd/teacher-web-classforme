import { AttachmentByGroupProps } from "@mfc/helpers/interfaces/chat";
import { useGetListAttachmentByGroup } from "@mfc/nobi-hooks/chat/useGetListAttachmentByGroup";
import { useEffect, useRef, useState } from "react";
import CloseIcon from "@mfc/assests/icons/ic_close_black.svg";
import Image from "next/image";
import FileImg from "@mfc/assests/images/chat/file_text.png"
import IcArrowLineDown from "@mfc/assests/icons/chat/ic_arrow_line_down.svg"
import IcFile from "@mfc/assests/icons/ic_file.svg"
import { renderDate } from "@mfc/helpers/utils/chat";
import moment from "moment";
import { convertFileSize, handleDownload } from "@mfc/helpers/utils/common";
import { useTranslations } from "next-intl";


interface Props {
  groupSelected: any;
  closeListAttachmentByGroup: Function;
}

const ListAttachment = ({ groupSelected, closeListAttachmentByGroup }: Props) => {
  const [requestGetListAttachmentByGroup] = useGetListAttachmentByGroup();
  const [listAttachment, setListAttachment] = useState<any>([]);
  const [isLoading, setLoading] = useState<boolean>(false);
  const [loadMore, setLoadMore] = useState<any>(null);
  const listRef: any = useRef(null);
  const t = useTranslations();

  const closeList = () => {
    closeListAttachmentByGroup();
    setListAttachment([]);
  };
  const getListAttachmentByGroupAsync = async (lastId?: number) => {
    let params: AttachmentByGroupProps = {
      groupId: groupSelected?.id,
      limit: 20,
      lastId
    }
    await requestGetListAttachmentByGroup(
      params,
      setLoading,
      (res: any) => {
        const length = res?.items?.length;
        setLoadMore(length === 20 ? res?.items[length - 1].id : null);
        setListAttachment([...listAttachment, ...res.items]);
      },
      () => {

      }
    )
  };
  useEffect(() => {
    getListAttachmentByGroupAsync();
  }, []);

  //------------load-more------------
  const handleScroll = () => {
    const container = listRef.current;
    if (container) {
      const scrollTop = container.scrollTop;
      const scrollHeight = container.scrollHeight;
      const clientHeight = container.clientHeight;

      if (scrollTop === (scrollHeight - clientHeight) && !isLoading) {
        // Load more data when scrolling to the top of the container
        if (loadMore) {
          getListAttachmentByGroupAsync(loadMore);
        }
      }

    }
  };

  useEffect(() => {
    const container = listRef.current;

    // Attach the handleScroll function to the scroll event of the container
    if (container) {
      container.addEventListener('scroll', handleScroll);
    }

    // Detach the event listener when the component is unmounted
    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
    };
  }, [isLoading, loadMore]); // Reattach the event listener when loading changes
  //------------load-more------------

  const isDifferentDates = (timestamp1: any, timestamp2: any) => {
    const date1 = moment.unix(timestamp1).startOf("day");
    const date2 = moment.unix(timestamp2).startOf("day");
    return !date1.isSame(date2);
  };

  const renderGroupDate = (timeStamp: number, formatInDay?: boolean) => {
    const messageDate = moment.unix(timeStamp);
    return messageDate.format("DD/MM/YYYY");
  };

  return (
    <div className="overflow-auto bg-white flex-1" ref={listRef}>
      <div className="hidden lg:flex justify-between items-center pt-4 pb-2 px-5 sticky top-0 z-50 bg-white">
        <div className="font-inter-700 text-16-24 text-primary ">{t("IDS_ALL_ATTACHMENTS")} </div>
        <Image src={CloseIcon?.src} alt="" width={24} height={24} onClick={closeList} className="cursor-pointer" />
      </div>
      <div className="pb-4 pt-4 lg:pt-2 px-5 ">
        {
          listAttachment && listAttachment.length ?
            listAttachment.map((it: any, idx: any) => {
              return (
                <div key={idx} className="">
                  {isDifferentDates(it?.createdAt, listAttachment?.[idx - 1]?.createdAt) && (
                    <div className="font-inter-500 text-14-20 text-black mb-2">{t("IDS_DATE")} {renderGroupDate(it?.createdAt)}</div>
                  )}
                  <div className="flex pb-[20px]">
                    <Image
                      src={FileImg.src}
                      alt="file"
                      width={48}
                      height={48}
                      className="w-[48px] h-[48px]"
                    />
                    <div className="flex-1 w-[150px]">
                      <div className="font-inter-500 text-16-24 text-gray-5c5c5c break-words ">{(it?.media?.name)}</div>
                      <div className="flex justify-between items-center">
                        <div className="font-inter-400 text-12-16 text-gray-1">
                          {convertFileSize(it?.media?.size || 0)}
                        </div>
                        <Image
                          src={IcArrowLineDown.src} alt="file" width={16} height={16}
                          className="cursor-pointer"
                          onClick={() => handleDownload(`${it?.media?.url}&response-content-disposition=attachment;filename=${it?.media?.name}`)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )
            })
            :
            <div className="m-auto mt-10">
              <Image src={IcFile.src} alt="file" width={48} height={48} className="m-auto" />
              <div className="text-14-20 font-inter-500 text-center mt-2">{t("IDS_NO_SHARED_FILES")} </div>
            </div>
        }
      </div>

    </div>
  );
};
export default ListAttachment;
