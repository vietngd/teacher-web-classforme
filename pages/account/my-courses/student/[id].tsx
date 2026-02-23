import React from "react";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import StudentDetail from "@mfc/nobi-components/my-courses/student-detail/StudentDetail";
import serverPermission from "@mfc/helpers/utils/serverPermission";

const StudentDetailPage = () => {
  return (
    <MainLayout noBg hiddenLeftMenu>
      <StudentDetail />
    </MainLayout>
  );
};

export default StudentDetailPage;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}