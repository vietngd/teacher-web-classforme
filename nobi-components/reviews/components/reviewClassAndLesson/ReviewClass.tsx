import birdsinger from "@mfc/assests/images/bird-singer.png";
import BasicButton from "@mfc/components/common/v3/BasicButton";
import BasicDialog from "@mfc/components/common/v3/BasicDialog";
import {
  feedBackClass,
  getDetailTeachingClassTeacher,
  getFeedbackByClass,
} from "@mfc/helpers/api/my-courses";
import { isEmpty } from "@mfc/helpers/utils/common";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { setToast } from "@mfc/redux/slices/common";
import { Checkbox } from "@mui/material";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { contentReviewClass } from "./ReviewClassPopup";

interface dataInterFace {
  studentLevel: number;
  teacherSatisfaction: number;
  studentFeedback: string;
  improvementFeedback: string;
}

const ReviewLesson = () => {
  const t = useTranslations();
  const router = useRouter();
  const dispatch = useDispatch();
  const { id } = router.query;
  const [classInfo, setClassInfo] = useState<any>({});
  const [data, setData] = useState<dataInterFace>({
    studentLevel: 0,
    teacherSatisfaction: 0,
    studentFeedback: "",
    improvementFeedback: "",
  });

  const isDisabled = !(data.studentLevel > 0 && data.teacherSatisfaction > 0);

  const [modal, setModal] = useState<any>({
    open: false,
  });
  const [isReviewed, setIsReviewed] = useState<boolean>(false);

  const feedback = async () => {
    const params = {
      classId: id as string,
      detail: JSON.stringify(data),
    };
    try {
      const res: any = await feedBackClass(params);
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
      const res: any = await getDetailTeachingClassTeacher(id as string);
      if (res.data) {
        setClassInfo(res?.data?.data);
      }
    } catch (error) {
    } finally {
    }
  };

  const getFeedbackDetailByClassId = async () => {
    try {
      const res: any = await getFeedbackByClass(id as string);
      if (res.data) {
        setIsReviewed(!isEmpty(res?.data?.data?.commenterName));
      }
    } catch (error) {
    } finally {
    }
  };

  useEffect(() => {
    if (id) {
      getFeedbackDetailByClassId();
      fetData();
    }
  }, [id]);

  const dataCheckbox = [
    { id: 1, name: t('IDS_VERY_INAPPROPRIATE') },
    { id: 2, name: t('IDS_INAPPROPRIATE') },
    { id: 3, name: t('IDS_NORMAL') },
    { id: 4, name: t('IDS_APPROPRIATE') },
    { id: 5, name: t('IDS_VERY_APPROPRIATE') },
  ];

  const handleCheckboxClick = (value: number, field: keyof dataInterFace) => {
    setData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };
  const handleClose = () => {
    setModal({
      open: false,
    });
    router.push("/account/reviews");
  };

  if (isReviewed) {
    return (
      <div className="max-w-[988px] text-10-16 sm:text-16-24 m-auto bg-white sm:p-6 p-3 rounded-lg h-full flex flex-col gap-3 sm:gap-4">
        <div className="flex flex-col justify-center items-center">
          <Image
            src={birdsinger.src}
            width={136}
            height={160}
            className="w-[76px] h-[90px] md:w-[136px] md:h-[160px]"
            alt=""
          />
          <div className="text-primary font-inter-700 text-20-28 sm:text-24-32 mt-4 sm:mt-6">
            {t('IDS_ALREADY_REVIEWED_CLASS')}
          </div>
          {/* <div className="font-inter-400 text-center text-16-24 mt-1">
            Hãy khám phá ngay các khóa học đa dạng tại Class for me.
          </div> */}
          {/* <div className="mt-2 sm:mt-3">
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
    <div className="max-w-[988px] text-10-16 sm:text-16-24 m-auto bg-white rounded-lg h-full  sm:p-5 p-3 flex flex-col gap-3 sm:gap-4">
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
                {t('IDS_VIEW_OTHER_REVIEWS')}
              </span>
            </BasicButton>
          </div>
        </div>
      </BasicDialog>
      <div className="text-primary font-inter-700 text-16-24 sm:text-24-32">
        {`${t('IDS_REVIEW_CLASS')} ${classInfo?.name}`}
      </div>
      <div className="flex flex-col gap-2 sm:gap-3">
        <div>
          <div>
            {t('IDS_REVIEW_REQUEST')}
          </div>
          <i>
            {t('IDS_WE_HIGHLY_VALUE_MESSAGE')}
          </i>
        </div>
        {contentReviewClass?.map((contentItem, index) => (
          <div>
            <div key={index} className="flex gap-1 items-start">
              <div className="font-inter-500">{index + 1}.</div>
              <div>
                <span className="font-inter-500">{t(`${contentItem?.vi}`)}</span>

                {contentItem?.isRequired && (
                  <span className="text-red-error">*</span>
                )}
                <br />
                <i>{contentItem?.en}</i>
              </div>
            </div>
            {contentItem?.type == "text" ? (
              <textarea
                onChange={(event) => {
                  setData((before) => ({
                    ...before,
                    [contentItem.label]: event.target.value, // Sửa ở đây
                  }));
                }}
                value={data[contentItem.label as keyof dataInterFace]}
                aria-label="empty textarea"
                placeholder="Bạn vui lòng cung cấp thông tin cụ thể (Please provide specific information)"
                maxLength={200}
                rows={3}
                className="bg-[#ECF3FF] border-blue-200 mt-3 focus:outline-none w-full md:text-16-24 font-inter-400 flex-1 md:px-4 md:py-2 px-2 py-1 rounded border placeholder:text-14-20 placeholder:md:text-16-24 placeholder:text-gray-1 placeholder:font-inter-400"
              />
            ) : (
              <div className="w-full flex justify-between">
                {dataCheckbox?.map((el) => (
                  <div className="flex flex-col gap-3 mt-2 justify-center">
                    <Checkbox
                      checked={
                        data[contentItem.label as keyof dataInterFace] === el.id
                      }
                      onChange={() =>
                        handleCheckboxClick(
                          el.id,
                          contentItem.label as keyof dataInterFace
                        )
                      }
                      sx={{
                        p: 0,
                        mr: 1,
                        "&.Mui-disabled": { color: "#888888" },
                      }}
                    />
                    <div key={el?.id} className="text-8-10 sm:text-16-20">
                      {el?.name}{" "}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
        <div>
          <div>
            {t('IDS_CONTACT_FOR_HELP')}
          </div>
          <i>
            {t('IDS_CONTACT_FOR_HELP_EN')}
          </i>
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
          title={t('IDS_SUBMIT_FEEDBACK')}
        />
      </div>
    </div>
  );
};

export default ReviewLesson;
