import { MenuSettingsMyCourses } from "@mfc/helpers/constants/constants";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import StudentList from "@mfc/nobi-components/my-courses/student-detail/StudentList";

const index = () => {
  return (
    <MainLayout noBg menuSettings={MenuSettingsMyCourses}>
      <StudentList />
    </MainLayout>
  );
};

export default index;
export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
