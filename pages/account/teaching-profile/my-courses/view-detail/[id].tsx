import {MenuSettingsTeachingProfile} from "@mfc/helpers/constants/constants";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import {LeftMenuMobile} from "@mfc/nobi-components/main-layout/LeftMenuMobile";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import {CourseDetail} from "@mfc/nobi-components/teaching-profile/my-courses/components/CourseDetail";
import React from "react";

const CourseDetailPage = () => {
  return (
    <MainLayout noBg menuSettings={MenuSettingsTeachingProfile} subHeader={<LeftMenuMobile menuSettings={MenuSettingsTeachingProfile} hiddenSubMenu={true}/>}>
      <CourseDetail/>
    </MainLayout>
  );
};

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}

export default CourseDetailPage;