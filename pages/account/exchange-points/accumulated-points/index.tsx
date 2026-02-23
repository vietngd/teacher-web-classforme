
import React from "react";
import {MenuSettings} from "@mfc/helpers/constants/constants";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import AccumulatedPoints from "@mfc/nobi-components/exchange-points/AccumulatedPoints";
import {LeftMenuMobile} from "@mfc/nobi-components/main-layout/LeftMenuMobile";

const AllPointsPage = () => {
  return (
    <MainLayout noBg menuSettings={MenuSettings} subHeader={<LeftMenuMobile menuSettings={MenuSettings} />}>
      <AccumulatedPoints/>
    </MainLayout>
  );
};

export default AllPointsPage;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}