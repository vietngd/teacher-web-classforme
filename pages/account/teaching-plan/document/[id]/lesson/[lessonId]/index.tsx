import { MenuSettingsTeachingPlan } from '@mfc/helpers/constants/constants'
import serverPermission from '@mfc/helpers/utils/serverPermission'
import { LeftMenuMobile } from '@mfc/nobi-components/main-layout/LeftMenuMobile'
import MainLayout from '@mfc/nobi-components/main-layout/MainLayout'
import LessonDetail from '@mfc/nobi-components/my-courses/courses-detail/lesson/LessonDetail'

const index = () => {
  return (
    <MainLayout
      noBg
      hiddenLeftMenu
      subHeader={<LeftMenuMobile hiddenSubMenu menuSettings={MenuSettingsTeachingPlan} />}
    >
      <LessonDetail />
    </MainLayout>
  )
}

export default index

export async function getServerSideProps(context: any) {
  return serverPermission(context)
}
