
import React from "react";
import {MenuSettings} from "@mfc/helpers/constants/constants";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import MyGift from "@mfc/nobi-components/exchange-points/MyGift";
import {LeftMenuMobile} from "@mfc/nobi-components/main-layout/LeftMenuMobile";

const UsablePointsPage = () => {
  return (
    <MainLayout noBg menuSettings={MenuSettings} subHeader={<LeftMenuMobile menuSettings={MenuSettings} />}>
      <MyGift/>
    </MainLayout>
  );
};

export default UsablePointsPage;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}