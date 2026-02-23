import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import {MenuSettings} from "@mfc/helpers/constants/constants";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import TransactionHistory from "@mfc/nobi-components/income/TransactionHistory";
import {LeftMenuMobile} from "@mfc/nobi-components/main-layout/LeftMenuMobile";

const index = () => {
  return (
    <MainLayout menuSettings={MenuSettings} subHeader={<LeftMenuMobile menuSettings={MenuSettings}/>}>
      <TransactionHistory/>
    </MainLayout>
  );
};

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}

export default index;
