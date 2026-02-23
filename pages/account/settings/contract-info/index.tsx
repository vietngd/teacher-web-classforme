import { MenuSettings } from "@mfc/helpers/constants/constants";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import { LeftMenuMobile } from "@mfc/nobi-components/main-layout/LeftMenuMobile";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import ContractInfo from "@mfc/nobi-components/settings/contract-info/ContractInfo";

const PaymentInfoPage = () => {
  return (
    <MainLayout
      menuSettings={MenuSettings}
      subHeader={<LeftMenuMobile menuSettings={MenuSettings} />}
    >
      <ContractInfo />
    </MainLayout>
  );
};

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}

export default PaymentInfoPage;
