import IcBirdError from "@mfc/assests/images/BirdCry.svg";
import ClockIcon from "@mfc/assests/icons/Clock.svg";
import DiscountIcon from "@mfc/assests/icons/notification/ic_discount.svg";
import {
  getListNotifications,
  markReadNotification,
} from "@mfc/helpers/api/notification";
import useWindowDimensions from "@mfc/helpers/hooks/useWindowDimensions";
import { applyFormatting, isEmpty } from "@mfc/helpers/utils/common";
import { Paper } from "@mui/material";
import clsx from "clsx";
import moment from "moment";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useEffect, useRef, useState } from "react";
import BasicButton from "../common/BasicButton";
import Loading from "../common/Loading";
import { NOTI_LIST } from "@mfc/helpers/constants/constants";
import { useTranslations } from "next-intl";
interface PageProps {
  unreadCount?: number;
  open?: boolean;
  handleClose?: any;
}

const ListNotification = ({ unreadCount, open, handleClose }: PageProps) => {
  const t = useTranslations();
  const router = useRouter();
  const { type } = router.query;
  const [data, setData] = useState<Array<any>>([]);
  const [previousLength, setPreviousLength] = useState(0);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const windowDimensions = useWindowDimensions();
  const isMobile = windowDimensions.width < 768;
  const containerRef = useRef<any>();
  const id = open ? "simple-popper" : undefined;

  const getNotificationData = async (lastItem?: number | null) => {
    try {
      setLoading(true);
      const response = await getListNotifications({
        lastItem: lastItem || null,
        size: 10,
      });
      if (response?.data?.data) {
        setPreviousLength(response?.data?.data?.total || 0);
        setData([...data, ...response?.data?.data?.items]);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const getNewNotification = async () => {
    try {
      const response = await getListNotifications({
        lastItem: null,
        size: 1,
      });
      if (response?.data?.data) {
        setPreviousLength(response?.data?.data?.total || 0);
        setData([response?.data?.data?.items?.[0], ...data]);
      }
    } catch (error) { }
  };

  const convertTime = (time: any) => {
    if (typeof time === "string") {
      const date = moment(time);
      return date.format("HH:mm, DD/MM/YYYY");
    }
    return "";
  };

  const gotoDetailNotification = (item: any) => {
    try {
      markReadNotification({ id: item?.id });
    } catch (error) {
    } finally {
      if (item?.openDetail) router.push(`/notification/${item?.id}`);
      else if (item.url) router.push(item?.url);
      if (handleClose) handleClose();
    }
  };

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
    getNotificationData(
      moment(data?.[data?.length - 1]?.publishedAt).valueOf()
    );
  };

  const getImgLink = (cate: string | null, type: string) => {
    if (isEmpty(cate)) {
      return type == "img" ? DiscountIcon?.src : t("IDS_NOTIFICATION");
    }
    const result = NOTI_LIST?.find((el) => el.value == cate);
    return type == "img" ? result?.icon?.src : t(`${result?.name}`);
  };

  useEffect(() => {
    getNotificationData();
  }, []);

  useEffect(() => {
    // get new notification when modal is open or in mobile view
    if (unreadCount && (open || (type === "notification" && isMobile))) {
      getNewNotification();
    }
  }, [unreadCount]);

  const renderContent = () => {
    return !isEmpty(data)
      ? data?.map((item: any, index: number) => (
        <div
          key={index}
          className={clsx(
            "flex items-start gap-2 md:gap-[12px] hover:bg-[#EEFCFF] p-1 md:p-2 cursor-pointer rounded-[0px] md:rounded-2xl"
          )}
          onClick={() => gotoDetailNotification(item)}
        >
          <Image
            className="rounded-full min-w-[40px] w-[40px] h-[40px] md:min-w-[62px] md:w-[40px] md:h-[62px] object-cover"
            src={getImgLink(item?.category, "img")}
            width={62}
            height={62}
            alt=""
          />
          <div className="flex justify-between items-center gap-2 md:gap-3 flex-1">
            <div className="flex flex-col gap-[6px] flex-1">
              <div className="flex gap-1 items-center">
                <p
                  title={item?.title}
                  className="line-clamp-1 text-14-20 font-inter-500 text-primary"
                >
                  {item?.title}
                </p>
              </div>
              <p
                className="line-clamp-4 text-12-16 font-inter-400 break-word custom-notice-text"
                title={item?.content}
                dangerouslySetInnerHTML={{
                  __html: applyFormatting(
                    item?.content,
                    item?.highlightMarks
                  ),
                }}
              />
              <div className="flex items-center gap-[4px]">
                <img
                  src={ClockIcon.src}
                  width={20}
                  height={20}
                  alt="time icon"
                  className="w-4 h-4 md:w-5 md:h-5"
                />
                <p className="text-10-16 md:text-12-16 text-[#888888] font-inter-400">
                  {convertTime(item?.publishedAt)}
                </p>
              </div>
              <div>
                <div className="font-inter-400 text-primary text-12-16 bg-[#DDE9FF] rounded-full py-[3px] px-2 inline-block">
                  {getImgLink(item?.category, "name")}
                </div>
              </div>
            </div>
            {!item?.isRead && (
              <div className="rounded-full w-2 h-2 bg-primary"></div>
            )}
          </div>
        </div>
      ))
      : !loading && (
        <div className="w-full flex flex-col items-center h-[460px] py-[40px] justify-center">
          <img src={IcBirdError.src} alt="empty" width={120} height={122} />
          <p className="text-16-24 font-inter-400 mt-6">
            {t("IDS_NO_NOTIFICATIONS")}
          </p>
        </div>
      );
  };

  return type === "notification" && isMobile ? (
    <div className="block md:hidden w-full h-full overflow-hidden">
      <div className="flex items-center justify-center">
        <Image src={IcBirdError.src} alt="" width={98} height={96} />
      </div>
      <div>
        <div>
          <p className="text-24-28 font-bold text-blue-46557F pl-[41px] py-[12px]">
            {t("IDS_NOTIFICATION")}
          </p>
        </div>
        <div className="overflow-scroll max-h-[calc(100vh_-_150px)]">
          {renderContent()}
          {loading && <Loading />}
          {previousLength < data.length && !loading && (
            <BasicButton
              variant="contained"
              color="main"
              size="md"
              onClick={handleClick}
              classes="my-[16px] mx-auto"
            >
              {t("IDS_VIEW_MORE")}
            </BasicButton>
          )}
        </div>
      </div>
    </div>
  ) : (
    <Paper
      sx={{
        p: 2,
      }}
    >
      <div>
        <div className="text-14-20 md:text-20-28 font-inter-700 text-primary pb-3">
          {t("IDS_NOTIFICATION")}
        </div>
        <div
          ref={containerRef}
          className={clsx(
            "custom-scrollbar flex flex-col gap-1 md:gap-2 overflow-x-hidden overflow-y-auto",
            "sm:w-[455px] max-h-[466px] pr-[8px] mx-[-16px] px-4 md:mx-0 md:px-0"
          )}
        >
          {renderContent()}
          {loading && (
            <div className="mb-5">
              <Loading />
            </div>
          )}
          <div>
            {previousLength >= 10 && !loading && (
              <BasicButton
                variant="contained"
                color="green"
                size="lg"
                onClick={handleClick}
                classes="mt-3 mx-auto"
              >
                {t("IDS_VIEW_MORE")}
              </BasicButton>
            )}
          </div>
        </div>
      </div>
    </Paper>
  );
};

export default ListNotification;
