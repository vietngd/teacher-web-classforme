import { MenuSettingsTeachingProfile } from "@mfc/helpers/constants/constants";
import { LeftMenuMobile } from "@mfc/nobi-components/main-layout/LeftMenuMobile";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import EditCourse from "@mfc/nobi-components/teaching-profile/my-courses/components/EditCourse";

export default function Page() {
  return (
    <MainLayout
      noBg
      menuSettings={MenuSettingsTeachingProfile}
      subHeader={<LeftMenuMobile menuSettings={MenuSettingsTeachingProfile} hiddenSubMenu={true}/>}
    >
      <EditCourse />
    </MainLayout>
  );
}
