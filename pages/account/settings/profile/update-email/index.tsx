import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import {MenuSettings} from "@mfc/helpers/constants/constants";
import UpdateEmail from "@mfc/nobi-components/settings/profile/UpdateEmail";
import serverPermission from "@mfc/helpers/utils/serverPermission";

const index = () => {
  return (
    <MainLayout menuSettings={MenuSettings}>
      <UpdateEmail/>
    </MainLayout>
  );
};

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
export default index;