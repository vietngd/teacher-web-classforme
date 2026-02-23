import { MenuSettingsMyCourses } from "@mfc/helpers/constants/constants";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import React from "react";
import AllMyCourses from "@mfc/nobi-components/my-courses/all/AllMyCourses";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import CoursesStatus from "@mfc/nobi-components/my-courses/courses-status/CoursesStatus";

const index = () => {
  return (
    <MainLayout
      noBg
      menuSettings={MenuSettingsMyCourses}
      subHeader={<CoursesStatus />}
    >
      <AllMyCourses statuses={undefined} />
    </MainLayout>
  );
};

export default index;
export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
