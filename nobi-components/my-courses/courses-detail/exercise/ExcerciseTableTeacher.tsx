import React, { useEffect, useState } from 'react'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TableCellHeader from '@mfc/nobi-components/common/table/TableCellHeader'
import TableCellStyled from '@mfc/nobi-components/common/table/TableCellStyled'
import CustomPagination from '@mfc/nobi-components/common/table/CustomPagination'
import { Assignment, StudentSubmission } from '@mfc/helpers/interfaces/my-courses'
import usePagination from '@mfc/nobi-hooks/my-courses/usePagination'
import { format } from 'date-fns'
import StatusCell from '@mfc/nobi-components/common/table/StatusCell'
import LessonPopUp from '@mfc/nobi-components/my-courses/popup/LessonPopUp'
import { useRouter } from 'next/router'
import { isEmpty } from '@mfc/helpers/utils/common'
import RenderFileQuantity from '@mfc/nobi-components/my-courses/courses-detail/RenderFileQuantity'
import Link from 'next/link'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'

interface AssignmentConvertData {
  showColumn: boolean
  rowspan: number
  name: string
  lessonTitle: string
  endAt: string
  studentName: string
  files: Array<any>
  submitStatus: string
  score: number | null
  createdAt: string
  teacherComment: string
  teacherSuggestion: string
  student: any
  studentAssignment: any
}

interface Props {
  data: Array<Assignment>
}

const ExerciseTableTeacher = ({ data }: Props) => {
  const router = useRouter()
  const { assignment, id: courseId } = router.query
  const t = useTranslations()
  let { changePage, currentData, currentPage, totalPage } = usePagination(data, 10)
  const [showPopUpLesson, setShowPopUpLesson] = useState<boolean>(false)
  const [myLesson, setMyLesson] = useState<AssignmentConvertData | null>(null)

  const handleShowPopUpLesson = (lesson?: any) => {
    setShowPopUpLesson(true)
    setMyLesson(lesson)
  }

  const onClosePopup = () => {
    setShowPopUpLesson(false)
  }

  const onViewDetailAssignment = () => {}

  const onViewDetailStudent = (id: number) => {
    router.push({ pathname: `/account/my-courses/student/${id}` })
  }

  const convertData = () => {
    let newArray: Array<AssignmentConvertData> = []
    ;(currentData() || []).map((item: Assignment, index: number) => {
      let column1 = item.name
      let column2 = item.lessonTitle
      let column3 = item.endAt

      let rowSpan = 0
      rowSpan += item.studentSubmissions.length || 1

      if (item.studentSubmissions?.length) {
        item.studentSubmissions.map((it: StudentSubmission, idx: number) => {
          newArray.push({
            rowspan: rowSpan,
            showColumn: idx == 0,
            name: column1,
            lessonTitle: column2,
            endAt: column3,
            studentName: it?.student?.name || '',
            files: it?.studentAssignment?.files || [],
            submitStatus: it?.submissionStatus || '',
            score: it?.studentAssignment?.score,
            createdAt: it?.studentAssignment?.createdAt || '',
            teacherComment: it?.studentAssignment?.teacherComment || '',
            teacherSuggestion: it?.studentAssignment?.teacherSuggestion || '',
            student: { ...it.student },
            studentAssignment: { ...it.studentAssignment },
          })
        })
      } else {
        newArray.push({
          showColumn: true,
          rowspan: rowSpan,
          name: column1,
          lessonTitle: column2,
          endAt: column3,
          studentName: '',
          files: [],
          submitStatus: '',
          score: null,
          createdAt: '',
          teacherComment: '',
          teacherSuggestion: '',
          student: {},
          studentAssignment: {},
        })
      }
    })
    return newArray
  }

  useEffect(() => {
    if (assignment) {
      let minTime = +Infinity
      let minIndex = 0
      // Chuyển đến page có item ngày mới nhất
      if (!isEmpty(data)) {
        data.map((it: any, index: number) => {
          if (it.id == assignment) {
            minTime = it.index
            minIndex = index
          }
        })
        changePage(Math.floor(minIndex / 10) + 1)
      }
    }
  }, [assignment])

  return (
    <div className="w-full h-full flex flex-col gap-3">
      <div className="overflow-y-auto">
        <Table size="small" className={'table-fixed'}>
          <TableHead>
            <TableRow>
              <TableCellHeader
                value={t('IDS_ASSIGNMENTS')}
                width="10%"
                widthCustom={'w-[110px] xxl:w-[180px] px-[8px] py-[12px]'}
              />
              <TableCellHeader
                value={t('IDS_LESSON')}
                width="10%"
                widthCustom={'w-[110px] xxl:w-[180px] px-[8px] py-[12px]'}
              />
              <TableCellHeader
                value={t('IDS_DEADLINE')}
                width="10%"
                widthCustom={'w-[110px] xxl:w-[120px] px-[8px] py-[12px]'}
              />
              <TableCellHeader
                value={t('IDS_STUDENTS_CAP')}
                width="10%"
                widthCustom={'w-[110px] xxl:w-[180px] px-[8px] py-[12px]'}
              />
              <TableCellHeader
                value={t('IDS_SUBMIT_ASSIGNMENTS')}
                width="8%"
                widthCustom={'w-[84px] xxl:w-[84px] px-[8px] py-[12px]'}
              />
              <TableCellHeader
                value={t('IDS_STATUS')}
                width="6%"
                widthCustom={'w-[74px] xxl:w-[74px] px-[8px] py-[12px]'}
              />
              <TableCellHeader
                value={t('IDS_PASS_PERCENTAGE')}
                width="6%"
                widthCustom={'w-[74px] xxl:w-[74px] px-[8px] py-[12px]'}
              />
              <TableCellHeader
                value={t('IDS_TEACHER_FEEDBACK')}
                width="16%"
                widthCustom={'w-[166px] xxl:w-auto px-[8px] py-[12px]'}
              />
              <TableCellHeader
                value={t('IDS_SUGGESTIONS')}
                width="16%"
                widthCustom={'w-[166px] xxl:w-auto px-[8px] py-[12px]'}
              />
            </TableRow>
          </TableHead>
          <TableBody>
            {(convertData() || []).map((it: AssignmentConvertData, idx: number) => {
              console.log('--it---', it)
              return (
                <TableRow key={idx}>
                  {it.showColumn && (
                    <TableCellStyled rowSpan={it.rowspan} classes={'p-[8px]'}>
                      <span className={clsx('font-inter-400 text-14-20 text-black')}>{it?.name}</span>
                    </TableCellStyled>
                  )}
                  {it.showColumn && (
                    <TableCellStyled rowSpan={it.rowspan} classes={'p-[8px]'}>
                      <span className={'font-inter-400 text-14-20 text-black'}>{it?.lessonTitle}</span>
                    </TableCellStyled>
                  )}
                  {it.showColumn && (
                    <TableCellStyled rowSpan={it.rowspan} classes={'p-[8px]'}>
                      {it.endAt ? (
                        format(new Date(it.endAt), 'HH:mm dd/MM/yyyy')
                      ) : (
                        <div className={'text-center'}>
                          <span>-</span>
                        </div>
                      )}
                    </TableCellStyled>
                  )}
                  <TableCellStyled classes={'p-[8px]'}>
                    <div
                      className={clsx('font-inter-400 text-14-20 text-primary', {
                        'hover:underline': it?.studentAssignment?.id,
                      })}
                    >
                      {it?.studentAssignment?.id ? (
                        <Link href={`/account/my-courses/${courseId}/student-assignment/${it?.studentAssignment?.id}`}>
                          {it.studentName}
                        </Link>
                      ) : (
                        <span>{it?.studentName}</span>
                      )}
                    </div>
                  </TableCellStyled>
                  <TableCellStyled classes={'p-[8px]'}>
                    {it?.studentAssignment?.id ? (
                      <Link href={`/account/my-courses/${courseId}/student-assignment/${it?.studentAssignment?.id}`}>
                        <RenderFileQuantity quantity={it?.files?.length || 0} />
                      </Link>
                    ) : (
                      <RenderFileQuantity quantity={it?.files?.length || 0} />
                    )}
                  </TableCellStyled>
                  <TableCellStyled classes={'p-[8px]'}>
                    <StatusCell status={it?.submitStatus || ''} />
                  </TableCellStyled>
                  <TableCellStyled classes={'p-[8px]'}>
                    {it?.score === 0 ? (
                      <div className={'text-left w-full'}>{`${Math.round(it.score)}%`}</div>
                    ) : it?.score ? (
                      <div className={'text-left w-full'}>{`${Math.round(it.score)}%`}</div>
                    ) : (
                      ''
                    )}
                  </TableCellStyled>
                  <TableCellStyled classes={'p-[8px]'}>
                    {it?.teacherComment ? (
                      <div className="overflow-hidden">
                        <p className={'two-line-text'}>{it.teacherComment}</p>
                      </div>
                    ) : (
                      <div className={'text-center'}>
                        <span>-</span>
                      </div>
                    )}
                  </TableCellStyled>
                  <TableCellStyled classes={'p-[8px]'}>
                    {it?.teacherSuggestion ? (
                      <div className="overflow-hidden">
                        <p
                          // onClick={() => {
                          //   const id = it?.studentAssignment?.id
                          //   if (id) {
                          //     router.push('/account/my-courses/student-assignment/' + id)
                          //   }
                          // }}
                          className={'hover:decoration-1 two-line-text'}
                        >
                          {it?.teacherSuggestion}
                        </p>
                      </div>
                    ) : (
                      <div className={'text-center'}>
                        <span>-</span>
                      </div>
                    )}
                  </TableCellStyled>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
      <LessonPopUp
        title={myLesson?.lessonTitle || ''}
        files={myLesson?.files || []}
        showPopUp={showPopUpLesson}
        onClose={onClosePopup}
      />
      <CustomPagination
        currentPage={currentPage}
        totalPage={totalPage}
        handleChangePage={changePage}
        totalData={data?.length}
      />
    </div>
  )
}

export default ExerciseTableTeacher
