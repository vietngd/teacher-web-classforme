import serverPermission from "@mfc/helpers/utils/serverPermission";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import ReviewLesson from "@mfc/nobi-components/reviews/components/reviewClassAndLesson/ReviewLesson";

const AllMyCoursesPage = () => {
  return (
    <MainLayout hiddenLeftMenu noBg>
      <ReviewLesson />
    </MainLayout>
  );
};

export default AllMyCoursesPage;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
