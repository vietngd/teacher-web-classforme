import {
  getCourseSaleDetail,
  getCourseSaleReviews,
} from "@mfc/helpers/api/course";
import { TEACHER_TOKEN } from "@mfc/helpers/constants/constants";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import CourseDetail from "@mfc/nobi-hooks/azbook/course-detail/CourseDetail";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const CourseDetailPage = () => {
  const router = useRouter();
  const { id, preview, signature } = router.query;
  const [courseDetail, setCourseDetail] = useState<any>({});

  const title = courseDetail?.name;
  const description = courseDetail?.shortDescription;
  const imageUrl = courseDetail?.imageUrl;

  const fetchData = async () => {
    try {
      const res: any = await getCourseSaleDetail(
        id as string,
        undefined,
        preview as string,
        signature as string
      ); // has refresh token
      if (res?.data?.data) setCourseDetail(res?.data?.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    if (id) fetchData();
  }, [id]);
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
        <CourseDetail courseDetail={courseDetail} />
      </MainLayout>
    </>
  );
};

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}

export default CourseDetailPage;
