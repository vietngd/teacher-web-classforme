import { getLessonDetail } from "@mfc/helpers/api/course";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import LessonDetail from "@mfc/nobi-hooks/azbook/course-detail/lesson-detail/LessonDetail";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

interface Props {
  courseDetailData: any;
  resolvedUrl: string;
}

const CourseDetailPage = ({ courseDetailData }: Props) => {
  const router = useRouter();
  const { id, lessonId } = router.query;
  const title = courseDetailData?.name;
  const description = courseDetailData?.shortDescription;
  const imageUrl = courseDetailData?.imageUrl;
  const [courseDetail, setCourseDetail] = useState<any>({});

  const fetchData = async () => {
    try {
      const res: any = await getLessonDetail(lessonId as string); // has refresh token
      if (res?.data?.data) setCourseDetail(res?.data?.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    if (lessonId) fetchData();
  }, [lessonId]);
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta property="og:title" content={title} />
        <meta name="twitter:title" content={title} />
        <meta name="description" content={description} />
        <meta property="description" content={description} />
        <meta name="twitter:description" content={description} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={imageUrl} />
        <meta name="twitter:image" content={imageUrl} />
        <meta property="og:image:url" content={imageUrl} />
      </Head>
      <MainLayout noContainer hiddenPx hiddenPy hiddenLeftMenu noBg>
        <LessonDetail courseDetail={courseDetail} />
      </MainLayout>
    </>
  );
};

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}

export default CourseDetailPage;
