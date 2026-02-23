import React from "react";
import { MenuSettingsTeachingProfile } from "@mfc/helpers/constants/constants";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import {LeftMenuMobile} from "@mfc/nobi-components/main-layout/LeftMenuMobile";
import Approving from "@mfc/nobi-components/teaching-profile/my-courses/components/Approving";

const ApprovedPage = () => {
  return (
    <MainLayout noBg menuSettings={MenuSettingsTeachingProfile} subHeader={<LeftMenuMobile menuSettings={MenuSettingsTeachingProfile} />}>
      <Approving/>
    </MainLayout>
  );
};

export default ApprovedPage;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}