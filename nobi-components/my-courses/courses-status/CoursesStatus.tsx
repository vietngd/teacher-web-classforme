'use client'

import React, { useEffect } from 'react'
import clsx from 'clsx'
import { useRouter } from 'next/router'
import { MenuSettingsMyCourses } from '@mfc/helpers/constants/constants'
import { useTranslations } from 'next-intl'
interface TabItemProps {
  status: string
  name: string
  parent?: string
}

const CoursesStatus = () => {
  const t = useTranslations()
  const tabs: Array<TabItemProps> = [
    {
      status: 'all',
      name: t("IDS_ALL"),
    },
    {
      status: 'in-progress',
      name: t("IDS_ONGOING"),
    },
    {
      status: 'completed',
      name: t("IDS_COMPLETED"),
    },
  ]
  const router = useRouter()
  const { asPath, pathname } = router

  return (
    <>
      <div
        className={clsx(
          'flex md:hidden w-full h-[40px] !border-[#D1D1D1] border-b-[1px] bg-[#EDEEF0]',
          'flex-row px-[16px] xl:px-[112px] space-x-4 md:space-x-10 overflow-auto hidden-scroll-bar'
        )}
      >
        {MenuSettingsMyCourses.map((item: any, index: number) => {
          let active: number = 0
          if (asPath.includes('/account/my-courses/tutors')) {
            active = 1
          }
          const isActivated = active === index
          return (
            <div
              onClick={() => router.push(`${item.url}/all`)}
              key={index}
              className={clsx(
                isActivated ? 'border-primary font-inter-700 text-primary' : 'border-transparent font-inter-500 text-[#6D6D6D]',
                `pt-2 pb-1.5 border-b-[3px] hover:border-primary whitespace-nowrap cursor-pointer`
              )}
            >
              <p className="text-14-20 md:text-16-24 m-0 hover:font-inter-700">{t(`${item.name}`)}</p>
            </div>
          )
        })}
      </div>
      <div
        className={clsx(
          'flex px-4 pt-4 pb-2 md:hidden w-full bg-[#EDEEF0]',
        )}
      >
        <div className='w-full flex border border-[#4D67FF] rounded-[4px]'>
          {tabs.map((item: TabItemProps, index: number) => {
            const active = asPath.includes(item.status)
            return (
              <div
                onClick={() => {
                  router.push({
                    pathname: pathname,
                    query: { status: item.status }
                  })
                }}
                key={index}
                className={clsx(
                  'w-1/3 px-2 py-1 flex items-center justify-center',
                  active && 'bg-[#ECF3FF]',
                  index === 0 && 'rounded-[4px_0px_0px_4px] border-r border-[#4D67FF]',
                  index === 2 && 'rounded-[0px_4px_4px_0px] border-l border-[#4D67FF]'
                )}
              >
                <p className="text-14-20 text-black">{item.name}</p>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
export default CoursesStatus
