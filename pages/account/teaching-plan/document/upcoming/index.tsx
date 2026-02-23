import TeachingPlanLayout from "@mfc/nobi-components/teaching-plan/components/TeachingPlanLayout";
import { CourseUpcoming } from "@mfc/nobi-components/teaching-plan/documents/Upcoming";

export default function InprogressPage() {
  return (
    <TeachingPlanLayout>
      <CourseUpcoming />
    </TeachingPlanLayout>
  );
}
