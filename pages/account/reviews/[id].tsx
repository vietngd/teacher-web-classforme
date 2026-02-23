import serverPermission from "@mfc/helpers/utils/serverPermission";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import ReviewDetail from "@mfc/nobi-components/reviews/components/ReviewDetail";

const AllMyCoursesPage = () => {
  return (
    <MainLayout hiddenLeftMenu noBg>
      <ReviewDetail />
    </MainLayout>
  );
};

export default AllMyCoursesPage;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
