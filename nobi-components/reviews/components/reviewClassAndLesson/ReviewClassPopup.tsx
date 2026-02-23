import {
  feedBackClass,
  getDetailTeachingClassTeacher,
} from "@mfc/helpers/api/my-courses";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { setToast } from "@mfc/redux/slices/common";
import { Checkbox } from "@mui/material";
import { useTranslations } from "next-intl";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

interface dataInterFace {
  studentLevel: number;
  teacherSatisfaction: number;
  studentFeedback: string;
  improvementFeedback: string;
}

export const contentReviewClass: any[] = [
  {
    vi: 'IDS_IS_STUDENT_LEVEL_APPROPRIATE',
    en: "Is the student's level suitable for your course?",
    type: "checkbox",
    label: "studentLevel",
    isRequired: true,
  },
  {
    vi: 'IDS_ARE_YOU_SATISFIED_WITH_PLATFORM',
    en: "Are you satisfied with the Class for me online teaching platform?",
    type: "checkbox",
    label: "teacherSatisfaction",
    isRequired: true,
  },
  {
    vi: 'IDS_STUDENT_FEEDBACK',
    en: "How did the students respond to the course? Is there any specific feedback from students or parents about your    course that you would like to share?",
    type: "text",
    label: "studentFeedback",
  },
  {
    vi: 'IDS_SUGGESTIONS_FOR_IMPROVEMENT',
    en: " Do you have any feedback on areas of improvement in the online class on the Class for me platform?",
    type: "text",
    label: "improvementFeedback",
  },
];

const ReviewClassPopup = ({ id, successData }: any) => {
  const t = useTranslations();
  const router = useRouter();
  const dispatch = useDispatch();
  const [data, setData] = useState<dataInterFace>({
    studentLevel: 0,
    teacherSatisfaction: 0,
    studentFeedback: "",
    improvementFeedback: "",
  });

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
      successData();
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

  const isDisabled = !(data.studentLevel > 0 && data.teacherSatisfaction > 0);

  return (
    <div className="text-10-16 sm:text-16-24 flex flex-col gap-3 sm:gap-4">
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
              <div className="font-inter-500">{index + 1}. </div>
              <div>
                <span className="font-inter-500">{t(`${contentItem?.vi}`)} </span>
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
          title={t('IDS_TEACHER_REVIEW')}
        />
      </div>
    </div>
  );
};

export default ReviewClassPopup;
