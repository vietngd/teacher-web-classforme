import { MenuSettingsMyCourses } from '@mfc/helpers/constants/constants'
import MainLayout from '@mfc/nobi-components/main-layout/MainLayout'
import React from 'react'
import { useRouter } from 'next/router'
import MyCourseTutors from '@mfc/nobi-components/my-courses/tutors/MyCourseTutors'
import CoursesStatus from '@mfc/nobi-components/my-courses/courses-status/CoursesStatus'

const CourseTutorsPage = () => {
  const router = useRouter()
  const { status } = router.query
  return (
    <MainLayout
      noBg
      subHeader={<CoursesStatus />}
      menuSettings={MenuSettingsMyCourses}
    >
      <MyCourseTutors status={status as string} />
    </MainLayout>
  )
}

export default CourseTutorsPage

