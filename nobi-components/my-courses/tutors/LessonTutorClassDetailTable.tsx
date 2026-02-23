import React, { useState } from 'react'
import Table from '@mui/material/Table'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TableCellHeader from '@mfc/nobi-components/common/table/TableCellHeader'
import TableBody from '@mui/material/TableBody'
import TableCellStyled from '@mfc/nobi-components/common/table/TableCellStyled'
import Link from 'next/link'
import RenderWorkingTime from '@mfc/nobi-components/my-courses/courses-detail/RenderWorkingTime'
import RenderCoursesStatus from '@mfc/nobi-components/my-courses/courses-detail/RenderCoursesStatus'
import RenderFileQuantity from '@mfc/nobi-components/my-courses/courses-detail/RenderFileQuantity'
import CustomPagination from '@mfc/nobi-components/common/table/CustomPagination'
import usePagination from '@mfc/nobi-hooks/my-courses/usePagination'
import { useTranslations } from 'next-intl'
import LessonTutorClassDetailActions from '@mfc/nobi-components/my-courses/tutors/LessonTutorClassDetailActions'
import StatusCell from '@mfc/nobi-components/common/table/StatusCell'
import { format } from 'date-fns'
import CancelLesson from '@mfc/nobi-components/my-courses/tutors/CancelLesson'
import { COURSES_STATUS } from '@mfc/helpers/constants/constants'

interface Props {
  classId: string
  classData: any
  lessons: any[]
}

const LessonTutorClassDetailTable: React.FC<Props> = ({ classId, lessons, classData }) => {
  const t = useTranslations()
  let { changePage, currentData, currentPage, totalPage } = usePagination(lessons, 10)

  const [isOpenPopupCancel, setIsOpenPopupCancel] = useState<boolean>(false)
  const [lessonCancel, setLessonCancel] = useState<any>(null)

  const onOpenPopupCancel = (item: any) => {
    setIsOpenPopupCancel(true)
    setLessonCancel(item)
  }

  const onClosePopupCancel = () => {
    setIsOpenPopupCancel(false)
    setLessonCancel(null)
  }

  const renderActionByStatus = (item: any) => {
    const status = item.status
    if ([COURSES_STATUS.UPCOMING].includes(status)) {
      return <LessonTutorClassDetailActions onClickCancel={() => onOpenPopupCancel(item)} />
      // return (
      //   <button
      //     className={'font-inter-400 text-14-20 text-primary hover:underline'}
      //     onClick={() => {
      //       if (typeof handleClickCancel === 'function') {
      //         handleClickCancel(item)
      //       }
      //     }}
      //   >
      //     Huỷ buổi học
      //   </button>
      // )
    }

    return ''
  }

  return (
    <div className="w-full h-full flex flex-col gap-4">
      <div className="overflow-y-auto">
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCellHeader value={t('IDS_LESSON')} widthCustom={'min-w-[150px] w-[15%] px-[8px] py-[12px]'} />
              <TableCellHeader value={t('IDS_LESSON_TIME')} widthCustom={'min-w-[285px] w-[25%] px-[8px] py-[12px]'} />
              <TableCellHeader value={t('IDS_STATUS')} widthCustom={'min-w-[124px] w-[10%] px-[8px] py-[12px]'} />
              <TableCellHeader
                value={t('IDS_SUBMIT_ASSIGNMENTS')}
                widthCustom={'min-w-[80px] w-[15%] px-[8px] py-[12px]'}
                align={'center'}
              />
              <TableCellHeader
                value={t('IDS_STATUS')}
                widthCustom={'min-w-[90px] w-[10%] px-[8px] py-[12px]'}
                align={'center'}
              />
              <TableCellHeader
                value={t('IDS_SUBMISSION_TIME')}
                widthCustom={'min-w-[190px] w-[15%] px-[8px] py-[12px]'}
              />
              <TableCellHeader
                value={t('IDS_PASS_PERCENTAGE')}
                align={'center'}
                widthCustom={'min-w-[85px] w-[10%] px-[8px] py-[12px]'}
              />
              <TableCellHeader
                value={t('IDS_ACTIONS')}
                align={'center'}
                widthCustom={'min-w-[106px] w-[10%] px-[8px] py-[12px] whitespace-nowrap'}
              />
            </TableRow>
          </TableHead>
          <TableBody>
            {(currentData() || []).map((item: any) => {
              const studentSubmission = Array.isArray(item.studentSubmissions)
                ? item.studentSubmissions[item.studentSubmissions.length - 1]
                : null
              const studentAssignment = studentSubmission ? studentSubmission.studentAssignment : null
              return (
                <TableRow key={item.id}>
                  <TableCellStyled classes={'p-[8px]'}>
                    <Link href={`/account/teaching-plan/document/${classId}/lesson/${item.id}`}>
                      <span
                        className={
                          'font-inter-400 text-14-20 text-primary tracking-[0.2px] cursor-pointer hover:underline'
                        }
                      >
                        {item.title}
                      </span>
                    </Link>
                  </TableCellStyled>
                  <TableCellStyled classes={'p-[8px]'}>
                    <RenderWorkingTime workingFrom={item.workingFrom} workingTo={item.workingTo} />
                  </TableCellStyled>
                  <TableCellStyled classes={'p-[8px]'}>
                    <RenderCoursesStatus status={item.status} />
                  </TableCellStyled>
                  <TableCellStyled classes={'p-[8px]'}>
                    {studentAssignment?.files?.length > 0 ? (
                      <Link href={`/account/my-courses/${classId}/student-assignment/${studentAssignment.id}`}>
                        <RenderFileQuantity quantity={studentAssignment?.files?.length || 0} />
                      </Link>
                    ) : (
                      <RenderFileQuantity quantity={studentAssignment?.files?.length || 0} />
                    )}
                  </TableCellStyled>
                  <TableCellStyled classes={'p-[8px]'}>
                    <StatusCell status={studentAssignment?.submitStatus} />
                  </TableCellStyled>
                  <TableCellStyled classes={'p-[8px]'}>
                    {studentAssignment?.createdAt ? (
                      format(new Date(studentAssignment?.createdAt), 'HH:mm dd/MM/yyyy')
                    ) : (
                      <div className={'text-center'}>
                        <span>-</span>
                      </div>
                    )}
                  </TableCellStyled>
                  <TableCellStyled classes={'p-[8px]'}>
                    {studentAssignment?.score === 0 ? (
                      <div className={'text-center w-full'}>{`${Math.round(studentAssignment?.score)}%`}</div>
                    ) : studentAssignment?.score ? (
                      <div className={'text-center w-full'}>{`${Math.round(studentAssignment?.score)}%`}</div>
                    ) : (
                      ''
                    )}
                  </TableCellStyled>
                  <TableCellStyled classes={'p-[8px]'}>{renderActionByStatus(item)}</TableCellStyled>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>

      <CustomPagination
        currentPage={currentPage}
        totalPage={totalPage}
        handleChangePage={changePage}
        // totalData={data?.length}
      />

      <CancelLesson
        isOpen={isOpenPopupCancel}
        onClose={onClosePopupCancel}
        lessonData={lessonCancel}
        classData={classData}
      />
    </div>
  )
}

export default LessonTutorClassDetailTable
