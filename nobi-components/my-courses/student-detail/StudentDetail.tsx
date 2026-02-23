import CaretLeft from "@mfc/assests/icons/CaretLeft.svg";
import { Class, IClassesStudent } from "@mfc/helpers/interfaces/my-courses";
import StudentTable from "@mfc/nobi-components/my-courses/student-detail/StudentTable";
import { useGetDetailStudent } from "@mfc/nobi-hooks/my-courses/useGetDetailStudent";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import IcBirdMac from "@mfc/assests/icons/ic_bird_mac.svg";
import { isEmpty } from "@mfc/helpers/utils/common";

const StudentDetail = () => {
  const t = useTranslations("");
  const router = useRouter();
  const { id } = router.query;
  const [requestGetDetailStudent] = useGetDetailStudent();

  const [loading, setLoading] = useState<boolean>(true);
  const [studentDetail, setStudentDetail] = useState<IClassesStudent | null>(
    null
  );

  useEffect(() => {
    if (id) {
      requestGetDetailStudent(
        id as string,
        setLoading,
        (data: IClassesStudent) => {
          setStudentDetail(data);
        },
        () => {}
      ).then((r) => {});
    }
  }, [id]);

  const onBack = () => {
    router.back();
  };

  return (
    <div className="w-full pb-4 md:pb-3">
      {!loading && (
        <div className={"flex flex-col gap-4 md:gap-3"}>
          <div className={"flex flex-col items-start gap-4"}>
            <div className="flex flex-row items-center pb-2">
              <Image
                src={CaretLeft.src}
                alt=""
                className="w-4 h-4 md:w-6 md:h-6 r-1 md:mr-2 cursor-pointer"
                width={16}
                height={16}
                onClick={onBack}
              />
              <div className="text-16-24 md:text-24-32 font-inter-700 text-primary">
                {studentDetail?.student?.name}
              </div>
            </div>
            {isEmpty(studentDetail?.classes) ? (
              <div className="w-full flex flex-col gap-2">
                <div
                  className={
                    "px-6 md:px-[80px]  flex flex-col items-center gap-3"
                  }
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
                    <span>{t("IDS_NO_LESSON_FOUND")}</span>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {studentDetail?.classes.map((item: Class, index: number) => {
                  return (
                    <StudentTable
                      isOneClass={studentDetail?.classes.length == 1}
                      id={item.id}
                      title={item.name}
                      data={item.lessons || []}
                    />
                  );
                })}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDetail;
