import React from "react";
import {MenuSettings} from "@mfc/helpers/constants/constants";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import AllPoints from "@mfc/nobi-components/exchange-points/AllPoints";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import {LeftMenuMobile} from "@mfc/nobi-components/main-layout/LeftMenuMobile";

const AllPointsPage = () => {
  return (
    <MainLayout noBg menuSettings={MenuSettings} subHeader={<LeftMenuMobile menuSettings={MenuSettings} />}>
      <AllPoints/>
    </MainLayout>
  );
};

export default AllPointsPage;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}