import React from 'react'
import clsx from 'clsx'
import RenderWorkingType from './RenderWorkingType'
import MyCourseEmpty from '@mfc/nobi-components/my-courses/tutors/MyCourseEmpty'
import Link from 'next/link'
import CustomPagination from '@mfc/nobi-components/common/table/CustomPagination'
import { Avatar } from '@mui/material'
import { usePathname } from 'next/navigation'
import SendMessageButton from '@mfc/nobi-components/chat/SendMessageButton'

interface Props {
  title: string
  items: any[]
  total: number
  viewMoreLink?: string
  currentPage?: number
  pageSize?: number
  handleChangePage?: (newPage: number) => void
  emptyTitle?: string
}

const MyCourseTutorTable: React.FC<Props> = ({
  title,
  items,
  total,
  viewMoreLink,
  currentPage,
  pageSize,
  handleChangePage,
  emptyTitle,
}) => {
  const isEmpty = total === 0
  const totalPage = currentPage !== undefined && pageSize !== undefined ? Math.ceil(total / pageSize) : 1
  const pathname = usePathname()
  const isMyCoursePage = pathname.includes('/my-courses/tutors')

  const renderStudentInfo = (item: any) => {
    const { students, teachingType } = item
    if (Array.isArray(students) && students.length > 0) {
      const { name, avatar } = students[0]
      return (
        <div className={'flex items-center gap-[8px]'}>
          {avatar ? (
            <Avatar src={avatar} sx={{ width: 56, height: 56 }} />
          ) : (
            <Avatar
              sx={{
                bgcolor: '#FF5883',
                width: 56,
                height: 56,
              }}
              className="uppercase text-12-12"
            >
              {name?.substring(0, 1)}
            </Avatar>
          )}
          <div>
            <Link href={`/account/${isMyCoursePage ? 'my-courses' : 'teaching-plan'}/tutors/class/${item.id}`}>
              <p className={'font-inter-700 text-14-20 text-[#252EAE] mb-[4px] line-clamp-1 hover:underline'}>{name}</p>
            </Link>

            <p>
              <RenderWorkingType type={teachingType} />
            </p>
          </div>
        </div>
      )
    }
    return null
  }

  const getCategory = (categories: any[]) => {
    if (Array.isArray(categories) && categories.length > 0) {
      const category = categories[0]
      const subCategory = categories[0].subCategories?.[0]
      return {
        category: category.name,
        subCategory: subCategory?.name,
      }
    }
    return {
      category: '',
      subCategory: '',
    }
  }

  if (isEmpty) {
    return (
      <div className={'bg-white p-[16px] rounded-[8px]'}>
        <h5 className={'font-inter-700 text-20-28 text-black'}>
          {title} ({total})
        </h5>
        <div className={'w-full h-[1px] my-[8px] bg-[#F5F5F5]'} />
        <MyCourseEmpty subTitle={emptyTitle || 'Bạn chưa hoàn thành lớp học nào.'} />
      </div>
    )
  }

  return (
    <div className={'bg-white p-[16px] rounded-[8px]'}>
      <div className={'flex justify-between mb-[8px]'}>
        <h5 className={'font-inter-700 text-20-28 text-black'}>
          {title} ({total})
        </h5>
        {viewMoreLink && (
          <Link href={viewMoreLink}>
            <button className={clsx('font-inter-500 text-16-24 text-primary', 'hover:underline')}>Xem thêm</button>
          </Link>
        )}
      </div>

      <div className={'flex flex-col gap-[8px] font-inter-400 text-14-20 text-black'}>
        {Array.isArray(items) &&
          items.map((item, index) => {
            const isLastItem = index === items.length - 1
            return (
              <React.Fragment key={item.id}>
                <div className={'rounded-[8px] p-[8px] flex items-center gap-[24px] w-full'}>
                  {/*---Col 1---*/}
                  <div className={'w-[25%] flex items-center gap-[8px]'}>{renderStudentInfo(item)}</div>

                  {/*---Col 2---*/}
                  <div className={'w-[25%]'}>
                    <ul className={'list-disc'}>
                      {[
                        {
                          label: 'Môn',
                          value: getCategory(item.categories).category,
                        },
                        {
                          label: 'Chủ đề',
                          value: getCategory(item.categories).subCategory,
                        },
                        {
                          label: 'Thời lượng',
                          value: `${item.duration} phút`,
                        },
                      ].map((item, index) => {
                        return (
                          <li key={index}>
                            <span className={'font-inter-400 text-14-20 text-neutral-45'}>{item.label}:</span>
                            <span className={'font-inter-500 text-14-20 text-black'}>&nbsp;{item.value}</span>
                          </li>
                        )
                      })}
                    </ul>
                  </div>

                  {/*---Col 3---*/}
                  <div className={'w-[20%]'}>
                    <p>Tiến độ:</p>
                    <p>
                      <span className={'font-inter-700 text-[#4D67FF]'}>
                        {item.progress?.current}/{item.progress?.total}
                      </span>
                      &nbsp;
                      <span>buổi học</span>
                    </p>
                  </div>

                  {/*---Col 4---*/}
                  <div className={'w-[20%] font-inter-400 text-14-20'}>
                    {item.reservedLessonNo ? (
                      <>
                        <p>Bảo lưu:</p>
                        <p>
                          <span className={'font-inter-700 text-[#4D67FF]'}>{item.reservedLessonNo}</span> buổi học
                        </p>
                      </>
                    ) : (
                      ''
                    )}
                  </div>

                  {/*---Col 5---*/}
                  {/*<div className={'w-[10%] ml-auto text-right'}>{renderChatBtn()}</div>*/}
                  <div className={'w-[10%] ml-auto text-right flex items-center justify-end'}>
                    <SendMessageButton uai={item.students?.[0]?.uai} />
                  </div>
                </div>
                <div className={clsx('w-full h-[1px] bg-[#D1D1D1]', { hidden: isLastItem })} />
              </React.Fragment>
            )
          })}
      </div>

      {typeof handleChangePage === 'function' && (
        <div className={'mt-[8px]'}>
          <CustomPagination
            currentPage={currentPage || 1}
            totalPage={totalPage}
            handleChangePage={handleChangePage}
            totalData={total}
            pageSize={pageSize}
          />
        </div>
      )}
    </div>
  )
}

export default MyCourseTutorTable
