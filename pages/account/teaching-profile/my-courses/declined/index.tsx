import React from "react";
import { MenuSettingsTeachingProfile } from "@mfc/helpers/constants/constants";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import {LeftMenuMobile} from "@mfc/nobi-components/main-layout/LeftMenuMobile";
import Declined from "@mfc/nobi-components/teaching-profile/my-courses/components/Declined";

const DeclinedPage = () => {
  return (
    <MainLayout noBg menuSettings={MenuSettingsTeachingProfile} subHeader={<LeftMenuMobile menuSettings={MenuSettingsTeachingProfile} />}>
      <Declined/>
    </MainLayout>
  );
};

export default DeclinedPage;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}