import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import {MenuSettings} from "@mfc/helpers/constants/constants";
import PaymentsInfo from "@mfc/nobi-components/settings/payment-info/PaymentsInfo";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import {LeftMenuMobile} from "@mfc/nobi-components/main-layout/LeftMenuMobile";
import React from "react";

const PaymentInfoPage = () => {
  return (
    <MainLayout menuSettings={MenuSettings} subHeader={<LeftMenuMobile menuSettings={MenuSettings} />}>
      <PaymentsInfo/>
    </MainLayout>
  );

};

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}

export default PaymentInfoPage;
