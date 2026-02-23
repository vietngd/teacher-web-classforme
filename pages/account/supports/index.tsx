import { MenuSettings } from "@mfc/helpers/constants/constants";
import CustomAccordion from "@mfc/nobi-components/common/CustomAccordion";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import { LeftMenuMobile } from "@mfc/nobi-components/main-layout/LeftMenuMobile";
import React from "react";
import { useTranslations } from "next-intl";

const Help = () => {
  const t = useTranslations();

  const becomeATeacher = [
    {
      question: t("IDS_CHOOSE_SUITABLE_PERSONAL_PHOTO"),
      answer: (
        <>
          <p>{t("IDS_PROVIDE_SUITABLE_PHOTO")}</p>
          <br />

          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_PHOTO_CENTERED_UPRIGHT")}</li>
            <li>{t("IDS_HIGH_RESOLUTION_COLOR_PHOTO")}</li>
            <li>{t("IDS_FULL_LIGHTING_NEUTRAL_BACKGROUND")}</li>
            <li>{t("IDS_PORTRAIT_MODE_SUGGESTION")}</li>
            <li>{t("IDS_SMILE_LOOK_CAMERA")}</li>
          </ul>
          <p>{t("IDS_ILLUSTRATION_PHOTO_CLASSFORME")}</p>
          <p>{t("IDS_UNACCEPTABLE_PHOTOS")}</p>
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_BLACK_WHITE_PHOTO")}</li>
            <li>{t("IDS_BLURRED_PHOTO")}</li>
            <li>{t("IDS_PHOTO_WITH_OTHERS")}</li>
            <li>{t("IDS_PHOTO_WITH_LOGO_CONTACT")}</li>
          </ul>
        </>
      ),
    },
    {
      question: t("IDS_INTRODUCTION_VIDEO"),
      answer: (
        <div className="text-justify">
          <p>{t("IDS_MAX_2_MIN_VIDEO")}</p>
          <p>{t("IDS_SELF_INTRODUCTION_VIDEO")}</p>
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_INTRODUCE_YOURSELF")}</li>
            <li>{t("IDS_EXPERIENCE_PASSION")}</li>
            <li>{t("IDS_NATURAL_COMMUNICATION")}</li>
          </ul>
          <br />
          <p>{t("IDS_ONLINE_TEACHING_VIDEO")}</p>
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_CHOOSE_SHORT_CLIP")}</li>
            <li>{t("IDS_INTERACT_WITH_STUDENTS")}</li>
            <li>{t("IDS_CLEAR_KNOWLEDGE_DELIVERY")}</li>
          </ul>
          <p>{t("IDS_NATURAL_FRIENDLY")}</p>
        </div>
      ),
    },
    {
      question: t("IDS_COURSE_INTRO_GUIDELINES"),
      answer: (
        <div className="text-justify">
          <p>{t("IDS_COURSE_INTRO_SECTIONS")}</p>
          <br />
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_COURSE_NAME_OBJECTIVE")}</li>
            <li>{t("IDS_COURSE_BENEFITS_SP")}</li>
            <li>{t("IDS_COURSE_CONTENT_DESCRIPTION")}</li>
            <li>{t("IDS_TEACHER_INTRO")}</li>
          </ul>
        </div>
      ),
    },
    {
      question: t("IDS_TEACHER_INTRO_GUIDELINES"),
      answer: (
        <div className="text-justify">
          <p>{t("IDS_TEACHER_INTRO_SECTIONS")}</p>
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_SELF_INTRO")}</li>
            <li>{t("IDS_TEACHING_EXPERIENCE")}</li>
            <li>{t("IDS_VIDEO_INTRO")}</li>
          </ul>
        </div>
      ),
    },
    {
      question: t("IDS_TEACHER_RULES"),
      answer: (
        <div className="text-justify">
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_TEACHING_QUALITY")}</li>
            <li>{t("IDS_USE_INTERACTIVE_FEATURES")}</li>
            <li>{t("IDS_PROVIDE_QUALITY_MATERIALS")}</li>
            <li>{t("IDS_INTERACT_WITH_STUDENTS_PARENTS")}</li>
            <li>{t("IDS_ADHERE_TO_SCHEDULE")}</li>
            <li>{t("IDS_FEEDBACK_AND_EVALUATION")}</li>
          </ul>
        </div>
      ),
    },
    {
      question: t("IDS_PROFESSIONAL_ETHICS"),
      answer: (
        <div className="text-justify">
          <p>{t("IDS_PROFESSIONAL_ETHICS_DESCRIPTION")}</p>
          <p>{t("IDS_HOPE_FOR_SAFE_LEARNING_ENVIRONMENT")}</p>
        </div>
      ),
    },
    {
      question: t("IDS_ANTI_HARASSMENT_POLICY"),
      answer: (
        <div className="text-justify">
          <p>{t("IDS_ANTI_HARASSMENT_DESCRIPTION")}</p>
          <p>{t("IDS_ENCOURAGE_PROFESSIONAL_BEHAVIOR")}</p>
          <p>{t("IDS_SUPPORT_REPORTING")}</p>
        </div>
      ),
    },
  ];

  const improveYourPerformance = [
    {
      question: t("IDS_STUDENT_FEEDBACK_RESPONSE"),
      answer: (
        <>
          <p>{t("IDS_FEEDBACK_BEST_RESPONSE")}</p>
          <p className={"text-[#B52C3E] text-justify"}>
            {t("IDS_WHEN_STUDENT_WRITES_REVIEW")}
          </p>
          <br />
          <p>{t("IDS_FEEDBACK_GUIDELINES")}</p>
          <p>{t("IDS_FOUR_FEEDBACK_TYPES")}</p>
          <br />
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_POSITIVE_FEEDBACK_RESPONSE")}</li>
            <p>{t("IDS_GOOD_TO_SEE_STUDENT_HAPPY")}</p>
          </ul>

          <br />
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_NEGATIVE_FEEDBACK_RESPONSE")}</li>
            <p>{t("IDS_STUDENT_DIFFERENT_PREFERENCES")}</p>
            <p>{t("IDS_NEGATIVE_FEEDBACK_HELPFUL")}</p>
            <p>{t("IDS_ALWAYS_REPLY_POLITELY")}</p>
            <p>{t("IDS_ENSURE_STUDENT_HEARD")}</p>
          </ul>

          <br />
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_FEEDBACK_NOT_MATCH_SCORE")}</li>
            <p>{t("IDS_OCCASIONAL_MISMATCH")}</p>
          </ul>
          <br />
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_UNFAIR_INCORRECT_FEEDBACK_RESPONSE")}</li>
            <p>{t("IDS_MISUNDERSTANDINGS_HAPPEN")}</p>
          </ul>
          <br />
          <p>{t("IDS_SUMMARY_FEEDBACK_RESPONSE")}</p>
        </>
      ),
    },
    {
      question: t("IDS_HOW_TO_KEEP_STUDENTS"),
      answer: (
        <div className="text-justify ">
          <span className="font-inter-700">{t("IDS_STUDENT_REQUESTS")}</span>
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_HOW_LONG_TO_REPLY_STUDENT_QUESTIONS")}</li>
          </ul>
          <p>{t("IDS_REPLY_WITHIN_ONE_HOUR")}</p>
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_HOW_TO_MEET_STUDENT_EXPECTATIONS")}</li>
            <ul className="list-disc custom-list pl-2 md:pl-2 lg:pl-2 text-justify ml-2 md:ml-2 lg:ml-2">
              <li>{t("IDS_FOCUS_ON_STUDENT_GOALS")}</li>
              <li>{t("IDS_SHARE_FIRST_LESSON_PLANS")}</li>
              <li>{t("IDS_ANSWER_SPECIFIC_BRIEF")}</li>
              <li>{t("IDS_ASK_OPEN_QUESTIONS")}</li>
            </ul>
          </ul>
          <span className="font-inter-700">{t("IDS_STUDENT_REQUESTS")}</span>
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_WHY_KNOWING_STUDENT_GOALS_IMPORTANT")}</li>
            <ul className="list-disc custom-list pl-2 md:pl-2 lg:pl-2 text-justify ml-2 md:ml-2 lg:ml-2">
              <li>{t("IDS_FOR_PLANNING")}</li>
              <li>{t("IDS_TO_MEET_STUDENT_NEEDS")}</li>
              <li>{t("IDS_TO_SET_COURSE_GOALS")}</li>
            </ul>
            <li>{t("IDS_HOW_TO_DISCOVER_STUDENT_GOALS")}</li>
            <p>{t("IDS_STUDENT_PROFILE_GOALS_INFO")}</p>
          </ul>
          <span className="font-inter-700">{t("IDS_LESSON_SP")}</span>
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_HOW_TO_START_FIRST_LESSON")}</li>
            <ul className="list-disc custom-list pl-2 md:pl-2 lg:pl-2 text-justify ml-2 md:ml-2 lg:ml-2">
              <li>{t("IDS_SHORT_INTRODUCTION")}</li>
              <li>{t("IDS_EXPLAIN_COURSE_GOALS")}</li>
            </ul>
            <li>{t("IDS_WHAT_STUDENTS_EXPECT")}</li>
            <ul className="list-disc custom-list pl-2 md:pl-2 lg:pl-2 text-justify ml-2 md:ml-2 lg:ml-2">
              <li>{t("IDS_TEACHER_UNDERSTANDS_GOALS")}</li>
              <li>{t("IDS_TEACHER_SHARES_PLAN")}</li>
              <li>{t("IDS_TEACHER_MEETS_STUDENT_NEEDS")}</li>
              <li>{t("IDS_MEANINGFUL_FEEDBACK")}</li>
              <li>{t("IDS_GUIDE_NUMBER_OF_LESSONS")}</li>
            </ul>
            <li>{t("IDS_HOW_TO_HELP_STUDENTS_SET_HABITS")}</li>
            <ul className="list-disc custom-list pl-2 md:pl-2 lg:pl-2 text-justify ml-2 md:ml-2 lg:ml-2">
              <li>{t("IDS_GUIDE_STUDENT_TO_SET_HABITS")}</li>
              <li>{t("IDS_FOR_TRIAL_LESSONS")}</li>
              <p>{t("IDS_FROM_EXPERIENCE_SUGGEST_PACKAGE")}</p>
              <p>{t("IDS_SCHEDULE_NEXT_LESSON")}</p>
              <p>{t("IDS_SUGGEST_TWO_LESSONS_WEEK")}</p>
            </ul>
            <li>{t("IDS_HOW_TO_END_LESSON")}</li>
            <ul className="list-disc custom-list pl-2 md:pl-2 lg:pl-2 text-justify ml-2 md:ml-2 lg:ml-2">
              <li>{t("IDS_FEEDBACK_ON_LESSON")}</li>
              <li>{t("IDS_CLEAR_NEXT_STEPS")}</li>
              <li>{t("IDS_ENCOURAGE_COMMITMENT")}</li>
              <li>{t("IDS_ASK_STUDENT_OPINION")}</li>
              <li>{t("IDS_SET_NEXT_LESSON_GOAL")}</li>
              <li>{t("IDS_BE_POSITIVE_AND_ENTHUSIASTIC")}</li>
            </ul>
          </ul>
        </div>
      ),
    },
    {
      question: t("IDS_HOW_TO_PROMOTE_PROFILE"),
      answer: (
        <div className="text-justify">
          <p>{t("IDS_WAYS_TO_PROMOTE_PROFILE")}</p>
          <p>{t("IDS_IF_YOU_WANT_MORE_STUDENTS")}</p>
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_SOCIAL_MEDIA_SP")}</li>
            <p>{t("IDS_SOCIAL_MEDIA_PROMOTION")}</p>
          </ul>
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_PROMOTE_VIDEO_INTRO")}</li>
            <p>{t("IDS_STUDENTS_FIND_YOU_ON_YOUTUBE")}</p>
            <p>{t("IDS_IMPROVE_VIDEO_TITLE_DESCRIPTION")}</p>
          </ul>
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_FORUMS_QA_PLATFORMS")}</li>
            <p>{t("IDS_SHARE_KNOWLEDGE_ON_FORUMS")}</p>
            <p>{t("IDS_STUDENTS_RECOMMEND_YOU_ON_FORUMS")}</p>
          </ul>
          <ul className="list-disc pl-2 md:pl-2 lg:pl-2 text-justify ml-5 md:ml-5 lg:ml-5">
            <li>{t("IDS_TEACHING_BLOG")}</li>
            <p>{t("IDS_MENTION_PROFILE_IN_BLOG")}</p>
          </ul>
        </div>
      ),
    },
    {
      question: t("IDS_FINDING_STUDENTS"),
      answer: (
        <div className="text-justify">
          <p>{t("IDS_HOW_CAN_STUDENTS_FIND_ME")}</p>
          <p>{t("IDS_CLASSFORME_PLATFORM")}</p>
          <p>{t("IDS_COMPLETE_PROFILE_SET_PRICES")}</p>
        </div>
      ),
    },
  ];

  return (
    <MainLayout
      noBg
      menuSettings={MenuSettings}
      subHeader={<LeftMenuMobile menuSettings={MenuSettings} />}
    >
      <div className="bg-white md:p-5 p-2  rounded-lg">
        <p className="text-primary md:text-24-32 text-20-28 font-inter-700 leading-8">
          {t("IDS_GUIDELINES_FROM_CLASSFORME")}
        </p>
        <hr className="border md:my-4 my-3 bg-[#D1D1D1]" />
        <p className="text-center font-inter-500 text-16-24 mb-3">
          {t("IDS_NEED_HELP")}
        </p>
        <div className="flex justify-center">
          <div className="">
            <ButtonCommon
              onClick={() => {}}
              disabled={false}
              bgOnHover="#059341"
              size="s"
              title={t("IDS_CONTACT_FOR_HELP_SP")}
              buttonType="primary"
              fontSizeCustom="text-14-20"
            />
          </div>
        </div>
        <p className="text-primary md:mb-3 md:mt-5 mt-3 text-20-28 font-inter-700 text-2xl leading-8">
          {t("IDS_CLASSFORME_TEACHERS")}
        </p>
        <p className="md:text-20-28 text-16-24 font-inter-500 mb-2 md:mb-3">
          {t("IDS_BECOME_A_TEACHER")}
        </p>
        <div className="flex flex-col gap-2 md:gap-3">
          {becomeATeacher.map((item, index) => (
            <CustomAccordion key={index} data={item} />
          ))}
        </div>
        <p className="md:text-20-28 text-16-24 font-inter-500 mt-2 md:mt-[24px] mb-2 md:mb-3">
          {t("IDS_IMPROVE_YOUR_PERFORMANCE")}
        </p>
        <div className="flex flex-col gap-2 md:gap-3">
          {improveYourPerformance.map((item, index) => (
            <CustomAccordion key={index} data={item} />
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default Help;
