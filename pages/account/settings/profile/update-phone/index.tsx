import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import {MenuSettings} from "@mfc/helpers/constants/constants";
import UpdatePhoneNumber from "@mfc/nobi-components/settings/profile/UpdatePhoneNumber";
import serverPermission from "@mfc/helpers/utils/serverPermission";

const index = () => {
  return (
    <MainLayout menuSettings={MenuSettings}>
      <UpdatePhoneNumber/>
    </MainLayout>
  );
};

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}

export default index;