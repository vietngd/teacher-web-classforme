import CaretLeft from '@mfc/assests/icons/CaretLeft.svg'
import { useGetStudentAssignment } from '@mfc/nobi-hooks/my-courses/useGetStudentAssignment'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'
import AssignmentFile from './AssignmentFile'
import LessonInfo from './LessonInfo'
import Link from 'next/link'
import BasicButton from '@mfc/components/common/v3/BasicButton'
import { useTranslations } from 'next-intl'

export function AssignmentDetail() {
  const router = useRouter()
  const { assignmentId } = router.query
  const [loading, setLoading] = useState<boolean>(true)
  const [assigmentDetail, setAssignmentDetail] = useState<any>()
  const [requestGetStudentAssignment] = useGetStudentAssignment()
  const fileRef = useRef<HTMLInputElement>(null)
  const [submitedFiles, setSubmitedFiles] = useState<any>([])
  const [uploadedFiles, setUploadedFiles] = useState<any>([])
  const t = useTranslations()
  const getDetailAssignment = async () => {
    requestGetStudentAssignment(
      assignmentId as string,
      setLoading,
      (data: any) => {
        setAssignmentDetail(data)
        setSubmitedFiles(data?.studentAssignment?.suggestionFiles || [])
      },
      (err: any) => {}
    ).then((r) => {})
  }

  useEffect(() => {
    if (assignmentId) {
      getDetailAssignment().then((r) => {})
    }
  }, [assignmentId])

  return (
    <div>
      {!loading && (
        <div className="bg-white p-5">
          <div className={'flex items-center gap-2 pb-2 justify-between'}>
            <div className={'flex items-center gap-[8px]'}>
              <Link href={`/account/my-courses/${router.query.id}`}>
                <Image className="cursor-pointer" src={CaretLeft.src} alt="" width={24} height={24} />
              </Link>
              <p className="text-primary font-inter-700 md:text-24-32">{assigmentDetail?.student?.name}</p>
            </div>
            <div>
              {assigmentDetail?.student?.id && (
                ///account/my-courses/student/${id}
                <Link href={`/account/my-courses/student/${assigmentDetail?.student?.id}`}>
                  <BasicButton variant={'outlined'} color={'pink'} size={'md'}>
                    <span className={'text-14-20'}>{t('IDS_VIEW_STUDY_PROGRESS')} </span>
                  </BasicButton>
                </Link>
              )}
            </div>
          </div>
          <div className="flex flex-col md:flex-row md:border gap-4 md:gap-0">
            <LessonInfo
              setSubmitedFiles={setSubmitedFiles}
              submitedFiles={submitedFiles || []}
              assigmentDetail={assigmentDetail || []}
            />

            <AssignmentFile
              assigmentDetail={assigmentDetail || []}
              setAssignmentDetail={setAssignmentDetail}
              uploadedFiles={uploadedFiles || []}
              setUploadedFiles={setUploadedFiles}
              submitedFiles={submitedFiles || []}
              setSubmitedFiles={setSubmitedFiles}
              fileRef={fileRef}
              onRefreshData={getDetailAssignment}
            />
          </div>
        </div>
      )}
    </div>
  )
}
