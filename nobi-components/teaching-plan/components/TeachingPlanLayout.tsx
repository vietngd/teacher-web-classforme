import { MenuSettingsTeachingPlan } from "@mfc/helpers/constants/constants";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import { LeftMenuMobile } from "@mfc/nobi-components/main-layout/LeftMenuMobile";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import React from "react";
import TeachingPlanLeftMenu from "@mfc/nobi-components/teaching-plan/components/TeachingPlanLeftMenu";

interface Props {
  children: React.ReactNode | React.ReactElement;
}
const TeachingPlanLayout = ({ children }: Props) => {
  return (
    <MainLayout
      hiddenLeftMenu
      subHeader={<LeftMenuMobile menuSettings={MenuSettingsTeachingPlan} />}
    >
      <div className="flex flex-1 gap-4">
        <div className="hidden md:flex md:w-[212px] flex-col h-full">
          <TeachingPlanLeftMenu />
        </div>
        <div className="w-full md:w-[calc(100%_-_228px)]">
          {children}
        </div>
      </div>
    </MainLayout>
  );
};

export default TeachingPlanLayout;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
