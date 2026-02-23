import serverPermission from "@mfc/helpers/utils/serverPermission";
import TeachingSchedule from "@mfc/nobi-components/teaching-plan/schedule/TeachingSchedule";
import React from "react";
import TeachingPlanLayout from "@mfc/nobi-components/teaching-plan/components/TeachingPlanLayout";

const index = () => {
  return (
    <TeachingPlanLayout>
      <TeachingSchedule />
    </TeachingPlanLayout>
  );
};

export default index;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
