import React, { useState } from 'react'
import BasicDialog from '@mfc/components/common/v3/BasicDialog'
import { Avatar } from '@mui/material'
import RenderWorkingType from '@mfc/nobi-components/my-courses/tutors/RenderWorkingType'
import moment from 'moment'
import { useTranslations } from 'next-intl'
import clsx from 'clsx'
import BasicButton from '@mfc/components/common/v3/BasicButton'
import { cancelTutorLesson } from '@mfc/helpers/api/my-courses'
import { setToast } from '@mfc/redux/slices/common'
import { useAppDispatch } from '@mfc/redux/hooks'
import { IcBookBookmark, IcClock, IcGraduationCap } from '@mfc/components/common/Icons'

interface Props {
  isOpen: boolean
  onClose: () => void
  lessonData: any
  classData: any
}

const CancelLesson: React.FC<Props> = ({ isOpen, onClose, classData, lessonData }) => {
  const dispatch = useAppDispatch()
  const t = useTranslations()
  const { avatar, name } = classData?.student || {}
  const [reason, setReason] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const getCategory = () => {
    const categories = classData?.categories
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

  const onChangeReason = (value: string) => {
    setReason(value)
  }

  const onSubmit = async () => {
    try {
      setIsLoading(true)
      // const teacherId = classData.teachers?.[0]?.id
      const payload: any = {
        classId: classData.id,
        lessonId: lessonData.id,
        // teacherId: teacherId,
        reason: reason,
      }
      const res = await cancelTutorLesson(payload)
      if (res.data.code === 'success') {
        dispatch(setToast({ message: 'Thành công', type: 'success', show: true }))
        onClose()
      }
    } catch (err: any) {
      console.log('--er--', err)
      dispatch(setToast({ message: err?.data?.message, type: 'error', show: true }))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <BasicDialog
      open={isOpen}
      handleClose={onClose}
      title={'Hủy buổi học'}
      subTitle={
        'Nếu bạn hủy buổi học này, buổi học sẽ được thêm vào buổi học bù, học sinh có thể đặt được một buổi học thay thế dựa trên lịch trống của bạn.'
      }
      showCloseIcon
      noBg={true}
    >
      <div>
        <div className={'flex items-center gap-[8px]'}>
          {avatar ? (
            <Avatar src={avatar} sx={{ width: 72, height: 72 }} />
          ) : (
            <Avatar
              sx={{
                bgcolor: '#39A9FC',
                width: 72,
                height: 72,
              }}
              className="uppercase text-12-12"
            >
              {name?.substring(0, 1)}
            </Avatar>
          )}
          <div>
            <p className={'font-inter-700 text-24-32 text-[#252EAE] mb-[4px] line-clamp-1 hover:underline'}>{name}</p>
            <p>
              <RenderWorkingType type={lessonData?.type} />
            </p>
          </div>
        </div>

        <div className={'flex gap-[60px] mt-[16px]'}>
          <div>
            <p className={'font-inter-400 text-14-20 text-neutral-45'}>{t('IDS_CLASS_TIME')}:</p>
            <p className={'font-inter-500 text-14-20 mt-[4px]'}>
              {moment(lessonData?.workingFrom, 'YYYY-MM-DD').format('DD/MM/YYYY')} -{' '}
              {moment(lessonData?.workingTo, 'YYYY-MM-DD').format('DD/MM/YYYY')}
            </p>
            <p className={'mt-[8px] font-inter-400 text-14-20 text-neutral-45'}>Buổi học:</p>
            <p className={'mt-[4px] font-inter-500 text-14-20 text-black'}>{lessonData?.title}</p>
          </div>
          <div className={'flex flex-col w-full gap-[4px]'}>
            <ul className={''}>
              {[
                {
                  label: 'Môn',
                  value: getCategory().category,
                  icon: <IcGraduationCap width={16} height={16} color={'#454545'} />,
                },
                {
                  label: 'Chủ đề',
                  value: getCategory().subCategory,
                  icon: <IcBookBookmark width={16} height={16} color={'#454545'} />,
                },
                {
                  label: 'Thời lượng',
                  value: `${classData?.classTutor?.duration} phút`,
                  icon: <IcClock width={16} height={16} color={'#454545'} />,
                },
              ].map((item, index) => {
                return (
                  <li key={index} className={'flex items-center gap-[4px]'}>
                    {item.icon}
                    <span className={'font-inter-400 text-14-20 text-neutral-45'}>{item.label}:</span>
                    <span className={'font-inter-500 text-14-20 text-black'}>&nbsp;{item.value}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className={'mt-[8px]'}>
          <p className={'font-inter-700 text-16-24 text-black mb-[8px]'}>
            <span>Lý do hủy lịch học</span>
            <span className={'text-[#EC3A39]'}>*</span>
          </p>
          <input
            className={clsx(
              'bg-[#ECF3FF]',
              'border-[2px] border-[#C2D7FF]',
              'w-full rounded-[2px]',
              'px-[16px] py-[14px]',
              'font-inter-400 text-16-24 text-black',
              'outline-0'
            )}
            value={reason}
            onChange={(event) => onChangeReason(event.target.value)}
            placeholder={'Vui lòng nhập lý do hủy lịch học'}
          />
        </div>

        <div className={'flex justify-center items-center gap-[4px] mt-[16px]'}>
          <BasicButton size={'lg'} variant={'outlined'} color={'green'} onClick={onClose}>
            Hủy
          </BasicButton>
          <BasicButton
            size={'lg'}
            variant={'contained'}
            color={'pink'}
            disabled={reason === '' || reason.trim() === ''}
            loading={isLoading}
            onClick={onSubmit}
          >
            Xác nhận hủy lịch
          </BasicButton>
        </div>
      </div>
    </BasicDialog>
  )
}

export default CancelLesson
