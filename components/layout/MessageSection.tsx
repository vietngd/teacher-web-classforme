import React from 'react'
import ChatCircleIcon from '@mfc/assests/icons/chat_circle.svg'
import Image from 'next/image'
import { useRouter } from 'next/router'

const MessageSection = () => {
  const router = useRouter()

  const unreadMessage = 0
  return (
    <>
      <button onClick={(event) => router.push({ pathname: '/account/chat' })} className={'relative'}>
        <Image alt="logo" loading="lazy" src={ChatCircleIcon} width={24} height={24} className="cursor-pointer" />

        {unreadMessage > 0 && (
          <div
            className={
              'absolute bg-residue top-[-4px] right-[-4px] font-inter-400 text-white text-10-16 tracking-[0.2px] px-[4px] rounded-[8px]'
            }
          >
            {unreadMessage}
          </div>
        )}
      </button>
    </>
  )
}

export default MessageSection
