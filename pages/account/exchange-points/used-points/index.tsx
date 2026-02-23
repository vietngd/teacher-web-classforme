
import React from "react";
import {MenuSettings} from "@mfc/helpers/constants/constants";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import UsedPoints from "@mfc/nobi-components/exchange-points/UsedPoints";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import {LeftMenuMobile} from "@mfc/nobi-components/main-layout/LeftMenuMobile";

const UsedPointsPage = () => {
  return (
    <MainLayout noBg menuSettings={MenuSettings} subHeader={<LeftMenuMobile menuSettings={MenuSettings} />}>
      <UsedPoints/>
    </MainLayout>
  );
};

export default UsedPointsPage;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}