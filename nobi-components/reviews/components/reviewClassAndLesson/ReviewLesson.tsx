import {
  feedBackLesson,
  getDetailLessonById,
  getFeedbackByLesson,
} from "@mfc/helpers/api/my-courses";
import { isEmpty } from "@mfc/helpers/utils/common";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { setToast } from "@mfc/redux/slices/common";
import { Checkbox } from "@mui/material";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import StarRating from "./StarRating";
import Image from "next/image";
import birdsinger from "@mfc/assests/images/bird-singer.png";
import BasicDialog from "@mfc/components/common/v3/BasicDialog";
import BasicButton from "@mfc/components/common/v3/BasicButton";
import clsx from "clsx";
import { useTranslations } from "next-intl";

interface dataInterFace {
  rating: number;
  content: any[];
  comment: string;
}

const ReviewLesson = () => {
  const t = useTranslations()
  const router = useRouter();
  const dispatch = useDispatch();
  const { id } = router.query;
  const [classInfo, setClassInfo] = useState<any>({});
  const [modal, setModal] = useState<any>({
    open: false,
  });
  const [data, setData] = useState<dataInterFace>({
    rating: 0,
    content: [],
    comment: "",
  });

  const [isReviewed, setIsReviewed] = useState<boolean>(false);

  const feedback = async () => {
    let body = {
      lessonId: id as string,
      rating: data?.rating,
      note: data?.comment,
    };
    if (!isEmpty(data?.content)) {
      let _newArr =
        data?.content.map((option) => `<div>${option?.vi}</div>`).join("") +
        (data.comment.trim() ? `<div>${data.comment.trim()}</div>` : "");
      body = { ...body, note: _newArr };
    }
    try {
      const res: any = await feedBackLesson(body);
      dispatch(
        setToast({
          message: t('IDS_REVIEW_SUCCESS'),
          type: "success",
          show: true,
        })
      );
      setModal({
        open: true,
      });
    } catch (error: any) {
      dispatch(
        setToast({
          message: error?.message,
          type: "error",
          show: true,
        })
      );
    } finally {
    }
  };

  const fetData = async () => {
    try {
      const res: any = await getDetailLessonById(id as string);
      if (res.data) {
        setClassInfo(res?.data?.data);
      }
    } catch (error) {
    } finally {
    }
  };

  const getFeedbackDetailByClassId = async () => {
    try {
      const res: any = await getFeedbackByLesson(id as string);
      if (res.data) {
        setIsReviewed(!isEmpty(res?.data?.data?.commenterName));
      }
    } catch (error) {
    } finally {
    }
  };

  const handleClose = () => {
    setModal({
      open: false,
    });
    router.push({ pathname: "/account/reviews" });
  };

  useEffect(() => {
    if (id) {
      getFeedbackDetailByClassId();
      fetData();
    }
  }, [id]);

  const content: any[] = [
    {
      vi: 'IDS_PASSIVE_STUDENT',
      en: "Students were not actively participating or cooperating.",
    },
    {
      vi: 'IDS_TECHNICAL_ISSUES',
      en: "Technical issues disrupted the lesson.",
    },
    {
      vi: 'IDS_UNINTERESTED_STUDENT',
      en: "Students did not show interest or did not understand the material.",
    },
    {
      vi: 'IDS_LACK_OF_FEATURES',
      en: "The platform did not provide enough interactive features.",
    },
    {
      vi: 'IDS_LACK_OF_SUPPORT',
      en: "There was a lack of or delayed technical support or session management from Class for me.",
    },
  ];

  const handleCheckboxClick = (contentItem: any) => {
    // Kiểm tra xem phần tử đã tồn tại trong mảng `data.content` hay chưa
    const index = data.content.findIndex(
      (item: any) => item.en === contentItem.en
    );
    if (index === -1) {
      // Nếu chưa tồn tại, thêm vào mảng
      setData({
        ...data,
        content: [...data.content, contentItem],
      });
    } else {
      // Nếu đã tồn tại, loại bỏ khỏi mảng
      const updatedContent = data.content.filter((_, i) => i !== index);
      setData({
        ...data,
        content: updatedContent,
      });
    }
  };

  const isDisabled = data?.rating < 1;

  if (isReviewed) {
    return (
      <div className="max-w-[988px] text-10-16 sm:text-16-24 m-auto bg-white sm:p-6 p-3 rounded-lg h-full  flex flex-col gap-3 sm:gap-4">
        <div className="flex flex-col justify-center items-center">
          <Image
            src={birdsinger.src}
            width={136}
            height={160}
            className="w-[76px] h-[90px] md:w-[136px] md:h-[160px]"
            alt=""
          />
          <div className="text-primary font-inter-700 text-20-28 sm:text-24-32 mt-4 sm:mt-6">
            {t('IDS_ALREADY_REVIEWED_LESSON')}
          </div>
          {/* <div className="font-inter-400 text-center text-16-24 mt-1">
            Hãy khám phá ngay các khóa học đa dạng tại Class for me.
          </div>
          <div className="mt-2 sm:mt-3">
            <ButtonCommon
              title="Tìm khóa học"
              size={"s"}
              onClick={() => {
                router.push({ pathname: "/account/reviews" });
              }}
              disabled={false}
              bgOnHover={"#059341"}
              buttonType={"primary"}
            />
          </div> */}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[988px] text-10-16 sm:text-16-24 m-auto bg-white rounded-lg h-full sm:p-5 p-3 flex flex-col gap-3 sm:gap-4">
      <div className="text-primary font-inter-700 text-16-24 sm:text-24-32">
        {t('IDS_REVIEW_CLASS')}
      </div>
      <div className="mx-auto text-center">
        <div className="text-12-16 sm:text-20-28 font-inter-700 text-secondaryV3">
          {classInfo?.title}
        </div>
        <div className="text-12-16 sm:text-20-28 font-inter-500 ">
          {t('IDS_COURSES')}: {classInfo?.clazz?.name}
        </div>
        <div className="pt-3 sm:pt-4">
          <div className="font-inter-500 sm:text-16-24 text-12-16">
            {t('IDS_RATE_THIS_LESSON')}
          </div>
          <i className="font-inter-400 sm:text-16-24 text-12-16">
            How would you rate this lesson?
          </i>
        </div>
        <div>
          <StarRating rating={data?.rating} setData={setData} />
        </div>
      </div>
      <div className="flex flex-col gap-2 sm:gap-3">
        <div className="font-inter-500 sm:text-16-24 text-12-16">
          {t('IDS_TELL_US_WHY')} <br />
          <i className="font-inter-400 sm:text-16-24 text-12-16">
            Please let us know the reason
          </i>
        </div>
        {content?.map((el, index) => (
          <div key={index} className="flex gap-2 items-start">
            <div>
              <Checkbox
                value={
                  data.content.findIndex((item: any) => item.en === el.en) !==
                  -1
                }
                onClick={() => handleCheckboxClick(el)}
                sx={{
                  p: 0,
                  "&.Mui-disabled": { color: "#888888" },
                  "@media (max-width:600px)": {
                    "& .MuiSvgIcon-root": { fontSize: 13 },
                  },
                }}
              />
            </div>
            <div className="font-inter-500 sm:text-16-24 text-12-16">
              {t(`${el?.vi}`)} <br />
              <i className="font-inter-400">{el?.en}</i>
            </div>
          </div>
        ))}
        <div className="flex flex-col gap-2">
          <div>
            <div className="font-inter-500 sm:text-16-24 text-12-16">
              {t('IDS_FEEDBACK_FOR_CLASS')}
            </div>
            <i className="font-inter-400 sm:text-16-24 text-12-16">
              Feedback for class
            </i>
          </div>
          <textarea
            onChange={(el) => {
              setData((before) => ({
                ...before,
                comment: el?.target?.value,
              }));
            }}
            aria-label="empty textarea"
            placeholder={`${t('IDS_ADD_MORE_FEEDBACK')} (Please provide your feedback)`}
            maxLength={200}
            rows={4}
            className={clsx(
              `bg-[#ECF3FF] border-blue-200 focus:outline-none md:text-16-20 font-inter-400`,
              `flex-1 md:px-4 md:py-2 px-2 py-1 rounded border resize-none`,
              `placeholder:text-12-16 placeholder:md:text-16-24 placeholder:text-gray-1 placeholder:font-inter-400`
            )}
          />
        </div>
      </div>
      <div className="items-center m-auto">
        <ButtonCommon
          disabled={isDisabled}
          bgOnHover="#FD7D9E"
          onClick={() => {
            feedback();
          }}
          size="l"
          buttonType={isDisabled ? "gray" : "secondary"}
          title={t('IDS_SUBMIT_REVIEW')}
        />
      </div>
      <BasicDialog
        open={modal?.open}
        handleClose={handleClose}
        showCloseIcon
        noBg
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:gap-4">
          <div className="flex items-center justify-center">
            <Image
              src={birdsinger}
              alt=""
              width={184}
              height={216}
              className="w-[76px] h-[90px] lg:w-[120px] lg:h-[140px] pd-1 sm:pb-2"
            />
          </div>
          <div>
            <div className="text-14-20 lg:text-24-32 font-inter-700 text-black text-center">
              {t('IDS_THANK_YOU_FOR_REVIEW')}
            </div>
            <div className="text-14-20 lg:text-16-24 font-inter-400 text-black text-center">
              {t('IDS_EXPLORE_COURSES_CFM')}
            </div>
          </div>
          <div className="flex items-center justify-center">
            <BasicButton
              variant={"contained"}
              onClick={() => {
                router.push({ pathname: "/account/reviews" });
              }}
              size={"lg"}
              color={"green"}
              classes="!px-2 lg:!px-4"
            >
              <span className="whitespace-nowrap text-14-20 lg:text-16-24 font-inter-500">
                {t("IDS_VIEW_OTHER_REVIEWS")}
              </span>
            </BasicButton>
          </div>
        </div>
      </BasicDialog>
    </div>
  );
};

export default ReviewLesson;
