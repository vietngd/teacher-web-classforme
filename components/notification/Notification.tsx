import React, { useEffect, useState } from 'react'
import NotificationIcon from '@mfc/assests/icons/course/Bell.svg'
import { Popover } from '@mui/material'
import { getCountNotSeenNotification, seenNotification } from '@mfc/helpers/api/notification'
import ListNotification from './ListNotification'
import { onMessage, getMessaging } from 'firebase/messaging'
import firebaseApp from '@mfc/firebase.config'
import { useAppSelector } from '@mfc/redux/hooks'
import { isEmpty } from '@mfc/helpers/utils/common'
import { getCookie } from 'cookies-next'
import { FCM_TOKEN } from '@mfc/helpers/constants/constants'
import Image from 'next/image'
import useWindowDimensions from '@mfc/helpers/hooks/useWindowDimensions'

const Notification = () => {
  const windowDimensions = useWindowDimensions()
  const isMobile = windowDimensions.width < 768
  const { profile } = useAppSelector((state) => state.common)
  const [unreadCount, setUnreadCount] = useState<number>(0)
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null)

  const open = Boolean(anchorEl)
  const id = open ? 'simple-popover' : undefined

  const handleClick = (event: any) => {
    try {
      if (!open) {
        seenNotification()
        setUnreadCount(0)
      }
    } catch (error) {
    } finally {
      setAnchorEl(event.currentTarget)
      const chatEl = document.querySelector('#chat_sdk_wrapper')
      if (chatEl) {
        if (chatEl?.classList.contains('open')) chatEl?.classList?.remove('open')
      }
    }
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const getUnreadNotifyCount = async () => {
    try {
      const response = await getCountNotSeenNotification()
      if (response?.data?.data) {
        setUnreadCount(response?.data?.data)
      }
    } catch (error) { }
  }

  const handleRealTimeMessage = async () => {
    if (typeof navigator !== undefined && window !== undefined) {
      const messaging = getMessaging(firebaseApp)
      const fcmToken = getCookie(FCM_TOKEN)
      if (fcmToken) {
        onMessage(messaging, (payload) => {
          console.warn(payload)
          if (payload?.data?._i) setUnreadCount((prev) => prev + 1)
        })
      }
    }
  }

  useEffect(() => {
    if (!isEmpty(profile)) {
      getUnreadNotifyCount()
      handleRealTimeMessage()
    }
  }, [profile])
  if (isEmpty(profile)) return <></>
  return (
    <>
      <div className="relative cursor-pointer" onClick={handleClick} role="presentation">
        <Image src={NotificationIcon.src} alt="notification" width={24} height={24} className="min-w-[24px]" />
        {!isEmpty(unreadCount) && Number(unreadCount) > 0 && (
          <div className="absolute top-[-4px] left-[10px] flex items-center text-center justify-center font-inter-400 text-10-16 text-white px-1 min-w-[16px] h-4 rounded-full bg-residue">
            {unreadCount > 99 ? '99+' : unreadCount}
          </div>
        )}
      </div>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        PaperProps={{
          style: {
            borderRadius: isMobile ? '0px 0px 20px 20px' : 20,
            width: isMobile ? '100%' : 'auto',
            maxWidth: isMobile ? '100%' : 'auto',
            marginLeft: isMobile ? '-16px' : '42px', // Thêm margin phải 50px
            marginTop: '2px', // Thêm margin phải 50px
            boxShadow: isMobile ? '4px 4px 4px 0px #00000026' : '4px 4px 8px 0px #00000026',
          },
        }}
      >
        <ListNotification unreadCount={unreadCount} open={open} handleClose={handleClose} />
      </Popover>
    </>
  )
}

export default Notification
