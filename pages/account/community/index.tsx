import NewFeedPage from "@mfc/components/community/NewFeedPage";
import { MenuSettings } from "@mfc/helpers/constants/constants";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";

export default function CommunityPage() {
  return (
    <MainLayout
      noBg
      noFooter
      hiddenPx
      hiddenPy
      menuSettings={MenuSettings}
      hiddenLeftMenu
    >
      <NewFeedPage />
    </MainLayout>
  );
}
