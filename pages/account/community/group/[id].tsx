import GroupDetailPage from '@mfc/components/community/GroupDetailPage'
import { MenuSettings } from '@mfc/helpers/constants/constants'
import MainLayout from '@mfc/nobi-components/main-layout/MainLayout'

export default function GroupDetail() {
  return (
    <MainLayout noBg noFooter hiddenPx hiddenPy menuSettings={MenuSettings} hiddenLeftMenu>
      <GroupDetailPage />
    </MainLayout>
  )
}
