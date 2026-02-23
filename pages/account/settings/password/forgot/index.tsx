
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import { MenuSettings } from "@mfc/helpers/constants/constants";
import ForgotPassword from "@mfc/nobi-components/settings/password/forgot-password/ForgotPassword";
// import serverPermission from "@mfc/helpers/utils/serverPermission";
import { SSO_URL } from "@mfc/helpers/utils/oauth2";

const index = () => {
  return (
    <MainLayout menuSettings={MenuSettings}>
      <ForgotPassword />
    </MainLayout>
  );

};

export async function getServerSideProps(context: any) {
  return {
    redirect: {
      permanent: true,
      destination: `${SSO_URL}/forgot-password`,
    },
  }
  // return serverPermission(context);
}
export default index;
