import React from 'react'
import { useRouter } from 'next/router'
import MyCourseTutors from '@mfc/nobi-components/my-courses/tutors/MyCourseTutors'
import TeachingPlanLayout from '@mfc/nobi-components/teaching-plan/components/TeachingPlanLayout'

const DocumentTutorsPage = () => {
  const router = useRouter()
  const { status } = router.query
  return (
    <TeachingPlanLayout>
      <MyCourseTutors status={status as string} />
    </TeachingPlanLayout>
  )
}

export default DocumentTutorsPage
