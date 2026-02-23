import { MenuSettingsTeachingPlan } from "@mfc/helpers/constants/constants";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import { LeftMenuMobile } from "@mfc/nobi-components/main-layout/LeftMenuMobile";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import CoursesDetailEvaluate from "@mfc/nobi-components/my-courses/courses-detail/CoursesDetailEvaluate";

const index = () => {
  return (
    <MainLayout
      noBg hiddenLeftMenu
      subHeader={<LeftMenuMobile hiddenSubMenu menuSettings={MenuSettingsTeachingPlan} />}
    >
      <CoursesDetailEvaluate />
    </MainLayout>
  );
};

export default index;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
