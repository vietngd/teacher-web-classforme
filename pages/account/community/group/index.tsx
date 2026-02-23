import MyGroup from '@mfc/components/community/MyGroup'
import { MenuSettings } from '@mfc/helpers/constants/constants'
import MainLayout from '@mfc/nobi-components/main-layout/MainLayout'

export default function GroupPage() {
  return (
    <MainLayout noBg noFooter hiddenPx hiddenPy menuSettings={MenuSettings} hiddenLeftMenu>
      <MyGroup />
    </MainLayout>
  )
}
