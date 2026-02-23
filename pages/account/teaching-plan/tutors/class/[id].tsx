import MainLayout from '@mfc/nobi-components/main-layout/MainLayout'
import React from 'react'
import { useRouter } from 'next/router'
import DocumentTutorClassDetail from '@mfc/nobi-components/teaching-plan/tutor/DocumentTutorClassDetail'

const DocumentTutorsStudentDetailPage = () => {
  const router = useRouter()
  const id = router.query.id as string
  return (
    <MainLayout noBg hiddenLeftMenu>
      <DocumentTutorClassDetail classId={id} />
    </MainLayout>
  )
}

export default DocumentTutorsStudentDetailPage
