import { IconButton, InputAdornment, TextField } from '@mui/material'
import IcSmiley from '@mfc/assests/icons/chat/ic_smiley.svg'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import IcSearch from '@mfc/assests/icons/chat/ic_search.svg'
import { stringNoSign } from '@mfc/helpers/utils/common'
import { EmojiConst } from '@mfc/helpers/utils/chat'

interface ChatInputProps {
  handleClick: any
  children?: React.ReactNode
}

const EmojiChat = ({ handleClick, children }: ChatInputProps) => {
  const emojiRef: any = useRef(null)
  const [showEmoji, setShowEmoji] = useState<boolean>(false)
  const [searchEmoji, setSearchEmoji] = useState<string>('')
  const [listEmoji, setListEmoji] = useState<Array<any>>(EmojiConst)

  const handleSearchIconEmoji = (e: any) => {
    setSearchEmoji(e.target.value)
    if (e.target.value.trim()) {
      let arr = []
      arr = listEmoji.filter((it) =>
        stringNoSign(it.name.toLocaleLowerCase()).includes(stringNoSign(e.target.value.trim().toLocaleLowerCase()))
      )
      setListEmoji([...arr])
      return
    }
    setListEmoji([...EmojiConst])
  }

  const onClickOutside = (event: { target: any }) => {
    if (emojiRef.current && !emojiRef.current.contains(event.target)) {
      setSearchEmoji('')
      setShowEmoji(false)
    }
  }

  useEffect(() => {
    // Bind the event listener
    document.addEventListener('click', onClickOutside)
    return () => {
      // Unbind the event listener on clean up
      document.removeEventListener('click', onClickOutside)
    }
  }, [emojiRef])

  const handleChangeShowOrCloseListEmoji = () => {
    setShowEmoji((prv) => !prv)
    if (showEmoji) {
      setSearchEmoji('')
    }
  }
  const onEmojiClick = (emojiObject: any) => {
    // setMessageInput((prevInput: any) => prevInput + emojiObject.icon)
    handleClick(emojiObject.icon)
  }

  return (
    <div ref={emojiRef} className="relative">
      <div onClick={handleChangeShowOrCloseListEmoji} className="cursor-pointer">
        {children || <Image src={IcSmiley.src} alt="" className="!w-[24px] h-[24px]" width={24} height={24} />}
      </div>
      {showEmoji ? (
        <div className={` ${!showEmoji ? 'hidden' : ''} absolute bottom-[110%] left-[50%]`}>
          <div className="rounded w-[312px] min-h-[300px] bg-white p-4">
            <div>
              <TextField
                // ref={searchRef}
                value={searchEmoji}
                margin="normal"
                size="small"
                required={false}
                disabled={false}
                fullWidth
                placeholder="Tìm kiếm biểu tượng cảm xúc"
                onChange={(e: any) => handleSearchIconEmoji(e)}
                sx={{
                  mt: 0,
                  mb: 0,
                  fieldset: {
                    border: '1px solid #0C0D1133 !important',
                    borderRadius: '16px',
                  },
                  '&:hover fieldset': {
                    border: '1px solid #0C0D1133 !important',
                    borderRadius: '16px',
                  },
                  '.Mui-disabled:hover fieldset': {
                    border: '1px solid #0C0D1133 !important',
                    borderRadius: '16px',
                  },
                }}
                className={`text-16-24 font-inter-400 flex-1`}
                InputProps={{
                  startAdornment: (
                    <InputAdornment style={{ cursor: 'pointer' }} position="start">
                      <IconButton
                        // aria-label="toggle password visibility"
                        // onClick={() => {
                        //   fetchSearch(selectedType, searchTerm).then(r => {
                        //   })
                        // }}
                        edge="start"
                      >
                        <Image
                          src={IcSearch.src}
                          alt=""
                          className={'cursor-pointer w-[24px] h-[24px]'}
                          width={24}
                          height={24}
                        />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </div>
            <div className="text-14-20 font-inter-400 mt-2">Mặt cười & hình người</div>
            <div className="gap-2 flex flex-wrap mt-1">
              {(listEmoji || []).map((it, idx) => {
                return (
                  <div
                    key={idx}
                    className=" w-[24px] text-center text-24-28 cursor-pointer"
                    onClick={() => onEmojiClick(it)}
                  >
                    <span>{it.icon}</span>
                  </div>
                )
              })}
            </div>
          </div>
          <div className="mt-[-4px]">
            <svg xmlns="http://www.w3.org/2000/svg" width="19" height="23" viewBox="0 0 19 23" fill="none">
              <path
                d="M0 2V20.3408C0 22.2267 2.37092 23.0646 3.55588 21.5975L18.3696 3.25667C19.4261 1.94867 18.4951 0 16.8137 0H2C0.895431 0 0 0.895432 0 2Z"
                fill="white"
              />
            </svg>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default EmojiChat
