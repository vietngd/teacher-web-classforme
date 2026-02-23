import { MenuSettingsTeachingProfile } from "@mfc/helpers/constants/constants";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import { LeftMenuMobile } from "@mfc/nobi-components/main-layout/LeftMenuMobile";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import TeacherProfile from "@mfc/nobi-components/teaching-profile/teacher-profile/TeacherProfile";
import React from "react";

const TeacherProfilePage = () => {
  return (
    <MainLayout noBg menuSettings={MenuSettingsTeachingProfile} subHeader={<LeftMenuMobile menuSettings={MenuSettingsTeachingProfile} />}>
      <TeacherProfile />
    </MainLayout>
  );
};

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
export default TeacherProfilePage;