import MainLayout from '@mfc/nobi-components/main-layout/MainLayout'
import { AssignmentDetail } from '@mfc/nobi-components/common/assignment/AssignmentDetail'
import serverPermission from '@mfc/helpers/utils/serverPermission'
export default function UploadEx() {
  return (
    <MainLayout hiddenLeftMenu>
      <AssignmentDetail />
    </MainLayout>
  )
}

export async function getServerSideProps(context: any) {
  return serverPermission(context)
}
