import serverPermission from "@mfc/helpers/utils/serverPermission";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import ReviewClass from "@mfc/nobi-components/reviews/components/reviewClassAndLesson/ReviewClass";

const AllMyCoursesPage = () => {
  return (
    <MainLayout hiddenLeftMenu noBg>
      <ReviewClass />
    </MainLayout>
  );
};

export default AllMyCoursesPage;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
