import serverPermission from "@mfc/helpers/utils/serverPermission";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import AllMyReviews from "@mfc/nobi-components/reviews/components/AllMyReviews";

const AllMyCoursesPage = () => {
  return (
    <MainLayout hiddenLeftMenu noBg>
      <AllMyReviews />
    </MainLayout>
  );
};

export default AllMyCoursesPage;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
