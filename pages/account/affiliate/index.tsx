import React from "react";
import { MenuSettings } from "@mfc/helpers/constants/constants";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import Affiliate from "@mfc/nobi-components/affiliate/Affiliate";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import {LeftMenuMobile} from "@mfc/nobi-components/main-layout/LeftMenuMobile";

const AffiliatePage = () => {
  return (
    <MainLayout noBg menuSettings={MenuSettings} subHeader={<LeftMenuMobile menuSettings={MenuSettings} />}>
      <Affiliate />
    </MainLayout>
  );
};

export default AffiliatePage;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}