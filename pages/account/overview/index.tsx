import { MenuSettings } from "@mfc/helpers/constants/constants";
import serverProps from "@mfc/helpers/utils/serverProps";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import Overview from "@mfc/nobi-components/overview/Overview";
import React from "react";

const index = () => {
  return (
    <MainLayout hiddenLeftMenu noBg menuSettings={MenuSettings}>
      <Overview />
    </MainLayout>
  );
};

export default index;
export async function getServerSideProps(context: any) {
  return serverProps(context)
}