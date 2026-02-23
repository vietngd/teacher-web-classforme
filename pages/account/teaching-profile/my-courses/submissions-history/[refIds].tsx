import { MenuSettingsTeachingProfile } from "@mfc/helpers/constants/constants";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import { LeftMenuMobile } from "@mfc/nobi-components/main-layout/LeftMenuMobile";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import { ListSubmission } from "@mfc/nobi-components/teaching-profile/my-courses/components/ListSubmission";

const SubmissionsHistory = () => {
  return (
    <MainLayout
      noBg
      menuSettings={MenuSettingsTeachingProfile}
      subHeader={<LeftMenuMobile menuSettings={MenuSettingsTeachingProfile} hiddenSubMenu={true}/>}
    >
      <ListSubmission />
    </MainLayout>
  );
};

export default SubmissionsHistory;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
