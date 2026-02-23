import MainLayout from '@mfc/nobi-components/main-layout/MainLayout'
import React from 'react'
import { useRouter } from 'next/router'
import TutorClassDetail from '@mfc/nobi-components/my-courses/tutors/TutorClassDetail'

const CourseTutorsStudentDetailPage = () => {
  const router = useRouter()
  const id = router.query.id as string
  return (
    <MainLayout noBg hiddenLeftMenu>
      <TutorClassDetail classId={id} />
    </MainLayout>
  )
}

export default CourseTutorsStudentDetailPage
