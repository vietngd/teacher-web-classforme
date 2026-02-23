import { formatTime, isValidTimeFormat } from '@mfc/helpers/utils/calendar'
import { Popover, useMediaQuery, useTheme } from '@mui/material'
import Image from 'next/image'
import * as React from 'react'
import ClockBasic from '@mfc/assests/icons/ClockBasic.svg'
import clsx from 'clsx'

export interface ITimePickerProps {
  data: any
  setData: any
  fontSizePlace?: string
  label?: React.ReactNode | React.ReactElement
  placeholder?: string
  classes?: string
  onChangeTime?: (time: any) => void
  disabled?: boolean
}

export function TimePicker(props: ITimePickerProps) {
  const {
    data,
    setData,
    fontSizePlace = 'text-8-10',
    label,
    placeholder = '00:00',
    classes,
    onChangeTime,
    disabled,
  } = props
  const hoursArray = Array.from({ length: 24 }, (_, index) => index.toString().padStart(2, '0'))
  const minutesArray = Array.from({ length: 60 }, (_, index) => index.toString().padStart(2, '0'))
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null)

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }
  React.useEffect(() => {
    if (data.valueTimeString) {
      const isValid = isValidTimeFormat(data.valueTimeString)
      if (isValid) {
        const [hour, minute] = data.valueTimeString.split(':')
        setData((prev: any) => {
          return {
            ...prev,
            hour: Number(hour),
            minute: Number(minute),
          }
        })
      } else {
      }
    }
  }, [data.valueTimeString])
  const theme = useTheme()

  const isMobile = useMediaQuery(theme.breakpoints.down(768))

  const open = Boolean(anchorEl)
  const id = open ? 'simple-popover' : undefined
  return (
    <div className="flex flex-col gap-1 md:gap-2">
      {label ? label : null}
      <div
        className={clsx(
          `flex bg-blue-100 justify-between border-blue-200 border font-inter-400 rounded ${classes ? classes : ''}`,
          {
            'bg-disabled border-gray-1D cursor-not-allowed': disabled,
          }
        )}
        onClick={(e) => {
          if (!disabled) handleClick(e as any)
        }}
      >
        <input
          placeholder={placeholder}
          value={data.valueTimeString}
          onBlur={(e) => {}}
          onChange={() => {}}
          className={clsx(
            `outline-none bg-blue-100 rounded-l-[4.5px] ${fontSizePlace} md:text-16-24 md:pl-[16px] md:py-2 px-2 py-1 max-w-[100px]`,
            'disabled:bg-disabled disabled:border-gray-1D disabled:cursor-not-allowed'
          )}
          disabled={disabled}
        />

        <div
          onClick={(e) => {
            if (!disabled) handleClick(e as any)
          }}
          className="md:px-4 md:py-2 px-2 py-0"
        >
          <Image
            src={ClockBasic.src}
            width={24}
            height={24}
            alt=""
            className={clsx('text-black fill-gray-100 w-[16px] h-[16px] md:w-[24px] md:h-[24px]', {
              'cursor-not-allowed': disabled,
              'cursor-pointer': !disabled,
            })}
          />
        </div>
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
        sx={{
          '& .MuiPaper-root': { marginTop: '12px', marginBottom: '12px' },
        }}
      >
        <div className="grid grid-cols-2 overflow-hidden h-[224px]">
          <div className="overflow-auto h-[224px] popup-scrollbar">
            {hoursArray.map((hour, index) => (
              <p
                key={index}
                onClick={() => {
                  setData((prev: any) => {
                    if (typeof onChangeTime === 'function') {
                      onChangeTime({
                        hour: Number(hour),
                        minute: prev.minute,
                      })
                    }
                    return {
                      ...prev,
                      hour: Number(hour),
                      valueTimeString: formatTime(Number(hour), Number(prev.minute) || 0),
                    }
                  })
                }}
                className={`py-[3px] text-14-20 md:text-16-24 hover:bg-[#4D67FF] px-[14px] hover:text-white cursor-pointer ${
                  Number(hour) === data.hour && 'bg-[#4D67FF] text-white'
                }`}
              >
                {hour}
              </p>
            ))}
          </div>
          <div className="overflow-auto h-[224px] popup-scrollbar">
            {minutesArray.map((minute, index) => (
              <p
                key={index}
                onClick={() => {
                  setData((prev: any) => {
                    if (typeof onChangeTime === 'function') {
                      onChangeTime({
                        minute: Number(minute),
                        hour: prev.hour,
                      })
                    }
                    return {
                      ...prev,
                      minute: Number(minute),
                      valueTimeString: formatTime(Number(prev.hour), Number(minute)),
                    }
                  })
                  handleClose()
                }}
                className={`py-[3px] text-14-20 md:text-16-24 hover:bg-[#4D67FF] px-[14px] hover:text-white cursor-pointer ${
                  Number(minute) === data.minute && 'bg-[#4D67FF] text-white'
                }`}
              >
                {minute}
              </p>
            ))}
          </div>
        </div>
      </Popover>
    </div>
  )
}
