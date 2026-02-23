import React, { useEffect, useRef, useState } from 'react'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'

export interface ItemOptionProps {
  value: string
  label: string
}
interface Props {
  // label: string | React.ReactNode
  options: Array<ItemOptionProps>
  handleSelect?: (item: ItemOptionProps) => void
  menuWidth?: number
  menuProps?: any
  selectedValue?: string
  btnClass?: string
  btnSize?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl'
  hideIcon?: boolean
  btnColor?: 'red' | 'green' | 'black' | 'white'
  btnVariant?: 'contained' | 'outlined' | 'text'
  btnStyle?: any
  children: React.ReactNode
}

const BasicDropdown: React.FC<Props> = ({ children, menuProps, options, handleSelect, selectedValue }) => {
  const btn = useRef<HTMLDivElement | null>(null)
  const [btnWidth, setBtnWidth] = useState<null | number>(null)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const open = Boolean(anchorEl)

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event.currentTarget)
  }
  const handleClose = () => {
    setAnchorEl(null)
  }

  useEffect(() => {
    if (btn && btn.current) {
      setBtnWidth(btn.current.offsetWidth)
    }
  }, [open])

  return (
    <>
      <div ref={btn} onClick={handleClick}>
        {children}
      </div>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{
          sx: { borderRadius: '8px', minWidth: btnWidth ? `${btnWidth}px` : 'auto' },
        }}
        {...menuProps}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center',
        }}
      >
        {options.map((item: ItemOptionProps) => {
          return (
            <MenuItem
              key={item.value}
              onClick={() => {
                if (handleSelect) handleSelect(item)
                handleClose()
              }}
              selected={item.value === selectedValue}
            >
              <span className={'flex justify-between items-center w-full gap-[16px]'}>
                <span>{item.label}</span>
                {/*{item.value === selectedValue ? <CheckIcon fontSize={'small'} /> : ''}*/}
              </span>
            </MenuItem>
          )
        })}
      </Menu>
    </>
  )
}

export default BasicDropdown
