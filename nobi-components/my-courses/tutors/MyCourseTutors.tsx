import React, { useEffect, useState } from "react";
import MyCourseTutorTable from "@mfc/nobi-components/my-courses/tutors/MyCourseTutorTable";
import { getTutorClass } from "@mfc/helpers/api/my-courses";
import { usePathname } from "next/navigation";
import MyCourseEmpty from "@mfc/nobi-components/my-courses/tutors/MyCourseEmpty";

interface Props {
  status: string;
}

const PAGE_SIZE = 10;
const PAGE_SIZE_ALL = 5;

const MyCourseTutors = ({ status }: Props) => {
  const [courseInProgress, setCourseInProgress] = useState<{
    items: any[];
    total: number;
  }>({
    items: [],
    total: 0,
  });
  const [courseFinished, setCourseFinished] = useState<{
    items: any[];
    total: number;
  }>({
    items: [],
    total: 0,
  });
  const [coursePending, setCoursePending] = useState<{
    items: any[];
    total: number;
  }>({
    items: [],
    total: 0,
  });
  const [pageInProgress, setPageInProgress] = useState<number>(1);
  const [pageFinished, setPageFinished] = useState<number>(1);
  const [pagePending, setPagePending] = useState<number>(1);

  async function fetchTutorClassInProgress({ page, size }: any) {
    try {
      const res = await getTutorClass({
        page: page - 1,
        size,
        statuses: "IN_PROGRESS",
      });
      const data = res.data?.data;
      if (data) {
        setCourseInProgress(data);
      }
    } catch (err: any) {
      console.log(err);
    }
  }

  async function fetchTutorClassFinished({ page, size }: any) {
    try {
      const res = await getTutorClass({
        page: page - 1,
        size,
        statuses: "FINISHED",
      });
      const data = res.data?.data;
      if (data) {
        setCourseFinished(data);
      }
    } catch (err: any) {
      console.log(err);
    }
  }

  async function fetchTutorClassPending({ page, size }: any) {
    try {
      const res = await getTutorClass({
        page: page - 1,
        size,
        statuses: "PENDING",
      });
      const data = res.data?.data;
      if (data) {
        setCoursePending(data);
      }
    } catch (err: any) {
      console.log(err);
    }
  }

  useEffect(() => {
    if (status === "all") {
      fetchTutorClassInProgress({ page: 1, size: PAGE_SIZE_ALL });
      fetchTutorClassFinished({ page: 1, size: PAGE_SIZE_ALL });
    }
  }, [status]);

  useEffect(() => {
    if (status === "in-progress") {
      fetchTutorClassInProgress({ page: pageInProgress, size: PAGE_SIZE });
    }
  }, [status, pageInProgress]);

  useEffect(() => {
    if (status === "completed") {
      fetchTutorClassFinished({ page: pageFinished, size: PAGE_SIZE });
    }
  }, [status, pageFinished]);

  useEffect(() => {
    if (status === "pending") {
      fetchTutorClassPending({ page: pagePending, size: PAGE_SIZE });
    }
  }, [status, pagePending]);

  return (
    <div className="flex flex-col md:gap-6 gap-4">
      {status?.toUpperCase() === "ALL" && (
        <>
          {courseInProgress.total === 0 && courseFinished.total === 0 ? (
            <div className={"bg-white p-[16px] rounded-[8px]"}>
              <MyCourseEmpty subTitle="Bạn chưa có lớp học nào." />
            </div>
          ) : (
            <>
              <MyCourseTutorTable
                title={"Lớp học đang diễn ra"}
                {...courseInProgress}
                viewMoreLink={"/account/my-courses/tutors/in-progress"}
                emptyTitle={"Bạn không có lớp học nào đang diễn ra."}
              />
              <MyCourseTutorTable
                title={"Lớp học đã hoàn thành"}
                {...courseFinished}
                viewMoreLink={"/account/my-courses/tutors/completed"}
                emptyTitle={"Bạn chưa hoàn thành lớp học nào."}
              />
            </>
          )}
        </>
      )}

      {status?.toUpperCase() === "IN-PROGRESS" && (
        <MyCourseTutorTable
          title={"Lớp học đang diễn ra"}
          {...courseInProgress}
          currentPage={pageInProgress}
          pageSize={PAGE_SIZE}
          handleChangePage={(newPage) => setPageInProgress(newPage)}
          emptyTitle={"Bạn không có lớp học nào đang diễn ra."}
        />
      )}
      {status?.toUpperCase() === "COMPLETED" && (
        <MyCourseTutorTable
          title={"Lớp học đã hoàn thành"}
          {...courseFinished}
          currentPage={pageFinished}
          pageSize={PAGE_SIZE}
          handleChangePage={(newPage) => setPageFinished(newPage)}
          emptyTitle={"Bạn chưa hoàn thành lớp học nào."}
        />
      )}
      {status?.toUpperCase() === "PENDING" && (
        <MyCourseTutorTable
          title={"Lớp học chưa diễn ra"}
          {...coursePending}
          currentPage={pagePending}
          pageSize={PAGE_SIZE}
          handleChangePage={(newPage) => setPagePending(newPage)}
          emptyTitle={"Bạn chưa có lớp học nào chưa diễn ra."}
        />
      )}
    </div>
  );
};
export default MyCourseTutors;
