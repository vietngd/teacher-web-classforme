import React from "react";
import { MenuSettings } from "@mfc/helpers/constants/constants";
import MainLayout from "@mfc/nobi-components/main-layout/MainLayout";
import Chat from "@mfc/nobi-components/chat/Chat";
import serverPermission from "@mfc/helpers/utils/serverPermission";
import { ButtonCommon } from "@mfc/nobi-components/common/button/Button";
import { useRouter } from "next/router";

const ChatPage = () => {
  return (
    <MainLayout
      noBg
      hiddenLeftMenu
      noFooter
      hiddenPx
      hiddenPy
      menuSettings={MenuSettings}
      isChat
    >
      <Chat source="TEACHER" />
    </MainLayout>
  );
};

export default ChatPage;

export async function getServerSideProps(context: any) {
  return serverPermission(context);
}
