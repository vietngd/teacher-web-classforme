
import React from "react";
import {MenuSettings} from "@mfc/helpers/constants/constants";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import ReceivePoints from "@mfc/nobi-components/exchange-points/ReceivePoints";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import {LeftMenuMobile} from "@mfc/nobi-components/main-layout/LeftMenuMobile";

const ReceivePointsPage = () => {
  return (
    <MainLayout noBg menuSettings={MenuSettings} subHeader={<LeftMenuMobile menuSettings={MenuSettings} />}>
      <ReceivePoints/>
    </MainLayout>
  );
};

export default ReceivePointsPage;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}