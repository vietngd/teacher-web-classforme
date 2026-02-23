import { COURSES_STATUS } from '@mfc/helpers/constants/constants'
import { LessonItem } from '@mfc/helpers/interfaces/my-courses'
import { isEmpty } from '@mfc/helpers/utils/common'
import CustomPagination from '@mfc/nobi-components/common/table/CustomPagination'
import TableCellHeader from '@mfc/nobi-components/common/table/TableCellHeader'
import TableCellStyled from '@mfc/nobi-components/common/table/TableCellStyled'
import RenderCoursesStatus from '@mfc/nobi-components/my-courses/courses-detail/RenderCoursesStatus'
import RenderFileQuantity from '@mfc/nobi-components/my-courses/courses-detail/RenderFileQuantity'
import RenderWorkingTime from '@mfc/nobi-components/my-courses/courses-detail/RenderWorkingTime'
import { SetMaterialPublishTimePopup } from '@mfc/nobi-components/teaching-plan/components/SetMaterialPublishTimePopup'
import { UploadAssignmentFilePopup } from '@mfc/nobi-components/teaching-plan/components/UploadAssignmentFilePopup'
import UploadMaterialFilePopup from '@mfc/nobi-components/teaching-plan/components/UploadMaterialFilePopup'
import usePagination from '@mfc/nobi-hooks/my-courses/usePagination'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import moment from 'moment'
import Link from 'next/link'
import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'
import LessonPopUp from '../../popup/LessonPopUp'
import { useTranslations } from 'next-intl'

interface Props {
  data: Array<LessonItem>
  refetch: () => void
  hiddenWorkingType?: boolean
}

const LessonTableEvaluate = ({ data, refetch, hiddenWorkingType }: Props) => {
  let { changePage, currentData, currentPage, totalPage } = usePagination(data, 10)
  const [showPopUpLesson, setShowPopUpLesson] = useState<boolean>(false)
  const [myLesson, setMyLesson] = useState<LessonItem | null>(null)
  // const [requestGetLessonAssignment] = useGetLessonAssignment()
  const router = useRouter()
  const { id } = router.query

  const onClosePopup = () => {
    setShowPopUpLesson(false)
  }
  const [assignment, setAssignment] = useState<any>()
  const [openSetime, setOpenSetime] = useState<boolean>(false)
  const [openUploadAssignment, setOpenUploadAssignment] = useState<boolean>(false)
  const [openUploadMaterial, setOpenUploadMaterial] = useState<boolean>(false)
  const [isNew, setIsNew] = React.useState<boolean>(true)
  const t = useTranslations()
  useEffect(() => {
    let minTime = +Infinity
    let minIndex = 0
    // Chuyển đến page có item ngày mới nhất
    if (!isEmpty(data)) {
      data.map((it: any, index: number) => {
        if (
          new Date(it.workingFrom).getTime() - new Date().getTime() < minTime &&
          it.status == COURSES_STATUS.UPCOMING
        ) {
          minTime = it.index
          minIndex = index
        }
      })
      changePage(Math.floor(minIndex / 10) + 1)
    }
  }, [])

  const renderWorkingType = (type: 'ONLINE' | 'OFFLINE' | 'SELF_STUDY') => {
    let classes = '',
      text = ''
    if (type === 'ONLINE') {
      classes = 'bg-[#DFF6E4] text-[#059341]'
      text = t('IDS_LEARN_ONLINE')
    }
    if (type === 'OFFLINE') {
      classes = 'bg-[#DDE9FF] text-[#2178FB]'
      text = t('IDS_LEARN_OFFLINE')
    }
    if (type === 'SELF_STUDY') {
      classes = 'bg-[#FFF6E9] text-[#FB9F21]'
      text = t('IDS_FELF_LEARN')
    }
    return (
      <span
        className={`font-inter-500 text-12-16 tracking-[0.2px] px-[8px] py-[2px] rounded-[4px] whitespace-nowrap ${classes}`}
      >
        {text}
      </span>
    )
  }

  return (
    <div className="w-full h-full flex flex-col gap-4">
      {openSetime && (
        <SetMaterialPublishTimePopup
          assignment={assignment}
          open={openSetime}
          setOpen={setOpenSetime}
          refetch={refetch}
        />
      )}
      {openUploadAssignment && (
        <UploadAssignmentFilePopup
          isNew={isNew}
          setIsNew={setIsNew}
          assignment={assignment}
          open={openUploadAssignment}
          refetch={refetch}
          setOpen={setOpenUploadAssignment}
        />
      )}
      {openUploadMaterial && (
        <UploadMaterialFilePopup
          assignment={assignment}
          open={openUploadMaterial}
          setAssignment={setAssignment}
          setOpen={setOpenUploadMaterial}
          refetch={refetch}
        />
      )}

      <div className="overflow-y-auto">
        <Table size="small" className={'table-fixed'}>
          <TableHead>
            <TableRow>
              <TableCellHeader value={t('IDS_LESSON')} widthCustom={'w-[20%] min-w-[260px] px-[8px] py-[12px]'} />
              <TableCellHeader
                value={t('IDS_LEARNING_METHOD')}
                widthCustom={`w-[140px] min-w-[140px] px-[8px] py-[12px] ${hiddenWorkingType ? 'hidden' : ''}`}
              />
              <TableCellHeader value={t('IDS_LESSON_TIME')} widthCustom={'w-[18%] min-w-[220px] px-[8px] py-[12px]'} />
              <TableCellHeader value={t('IDS_STATUS')} widthCustom={'w-[126px] min-w-[126px] px-[8px] py-[12px]'} />
              <TableCellHeader
                value={t('IDS_LECTURES')}
                align={'center'}
                widthCustom={'w-[84px] min-w-[84px] px-[8px] py-[12px]'}
              />
              <TableCellHeader
                value={t('IDS_LECTURE_DISPLAY_TIME')}
                widthCustom={'w-[12%] min-w-[84px] px-[8px] py-[12px]'}
              />
              <TableCellHeader
                value={t("IDS_ASSIGNMENTS")}
                align={'center'}
                widthCustom={'w-[84px] min-w-[84px] px-[8px] py-[12px]'}
              />
              <TableCellHeader
                value={t('IDS_ASSIGNMENT_DISPLAY_TIME')}
                widthCustom={'w-[12%] min-w-[84px] px-[8px] py-[12px]'}
              />
            </TableRow>
          </TableHead>
          <TableBody>
            {currentData() && currentData().length
              ? currentData().map((item: any) => {
                const fileQuantityMaterial = item?.material?.files?.length || 0
                const fileQuantityAssignment = item?.assignment?.files?.length || 0
                const deadline = new Date(item.endAt)
                const deadline24hBefore = new Date(deadline)
                deadline24hBefore.setDate(deadline.getDate() - 1)
                const deadline24hAfter = new Date(deadline)
                deadline24hAfter.setDate(deadline.getDate() + 1)
                return (
                  <TableRow key={item.id}>
                    <TableCellStyled classes={'p-[8px]'}>
                      <Link
                        href={`/account/teaching-plan/document/${id}/lesson/${item.id}`}
                        className={
                          'font-inter-400 text-14-20 tracking-[0.2px] text-primary hover:underline line-clamp-2'
                        }
                      >
                        {item.title}
                      </Link>
                    </TableCellStyled>
                    <TableCellStyled classes={`p-[8px] ${hiddenWorkingType ? 'hidden' : ''}`}>
                      {renderWorkingType(item.type)}
                    </TableCellStyled>
                    <TableCellStyled classes={'p-[8px]'}>
                      <RenderWorkingTime workingFrom={item.workingFrom} workingTo={item.workingTo} />
                    </TableCellStyled>
                    <TableCellStyled classes={'p-[8px]'}>
                      <RenderCoursesStatus status={item.status} />
                    </TableCellStyled>
                    <TableCellStyled classes={'p-[8px]'}>
                      <RenderFileQuantity quantity={fileQuantityMaterial} />
                    </TableCellStyled>
                    <TableCellStyled classes={'p-[8px]'}>
                      {item.material && Array.isArray(item.material.files) && item.material.files.length > 0
                        ? item.material?.schedulePublishAt
                          ? moment(item.material?.schedulePublishAt).format('HH:mm DD/MM/YYYY')
                          : item.workingFrom
                            ? moment(item.workingFrom).format('HH:mm DD/MM/YYYY')
                            : ''
                        : ''}
                    </TableCellStyled>
                    <TableCellStyled classes={'p-[8px]'}>
                      <RenderFileQuantity quantity={fileQuantityAssignment} />
                    </TableCellStyled>
                    <TableCellStyled classes={'p-[8px]'}>
                      {item.assignment && Array.isArray(item.assignment.files) && item.assignment.files.length > 0
                        ? item.assignment?.schedulePublishAt
                          ? moment(item.assignment?.schedulePublishAt).format('HH:mm DD/MM/YYYY')
                          : item.material?.schedulePublishAt
                            ? moment(item.material?.schedulePublishAt).format('HH:mm DD/MM/YYYY')
                            : item.workingFrom
                              ? moment(item.workingFrom).format('HH:mm DD/MM/YYYY')
                              : ''
                        : ''}
                    </TableCellStyled>
                  </TableRow>
                )
              })
              : null}
          </TableBody>
        </Table>
      </div>

      <LessonPopUp
        title={myLesson?.title || ''}
        files={myLesson?.materials || []}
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

export default LessonTableEvaluate
