import {MenuSettings} from "@mfc/helpers/constants/constants";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import Statistical from "@mfc/nobi-components/statistic/Statistic";
import React from "react";

const index = () => {
  return (
    <MainLayout hiddenLeftMenu noBg menuSettings={MenuSettings}>
      <Statistical/>
    </MainLayout>
  );
};

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
export default index;