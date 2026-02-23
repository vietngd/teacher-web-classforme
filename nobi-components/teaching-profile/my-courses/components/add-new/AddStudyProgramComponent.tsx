import {MyCoursesDetail} from "@mfc/helpers/interfaces/myTeacherCourses";
import {getRandomInt, isEmpty} from "@mfc/helpers/utils/common";
import CustomInputTextComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/CustomInputTextComponent";
import TitleComponent from "@mfc/nobi-components/teaching-profile/teacher-profile/components/TitleComponent";
import { useTranslations } from "next-intl";
import {useEffect, useState} from "react";

interface Props {
  dataUser: MyCoursesDetail | null;
  setDataUser: Function;
  setValidate: Function;
  validate: any;
  isCopy?: boolean;
}

const AddStudyProgramComponent = (props: Props) => {
  const {
    dataUser,
    setDataUser,
    setValidate,
    validate,
    isCopy = false,
  } = props;
  const t = useTranslations();
  function onValidateLesson(data: any) {
    (data.lessons || []).forEach((item: any, idx: any) => {
      if (isEmpty(item?.name)) {
        validate["lesson"][idx] = {
          isError: true,
          message: t("IDS_ENTER_TITLE_PLACEHOLDER"),
          checkRules: true,
        };
      } else {
        validate["lesson"][idx] = {
          isError: false,
          message: "",
          checkRules: true,
        };
      }
      setValidate({
        ...validate,
      });
    });
  }


  useEffect(() => {
    const listId = dataUser?.schedules?.map((it: any) => it?.index);
    if (!isCopy) {
      setDataUser((prev: any) => {
        prev["lessons"] = [
          {
            index: getRandomInt(1, 1000000000, listId),
            name: "",
            description: "",
          },
        ];
        return {...prev};
      });
    }
  }, []);

  const onAddLesson = (e: any) => {
    onValidateLesson(dataUser);
    const listId = dataUser?.schedules?.map((it: any) => it?.index);
    setDataUser((prev: any) => {
      prev["lessons"] = [
        ...prev["lessons"],
        {
          index: getRandomInt(1, 1000000000, listId),
          name: "",
          description: "",
        },
      ];
      return {...prev};
    });
  };

  const onChangeLesson = (idx: number, value: any) => {
    if (dataUser && dataUser.lessons?.length) {
      dataUser.lessons[dataUser.lessons.findIndex((item: any) => item.index === idx)].name = value;
    }
    setDataUser({
      ...dataUser
    })
    onValidateLesson(dataUser);
  };

  const onDeleteLesson = (idx: number, indexInput: number) => {
    setDataUser((prev: any) => {
      prev["lessons"] = prev["lessons"].filter((e: any, index: any) => {
        return e.index !== idx;
      });
      return {...prev};
    });
    validate["lesson"][indexInput] = {
      isError: false,
      message: "",
      checkRules: true,
    };
    setValidate({
      ...validate,
    });
  };

  return (
    <div className="py-4 md:py-5 border-b border-gray-1D border-dashed	">
      <TitleComponent title={`3. ${t("IDS_COURSE_PROGRAM")}`}>
        <div className="flex flex-col gap-3 md:gap-4">
          {dataUser?.lessons && dataUser.lessons.length
            ? dataUser?.lessons.map((item: any, idx: number) => {
              return (
                <CustomInputTextComponent
                  key={item.index}
                  indexItem={item.index}
                  indexInput={idx}
                  label={`${t("IDS_SESSIONS_SHORT_CAP")} ${idx + 1}`}
                  attribute={"lesson"}
                  dataAttribute={item.name}
                  onChangeCallback={onChangeLesson}
                  onDeleteCallback={onDeleteLesson}
                  data={dataUser}
                  setValidate={setValidate}
                  validate={validate}
                  placeholder={t("IDS_ENTER_LESSON_TITLE")}
                  maxLength={60}
                  canDelete={(dataUser?.lessons.length == 1 && idx == 0) ? false : true}
                  multiValidate
                  isRequired={idx == 0 ? true : false}
                />
              );
            })
            : null}
          <button
            className="flex gap-1 text-14-20 font-inter-500 text-secondaryV3"
            onClick={onAddLesson}
          >
            <p>+</p>
            <p className="underline" style={{textUnderlineOffset: "2px"}}>
              {t("IDS_ADD_LESSON")}
            </p>
          </button>
        </div>
      </TitleComponent>
    </div>
  );
};

export default AddStudyProgramComponent;
