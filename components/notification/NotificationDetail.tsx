import { getNotificationDetail } from "@mfc/helpers/api/notification";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import Layout from "../layout/Layout";
import Loading from "../common/Loading";
import ClockIcon from "@mfc/assests/icons/Clock.svg";
import moment from "moment";
import BasicButton from "../common/BasicButton";
import Image from "next/image";
import BirdOopsIcon from "@mfc/assests/icons/course/ic_bird_oops.svg";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import { useTranslations } from "next-intl";

const NotificationDetail = () => {
  const t = useTranslations();
  const router = useRouter();
  const { query } = router;
  const { id } = query;
  const [data, setData] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await getNotificationDetail({ id });
      if (response?.data?.data) {
        setData(response?.data?.data);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchData();
  }, [id]);

  const convertTime = (time: any) => {
    if (typeof time === "string") {
      const date = moment(time);
      return date.format("HH:mm, DD/MM/YYYY");
    }
    return "";
  };

  const handleNavigate = () => {
    router.push(data?.url);
  };

  const renderNotificationCancelled = () => {
    return (
      <div className="flex flex-col">
        <Image
          src={BirdOopsIcon.src}
          alt=""
          width={106}
          height={100}
          className="sm:h-[160px] m-auto sm:w-[160px]"
        />
        {data?.image && (
          <img
            src={data?.image}
            alt="banner"
            className="max-h-[290px] object-cover rounded-[16px] w-fit mx-auto"
          />
        )}
        <div className="md:text-28-40 text-20-28 mt-6 text-primary font-inter-700">
          {data?.title}
        </div>
        <div className="flex gap-[4px] items-center mt-1">
          <img
            src={ClockIcon.src}
            alt="time icon"
            width={24}
            height={24}
            className="w-6 h-6"
          />
          <div className="text-14-16 sm:text-16-24 text-[#888888] font-inter-400">
            {convertTime(data?.publishedAt)}
          </div>
        </div>
        {data?.detail && (
          <div
            dangerouslySetInnerHTML={{ __html: data?.detail }}
            className="custom-notice-text mt-3 sm:mt-4"
          />
        )}
        <div className="items-center mt-6 sm:mt-20 mx-auto">
          <ButtonCommon
            bgOnHover="#059341"
            disabled={false}
            onClick={handleNavigate}
            buttonType="primary"
            size="l"
            title={t("IDS_VIEW_OTHER_SCHEDULE")}
          />
        </div>
      </div>
    );
  };

  const isCancelled = data.type === "cfm.lesson.canceled";
  return (
    <MainLayout hiddenLeftMenu noBg>
      {loading ? (
        <Loading />
      ) : (
        <div className="mx-auto w-full max-w-[1008px] bg-white p-4 md:p-6 rounded-[8px]">
          {isCancelled ? (
            <>{renderNotificationCancelled()}</>
          ) : (
            <>
              {data?.image && (
                <img
                  src={data?.image}
                  alt="banner"
                  className="max-h-[290px] object-cover rounded-[16px] w-fit mx-auto"
                />
              )}
              <p className="md:text-28-40 text-20-22 mt-[20px] text-primary font-inter-700">
                {data?.titleDetail}
              </p>
              <div className="flex gap-[4px] mt-1 mb-4 items-center">
                <img src={ClockIcon.src} alt="time icon" />
                <div className="text-16-24 text-[#888888] font-inter-400">
                  {convertTime(data?.publishedAt)}
                </div>
                {/* {data?.category && (
              <p className="bg-[#FBA65D] rounded-[6px] text-12-16 text-white px-1">
                {NOTIFY_CATEGORIES?.[data?.category]}
              </p>
            )} */}
              </div>
              {data?.detail && (
                <div
                  dangerouslySetInnerHTML={{ __html: data?.detail }}
                  className="custom-notice-text"
                />
              )}
              {data?.url && (
                <BasicButton
                  onClick={handleNavigate}
                  classes="mx-auto mt-4"
                  color="green"
                  variant="contained"
                  size="lg"
                >
                  {t("IDS_VIEW_MORE")}
                </BasicButton>
              )}
            </>
          )}
        </div>
      )}
    </MainLayout>
  );
};

export default NotificationDetail;
