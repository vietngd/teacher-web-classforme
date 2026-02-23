import React from "react";
import { MenuSettingsTeachingProfile } from "@mfc/helpers/constants/constants";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import { LeftMenuMobile } from "@mfc/nobi-components/main-layout/LeftMenuMobile";
import AllMyCourses from "@mfc/nobi-components/teaching-profile/my-courses/components/AllMyCourses";

const AllMyCoursesPage = () => {
  return (
    <MainLayout
      noBg
      menuSettings={MenuSettingsTeachingProfile}
      subHeader={<LeftMenuMobile menuSettings={MenuSettingsTeachingProfile} />}
    >
      <AllMyCourses />
    </MainLayout>
  );
};

export default AllMyCoursesPage;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
