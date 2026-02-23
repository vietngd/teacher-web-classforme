import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import CaretLeft from '@mfc/assests/icons/CaretLeft.svg'
import Image from 'next/image'
import { useGetDetailMyCoursesEvaluate } from '@mfc/nobi-hooks/my-courses/useGetDetailStudentClass'
import { IMyCoursesDetail } from '@mfc/helpers/interfaces/my-courses'
import LessonEvaluate from './lesson/LessonEvaluate'
import RenderLessonInfo from '@mfc/nobi-components/my-courses/courses-detail/RenderLessonInfo'
import Link from 'next/link'

const CoursesDetailEvaluate = () => {
  const router = useRouter()
  const { id } = router.query
  const [requestGetDetailMyCourses] = useGetDetailMyCoursesEvaluate()

  const [loading, setLoading] = useState<boolean>(true)
  const [myCoursesDetail, setMyCoursesDetail] = useState<IMyCoursesDetail>()
  const refetch = async () => {
    await requestGetDetailMyCourses(
      id as string,
      setLoading,
      (data: any) => {
        setMyCoursesDetail(data || [])
      },
      () => {}
    )
  }
  useEffect(() => {
    if (id) {
      refetch()
    }
  }, [id])

  const renderBackLink = () => {
    const status = myCoursesDetail?.status
    let link = '/account/teaching-plan/document/in-progress'
    if (status === 'IN_PROGRESS') {
      link = '/account/teaching-plan/document/in-progress'
    } else if (status === 'UPCOMING') {
      link = '/account/teaching-plan/document/upcoming'
    } else if (status === 'ENDED' || status === 'FINISHED') {
      link = '/account/teaching-plan/document/completed'
    }
    return (
      <Link href={link}>
        <Image
          src={CaretLeft.src}
          alt=""
          className="w-4 h-4 md:w-6 md:h-6 r-1 md:mr-2 cursor-pointer"
          width={16}
          height={16}
        />
      </Link>
    )
  }

  return (
    <div className="w-full pb-4 md:pb-3">
      {!loading && myCoursesDetail && (
        <div className={'flex flex-col items-start gap-4'}>
          <div className="flex flex-row items-center">
            {renderBackLink()}
            <div className="text-16-24 md:text-24-32 font-inter-700 text-sec-8">{myCoursesDetail?.name}</div>
          </div>

          <div className={'bg-white px-[16px] py-[12px] rounded-[8px] w-full'}>
            <RenderLessonInfo coursesDetail={myCoursesDetail} />
          </div>

          <div className={'bg-white px-[16px] py-[12px] rounded-[8px] w-full'}>
            <LessonEvaluate refetch={refetch} data={myCoursesDetail?.lessons || []} />
          </div>
        </div>
      )}
    </div>
  )
}

export default CoursesDetailEvaluate
