import React, { useRef } from 'react'
import moment from 'moment/moment'
import SignatureZoom from '@mfc/components/join-zoom/SignatureZoom'
import BasicButton from '@mfc/components/common/v3/BasicButton'
import { convertDayOfWeek } from '@mfc/helpers/utils/chat'
import { TIME_BEFORE_GO_TO_CLASS } from '@mfc/helpers/constants/constants'
import { useTranslations } from 'next-intl'
import { IcGraduationCap, IcBookBookmark, IcClock } from '@mfc/components/common/Icons'

interface Props {
  data: any
}

const RenderClassInfo: React.FC<Props> = ({ data }) => {
  const t = useTranslations()

  const renderSchedule = (scheduleItem: any) => {
    const cutTime = (time: string) => {
      const splitTime = time.split(':')
      return [splitTime[0], splitTime[1]].join(':')
    }
    return `${convertDayOfWeek(scheduleItem.dayOfWeek)}, ${cutTime(scheduleItem.startTime)} - ${cutTime(
      scheduleItem.endTime
    )}`
  }
  const canJoinClass = () => {
    const upcomingLesson = data?.upcomingLesson
    if (upcomingLesson) {
      const dateFrom = new Date(upcomingLesson.workingFrom)
      const dateTo = new Date(upcomingLesson.workingTo)
      const now = new Date()
      return now.getTime() >= dateFrom.getTime() - TIME_BEFORE_GO_TO_CLASS && now.getTime() <= dateTo.getTime()
    }
    return false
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

  if (!data) {
    return <></>
  }

  return (
    <div>
      {/*<h4 className={'font-inter-700 text-20-28 mb-[8px]'}>{t('IDS_CLASS_INFO')} </h4>*/}
      <div className={'w-full flex flex-col lg:flex-row gap-[16px] lg:gap-[8px]'}>
        <div className={'flex-1 flex flex-col lg:flex-row gap-[8px]'}>
          <div className={'w-full lg:w-1/4'}>
            <p className={'font-inter-400 text-14-20 text-neutral-45'}>{t('IDS_CLASS_TIME')}:</p>
            <p className={'font-inter-500 text-14-20'}>
              {moment(data?.startDate, 'YYYY-MM-DD').format('DD/MM/YYYY')} -{' '}
              {moment(data?.endDate, 'YYYY-MM-DD').format('DD/MM/YYYY')}
            </p>
          </div>
          <div className={'w-full lg:w-[30%] flex flex-col gap-[4px]'}>
            <div className={'flex flex-col w-full gap-[4px]'}>
              <ul className={''}>
                {[
                  {
                    label: 'Môn',
                    value: getCategory(data.categories || data.categoryRS).category,
                    icon: <IcGraduationCap width={16} height={16} color={'#454545'} />,
                  },
                  {
                    label: 'Chủ đề',
                    value: getCategory(data.categories || data.categoryRS).subCategory,
                    icon: <IcBookBookmark width={16} height={16} color={'#454545'} />,
                  },
                  {
                    label: 'Thời lượng',
                    value: `${data.classTutor?.duration} phút`,
                    icon: <IcClock width={16} height={16} color={'#454545'} />,
                  },
                ].map((item, index) => {
                  return (
                    <li key={index} className={'flex items-center gap-[4px]'}>
                      {item.icon}
                      <span className={'font-inter-400 text-14-20 text-neutral-45 whitespace-nowrap'}>
                        {item.label}:
                      </span>
                      <span className={'font-inter-500 text-14-20 text-black line-clamp-1'}>&nbsp;{item.value}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
          <div className={'w-full lg:w-1/4'}>
            <div className={'font-inter-400 text-14-20 text-neutral-45'}>{t('IDS_PROGRESS')}:</div>
            <div className={''}>
              <span className={'font-inter-700 text-16-24 tracking-[0.2px] text-blueBorder'}>
                {data.progress?.current}/{data.progress?.total}
              </span>
              &nbsp;
              <span className={'font-inter-400 text-14-20 tracking-[0.2px] text-black'}>{t('IDS_LESSONS')}</span>
            </div>
          </div>
          <div className={'w-full lg:w-[20%]'}>
            <div className={'font-inter-400 text-14-20 text-neutral-45'}>Bảo lưu:</div>
            <div className={''}>
              <span className={'font-inter-700 text-16-24 tracking-[0.2px] text-blueBorder'}>
                {data?.totalReversed}
              </span>
              &nbsp;
              <span className={'font-inter-400 text-14-20 tracking-[0.2px] text-black lowercase'}>
                {t('IDS_LESSONS_CAP')}
              </span>
            </div>
          </div>
        </div>

        <div className={''}>
          <SignatureZoom
            className="flex flex-col md:justify-center md:items-center justify-center items-end"
            item={data?.upcomingLesson}
            type="lesson"
            disabled={!canJoinClass()}
          >
            <BasicButton variant={'contained'} color={'secondary'} size={'md'} disabled={!canJoinClass()}>
              {t('IDS_JOIN_CLASS')}
            </BasicButton>
          </SignatureZoom>
        </div>
      </div>
    </div>
  )
}

export default RenderClassInfo
