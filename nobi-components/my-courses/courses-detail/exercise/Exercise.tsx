import { Assignment } from "@mfc/helpers/interfaces/my-courses";
import ExerciseTableTeacher from "@mfc/nobi-components/my-courses/courses-detail/exercise/ExcerciseTableTeacher";
import dayjs from "dayjs";
import { useTranslations } from "next-intl";
import ExerciseTable from "./ExcerciseTable";

interface Props {
  data: Array<Assignment>;
  lessonSelected: any;
  fetchData: () => void;
}

const Exercise = ({ lessonSelected, data, fetchData }: Props) => {
  const assignment: Assignment | undefined = data.find(
    (item) => item.lessonId == lessonSelected?.id
  );
  const t = useTranslations();
  return (
    <div className="w-full h-full flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div className="text-14-20 md:text-24-32 font-inter-700 text-black">
          {t("IDS_MARK_ASSIGNMENT")}{" "}
        </div>
        {assignment?.endAt && (
          <div className="text-14-20 font-inter-400  text-[#454545]">
            {t("IDS_DEADLINE_SUBMIT_ASSIGNMENT")}:{" "}
            <span className=" text-black">
              {dayjs(assignment?.endAt).format("HH:mm DD/MM/YYYY")}
            </span>
          </div>
        )}
      </div>
      <ExerciseTable data={assignment} fetchData={fetchData} />
    </div>
  );
};

export default Exercise;
