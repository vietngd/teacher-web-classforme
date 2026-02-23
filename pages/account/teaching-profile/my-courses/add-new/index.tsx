import React from "react";
import { MenuSettingsTeachingProfile } from "@mfc/helpers/constants/constants";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import { LeftMenuMobile } from "@mfc/nobi-components/main-layout/LeftMenuMobile";
import AddNewCourse from "@mfc/nobi-components/teaching-profile/my-courses/components/AddNewCourse";

const AddNewCoursePage = () => {
  return (
    <MainLayout
      noBg
      menuSettings={MenuSettingsTeachingProfile}
      subHeader={<LeftMenuMobile
        hiddenSubMenu={true}
        menuSettings={MenuSettingsTeachingProfile}
      />}
    >
      <AddNewCourse />
    </MainLayout>
  );
};

export default AddNewCoursePage;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
