import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import {MenuSettings} from "@mfc/helpers/constants/constants";
import Profile from "@mfc/nobi-components/settings/profile/Profile";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import {LeftMenuMobile} from "@mfc/nobi-components/main-layout/LeftMenuMobile";
import React from "react";

const index = () => {
  return (
    <MainLayout menuSettings={MenuSettings} subHeader={<LeftMenuMobile menuSettings={MenuSettings} />}>
      <Profile/>
    </MainLayout>
  );
};

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}

export default index;
