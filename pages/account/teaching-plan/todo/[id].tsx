import serverPermission from "@mfc/helpers/utils/serverPermission";
import CoursesDetailEvaluate from "@mfc/nobi-components/my-courses/courses-detail/CoursesDetailEvaluate";
import TeachingPlanLayout from "@mfc/nobi-components/teaching-plan/components/TeachingPlanLayout";

const index = () => {
  return (
    <TeachingPlanLayout>
      <CoursesDetailEvaluate />
    </TeachingPlanLayout>
  );
};

export default index;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
