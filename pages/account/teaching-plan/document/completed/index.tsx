import TeachingPlanLayout from "@mfc/nobi-components/teaching-plan/components/TeachingPlanLayout";
import { CourseCompleted } from "@mfc/nobi-components/teaching-plan/documents/Completed";

export default function InprogressPage() {
  return (
    <TeachingPlanLayout>
      <CourseCompleted />
    </TeachingPlanLayout>
  );
}
