import React from "react";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import CoursesDetail from "@mfc/nobi-components/my-courses/courses-detail/CoursesDetail";
import serverPermission from "@mfc/helpers/utils/serverPermission";

const MyCoursesDetailPage = () => {
  return (
    <MainLayout noBg hiddenLeftMenu>
      <CoursesDetail />
    </MainLayout>
  );
};

export default MyCoursesDetailPage;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}