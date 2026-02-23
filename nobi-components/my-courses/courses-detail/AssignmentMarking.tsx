import IcBirdMac from "@mfc/assests/icons/ic_bird_mac.svg";
import { Lesson } from "@mfc/helpers/interfaces/Lesson";
import { isEmpty } from "@mfc/helpers/utils/common";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import Exercise from "./exercise/Exercise";
import { useRouter } from "next/router";

const AssignmentMarking = ({
  assignments,
  lessonSelected,
  courseId,
  fetchData,
}: {
  assignments: any[];
  lessonSelected: Lesson;
  courseId: string;
  fetchData: () => void;
}) => {
  const t = useTranslations("");
  const router = useRouter();

  return (
    <div className="w-full bg-white rounded-lg h-full p-4">
      {!isEmpty(
        assignments?.find((item) => item.lessonId === lessonSelected?.id)
      ) ? (
        <Exercise
          fetchData={fetchData}
          lessonSelected={lessonSelected}
          data={assignments}
        />
      ) : (
        <div className="w-full flex flex-col gap-2">
          <div className="text-14-20 md:text-24-32 font-inter-700 text-black">
            {t("IDS_MARK_ASSIGNMENT")}{" "}
          </div>
          <div
            className={"px-6 md:px-[80px]  flex flex-col items-center gap-3"}
          >
            <Image
              src={IcBirdMac.src}
              alt={""}
              width={160}
              height={160}
              className={"w-[100px] h-[100px] md:w-[160px] md:h-[160px]"}
            />
            <div
              className={
                "md:flex md:flex-col text-center items-center font-inter-700 text-16-24 md:text-20-28"
              }
            >
              <span>{t("IDS_NO_ASSIGNMENTS_CREATED_DESCRIPTION")}</span>
            </div>
            <div>
              <ButtonCommon
                onClick={() => {
                  router.push(
                    {
                      pathname: router.pathname,
                      query: {
                        ...router.query,
                        tab: "lecture-assignment",
                      },
                    },
                    undefined,
                    { shallow: true }
                  );
                }}
                title={t("IDS_CREATE_ASSIGNMENT")}
                size="mini"
                disabled={false}
                bgOnHover={"#059341"}
                buttonType={"primary"}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignmentMarking;
