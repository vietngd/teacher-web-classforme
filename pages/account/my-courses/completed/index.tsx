import { MenuSettingsMyCourses } from "@mfc/helpers/constants/constants";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import AllMyCourses from "@mfc/nobi-components/my-courses/all/AllMyCourses";
import CoursesStatus from "@mfc/nobi-components/my-courses/courses-status/CoursesStatus";

const index = () => {
  return (
    <MainLayout
      noBg
      menuSettings={MenuSettingsMyCourses}
      subHeader={<CoursesStatus />}
    >
      <AllMyCourses statuses="ENDED,FINISHED" />
    </MainLayout>
  );
};

export default index;
export async function getServerSideProps(context: any) {
  return serverPermission(context);
}