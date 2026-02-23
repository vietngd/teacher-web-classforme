import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import {MenuSettings} from "@mfc/helpers/constants/constants";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import AllIncome from "@mfc/nobi-components/income/AllIncome";
import {LeftMenuMobile} from "@mfc/nobi-components/main-layout/LeftMenuMobile";

const index = () => {
  return (
    <MainLayout menuSettings={MenuSettings} subHeader={<LeftMenuMobile menuSettings={MenuSettings}/>}>
      <AllIncome/>
    </MainLayout>
  );
};

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}

export default index;
