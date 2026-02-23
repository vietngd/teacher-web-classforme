import { useState } from 'react'
import postJson from '../../../../public/post.json'
import PostContent from '../PostContent'
import PostHeader from '../PostHeader'

import FileText from '@mfc/assests/icons/community/ic_FileText.svg'
import ImgBlue from '@mfc/assests/icons/community/ic_img_blue.svg'
import Image from 'next/image'
import PostDialog from './PostDialog'
import { MEDIA_TYPES } from '@mfc/helpers/constants/community'
import clsx from 'clsx'

const DetaiImagePopup = ({ modal, handleClose, title }: any) => {
  return (
    <PostDialog open={modal?.open} handleClose={handleClose} title={title}>
      <div className="flex flex-col gap-2">
        {modal?.data?.mediaType == MEDIA_TYPES.IMAGE || modal?.data?.type == MEDIA_TYPES.IMAGE ? (
          <img
            srcSet={`${modal?.data?.url}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
            src={`${modal?.data?.url}?w=164&h=164&fit=crop&auto=format`}
            alt={modal?.data?.title}
            loading="lazy"
          />
        ) : (
          <video className={clsx('w-full h-full object-cover max-h-[536px]')} controls src={modal?.data?.url} />
        )}
      </div>
    </PostDialog>
  )
}

export default DetaiImagePopup
