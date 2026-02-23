import serverPermission from "@mfc/helpers/utils/serverPermission";
import TeachingPlanLayout from "@mfc/nobi-components/teaching-plan/components/TeachingPlanLayout";
import { TodoNow } from "@mfc/nobi-components/teaching-plan/todo-now/Todonow";
import React from "react";

const index = () => {
  return (
    <TeachingPlanLayout>
      <TodoNow />
    </TeachingPlanLayout>
  );
};

export default index;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
