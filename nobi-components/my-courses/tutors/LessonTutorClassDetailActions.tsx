import React, { useState } from 'react'
import clsx from 'clsx'
import { Popover } from '@mui/material'

const DEFAULT_ACTIONS = [
  // {
  //   key: 'change',
  //   title: 'Đổi buổi học',
  // },
  {
    key: 'cancel',
    title: 'Hủy buổi học',
  },
]

interface Props {
  onClickCancel?: () => void
}

const LessonTutorClassDetailActions: React.FC<Props> = ({ onClickCancel }) => {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null)
  const open = Boolean(anchorEl)
  const popoverId = open ? 'action-exercise-popover' : undefined

  const handleClose = () => {
    setAnchorEl(null)
  }

  return (
    <>
      {/*<button*/}
      {/*  className={clsx(*/}
      {/*    'min-w-[24px] h-[24px] flex items-center justify-center rounded-full w-full',*/}
      {/*    'hover:bg-nav-hover active:bg-nav-hover',*/}
      {/*    {*/}
      {/*      'bg-nav-hover': open,*/}
      {/*    },*/}
      {/*    'hover-icon',*/}
      {/*    'disabled:cursor-not-allowed'*/}
      {/*  )}*/}
      {/*  onClick={(event) => {*/}
      {/*    setAnchorEl(event.currentTarget)*/}
      {/*  }}*/}
      {/*>*/}
      {/*  ...*/}
      {/*</button>*/}
      <button
        className={clsx(
          'flex items-center justify-center rounded-full w-auto',
          'hover:underline',
          'disabled:cursor-not-allowed',
          'font-inter-400 text-14-20 text-primary'
        )}
        onClick={() => {
          if (typeof onClickCancel === 'function') {
            onClickCancel()
          }
        }}
      >
        Huỷ buổi học
      </button>
      <Popover
        id={popoverId}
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
            transform: 'translateY(2px) translateX(0px)',
            padding: '4px',
            borderRadius: '8px',
            width: '200px',
            height: 'auto',
            position: 'relative',
            overflow: 'hidden',
          },
        }}
      >
        <div className={'flex flex-col'}>
          {DEFAULT_ACTIONS.map((item) => {
            return (
              <button
                key={item.key}
                className={'flex items-center h-[40px] gap-[12px] hover:bg-nav-active px-[12px]'}
                onClick={() => {
                  handleClose()
                  if (typeof onClickCancel === 'function') {
                    onClickCancel()
                  }
                }}
              >
                <span className={'font-inter-500 text-16-20 text-text tracking-[0.4px]'}>{item.title}</span>
              </button>
            )
          })}
        </div>
      </Popover>
    </>
  )
}

export default LessonTutorClassDetailActions
