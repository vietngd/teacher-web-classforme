import { isEmpty } from "@mfc/helpers/utils/common";
import DialogCommon from "@mfc/nobi-components/common/dialog/DialogCommon";
import { usePostEnrollments } from "@mfc/nobi-hooks/enrollments/usePostEnrollments";
import { useAppDispatch } from "@mfc/redux/hooks";
import { setToast } from "@mfc/redux/slices/common";
import * as React from "react";
import { ButtonCommon } from "../button/Button";
import StarRating from "../rating/StarRating";
import ReviewClassPopup from "@mfc/nobi-components/reviews/components/reviewClassAndLesson/ReviewClassPopup";
import { Checkbox } from "@mui/material";
import { useTranslations } from "next-intl";

export interface IFeedbackPopupProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  lesson: any;
  type: string;
  onSuccessCallback: Function;
}


export function FeedbackPopup(props: IFeedbackPopupProps) {

  const t = useTranslations();
  const options = [
    {
      vi: t("IDS_PASSIVE_STUDENT"),
      en: "Students were not actively participating or cooperating.",
    },
    {
      vi: t("IDS_TECHNICAL_ISSUES"),
      en: "Technical issues disrupted the lesson.",
    },
    {
      vi: t("IDS_UNINTERESTED_STUDENT"),
      en: "Students did not show interest or did not understand the material.",
    },
    {
      vi: t("IDS_LACK_OF_FEATURES"),
      en: "The platform did not provide enough interactive features.",
    },
    {
      vi: t("IDS_LACK_OF_SUPPORT"),
      en: "There was a lack of or delayed technical support or session management from Class for me.",
    },
  ];
  const dispatch = useAppDispatch();
  const [requestUsePostFeedback] = usePostEnrollments();
  const { open, setOpen, lesson, onSuccessCallback, type } = props;
  const [data, setData] = React.useState<{
    lessonId: any;
    note: string;
    rating: number;
  }>({
    lessonId: lesson.lessonId,
    note: "",
    rating: 0,
  });
  const [loading, setLoading] = React.useState(false);
  const [selectedOptions, setSelectedOptions] = React.useState<string[]>([]);

  const handleSubmitFeedback = async () => {
    if (data.rating > 0) {
      let body = {
        ...data,
        lessonId: lesson?.lessonId,
        note: data.note.trim(),
      };
      if (!isEmpty(selectedOptions)) {
        let _newArr =
          selectedOptions.map((option) => `<div>${option}</div>`).join("") +
          (data.note.trim() ? `<div>${data.note.trim()}</div>` : "");
        body = { ...body, note: _newArr };
      }
      await requestUsePostFeedback(
        body,
        setLoading,
        (res: any) => {
          dispatch(
            setToast({
              message: t("IDS_FEEDBACK_SUCCESS"),
              type: "success",
              show: true,
            })
          );
          resetData();
          onSuccessCallback();
          setOpen(false);
        },
        (err: any) => { }
      );
    } else {
      dispatch(
        setToast({
          message: t("IDS_SELECT_REVIEW"),
          type: "error",
          show: true,
        })
      );
    }
  };
  const handleCheckboxChange = (option: string) => {
    if (selectedOptions.includes(option)) {
      setSelectedOptions((prevSelected) =>
        prevSelected.filter((selectedOption) => selectedOption !== option)
      );
    } else {
      setSelectedOptions((prevSelected) => [...prevSelected, option]);
    }
  };

  const successData = async () => {
    resetData();
    onSuccessCallback();
    setOpen(false);
  };

  const resetData = () => {
    setData({
      lessonId: lesson.lessonId,
      note: "",
      rating: 0,
    });
    setSelectedOptions([]);
  };

  if (type == "class") {
    return (
      <DialogCommon
        showCloseIcon
        handleClose={() => {
          resetData();
          setOpen(false);
        }}
        noBg
        open={open}
        titleCustom={
          <p className="text-primary text-center font-inter-700 text-14-20 md:text-24-32">
            {lesson?.name}
          </p>
        }
      >
        <ReviewClassPopup
          successData={successData}
          id={lesson.classId as string}
        />
      </DialogCommon>
    );
  }

  return (
    <DialogCommon
      showCloseIcon
      handleClose={() => {
        resetData();
        setOpen(false);
      }}
      noBg
      open={open}
      titleCustom={
        <p className="text-primary text-center font-inter-700 text-14-20 md:text-24-32">
          {t("IDS_REVIEW_CLASS")}
        </p>
      }
      footer={
        <div className="flex justify-center">
          <div>
            <ButtonCommon
              disabled={data?.rating < 1}
              onClick={handleSubmitFeedback}
              title={t('IDS_SEND')}
              buttonType="secondary"
              bgOnHover="#FD7D9E"
              size="xl"
            />
          </div>
        </div>
      }
    >
      <div className="flex w-full flex-col gap-3 md:gap-6">
        <div className="">
          <p className="text-secondaryV3 font-inter-700 text-center text-12-16 md:text-20-28">
            {lesson?.title || ""}
          </p>
          <p className="text-center font-inter-400 text-10-16 md:text-16-24">
            {t("IDS_COURSES")} {lesson?.name}
          </p>
        </div>
        <div className="">
          <div className="">
            <p className="text-center font-inter-500 text-10-16 md:text-16-24">
              {t("IDS_RATE_THIS_LESSON")}
            </p>
            <p className="font-inter-400 text-10-16 md:text-16-24 italic text-center">
              How would you rate this lesson
            </p>
          </div>

          <div className="flex flex-row justify-center items-center gap-2 mt-3">
            <div className="flex flex-col justify-center items-center">
              <StarRating rating={data.rating} setData={setData} />
            </div>
          </div>
        </div>

        {data.rating <= 4 && data.rating > 0 && (
          <div className="flex flex-col gap-2 md:gap-3">
            <p className="font-inter-500 md:text-16-24 text-10-16">
              {t("IDS_TELL_US_WHY")}
            </p>
            <div className="flex flex-col justify-start items-start gap-2">
              {options.map((option, index) => (
                <div
                  key={index}
                  className=" flex justify-start items-start gap-2"
                >
                  <div className="">
                    <Checkbox
                      checked={selectedOptions.includes(option.vi)}
                      onChange={() => handleCheckboxChange(option.vi)}
                      size="small"
                      sx={{
                        p: 0,
                        "&.Mui-disabled": { color: "#888888" },
                        "@media (max-width:600px)": {
                          "& .MuiSvgIcon-root": { fontSize: 13 },
                        },
                      }}
                    />
                  </div>
                  <label>
                    <p className="text-12-16 md:text-16-24 font-inter-400">
                      {option.vi}
                    </p>
                    <p className="italic text-12-16 md:text-16-24 font-inter-400">
                      {option.en}
                    </p>
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="w-full">
          <p className="font-inter-500 md:text-16-24 text-10-16">
            {t("IDS_FEEDBACK_FOR_CLASS")}
          </p>
          <p className="italic font-inter-400 md:text-16-24 text-10-16">
            Feedback for class
          </p>
          <textarea
            value={data?.note}
            onChange={(e) => {
              setData((prev: any) => {
                prev["note"] = e.target.value;
                return { ...prev };
              });
            }}
            className="md:px-4 px-2 mt-3 w-full md:py-2 py-1 text-14-16 bg-blue-100 border-blue-200 focus:outline-none border font-inter-400 md:text-16-24"
            rows={4}
            placeholder={`${t('IDS_ADD_MORE_FEEDBACK')} (Please provide your feedback)`}
          />
        </div>
      </div>
    </DialogCommon>
  );
}
