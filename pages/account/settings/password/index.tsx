import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import { MenuSettings } from "@mfc/helpers/constants/constants";
import EditPassword from "@mfc/nobi-components/settings/password/EditPassword";
// import serverPermission from "@mfc/helpers/utils/serverPermission";
import { LeftMenuMobile } from "@mfc/nobi-components/main-layout/LeftMenuMobile";
import React from "react";
import { SSO_URL } from "@mfc/helpers/utils/oauth2";

const index = () => {
  return (
    <MainLayout menuSettings={MenuSettings} subHeader={<LeftMenuMobile menuSettings={MenuSettings} />}>
      <EditPassword />
    </MainLayout>
  );

};

export async function getServerSideProps(context: any) {
  return {
    redirect: {
      permanent: true,
      destination: `${SSO_URL}/change-password`,
    },
  }
  // return serverPermission(context);
}
export default index;
