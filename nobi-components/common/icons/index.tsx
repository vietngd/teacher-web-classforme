import React from 'react'

interface Props {
  width?: number
  height?: number
  color?: string
}

export const IcArrowLeft: React.FC<Props> = ({ width = 24, height = 24, color = '#6A6A6A' }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 24 24" fill="none">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3 12C3 11.5858 3.33579 11.25 3.75 11.25H20.25C20.6642 11.25 21 11.5858 21 12C21 12.4142 20.6642 12.75 20.25 12.75H3.75C3.33579 12.75 3 12.4142 3 12Z"
        fill={color}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.0303 4.71967C11.3232 5.01256 11.3232 5.48744 11.0303 5.78033L4.81066 12L11.0303 18.2197C11.3232 18.5126 11.3232 18.9874 11.0303 19.2803C10.7374 19.5732 10.2626 19.5732 9.96967 19.2803L3.21967 12.5303C2.92678 12.2374 2.92678 11.7626 3.21967 11.4697L9.96967 4.71967C10.2626 4.42678 10.7374 4.42678 11.0303 4.71967Z"
        fill={color}
      />
    </svg>
  )
}

export const IcFileText: React.FC<Props> = ({ width = 20, height = 20, color = '#4D67FF' }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 20 20" fill="none">
      <path
        d="M15.6249 17.5H4.37427C4.20851 17.5 4.04954 17.4342 3.93233 17.3169C3.81512 17.1997 3.74927 17.0408 3.74927 16.875V3.125C3.74927 2.95924 3.81512 2.80027 3.93233 2.68306C4.04954 2.56585 4.20851 2.5 4.37427 2.5H11.8749L16.2499 6.875V16.875C16.2499 16.9571 16.2337 17.0383 16.2023 17.1142C16.1709 17.19 16.1249 17.2589 16.0668 17.3169C16.0088 17.375 15.9399 17.421 15.8641 17.4524C15.7882 17.4838 15.707 17.5 15.6249 17.5Z"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.875 2.5V6.875H16.2506"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M7.5 10.625H12.5" stroke="#4D67FF" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.5 13.125H12.5" stroke="#4D67FF" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export const IcCheck: React.FC<Props> = ({ width = 12, height = 12, color = 'white' }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 12 12" fill="none">
      <path
        d="M10.125 3.37524L4.875 8.62501L2.25 6.00024"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export const IcImageSquare: React.FC<Props> = ({ width = 24, height = 24, color = 'black' }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 24 24" fill="none">
      <path
        d="M19.5 3.75H4.5C4.08579 3.75 3.75 4.08579 3.75 4.5V19.5C3.75 19.9142 4.08579 20.25 4.5 20.25H19.5C19.9142 20.25 20.25 19.9142 20.25 19.5V4.5C20.25 4.08579 19.9142 3.75 19.5 3.75Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.25 15L16.2803 11.0303C16.1397 10.8897 15.9489 10.8107 15.75 10.8107C15.5511 10.8107 15.3603 10.8897 15.2197 11.0303L11.0303 15.2197C10.8897 15.3603 10.6989 15.4393 10.5 15.4393C10.3011 15.4393 10.1103 15.3603 9.96967 15.2197L8.03033 13.2803C7.88967 13.1397 7.69891 13.0607 7.5 13.0607C7.30108 13.0607 7.11032 13.1397 6.96967 13.2803L3.75 16.5"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.375 9.75C9.99632 9.75 10.5 9.24632 10.5 8.625C10.5 8.00368 9.99632 7.5 9.375 7.5C8.75368 7.5 8.25 8.00368 8.25 8.625C8.25 9.24632 8.75368 9.75 9.375 9.75Z"
        fill={color}
      />
    </svg>
  )
}

export const IcVideo: React.FC<Props> = ({ width = 24, height = 24, color = 'black' }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 24 24" fill="none">
      <g clipPath="url(#clip0_2060_14122)">
        <path
          d="M18.2805 2H5.71953C3.66629 2.00238 2.00238 3.66629 2 5.71953V18.2805C2.00238 20.3337 3.66629 21.9976 5.71953 22H18.2805C20.3337 21.9976 21.9976 20.3337 22 18.2805V5.71953C21.9976 3.66629 20.3337 2.00238 18.2805 2ZM20.6193 5.71953V6.92543H17.1217L14.5059 3.38066H18.2805C19.5716 3.38211 20.6179 4.4284 20.6193 5.71953ZM12.7899 3.38066L15.4058 6.92543H11.2101L8.59422 3.38066H12.7899ZM3.38066 5.71953C3.38211 4.42844 4.4284 3.38215 5.71953 3.38066H6.87832L9.49418 6.92543H3.38066V5.71953ZM18.2805 20.6193H5.71953C4.42844 20.6179 3.38215 19.5716 3.38066 18.2805V8.30613H20.6193V18.2805C20.6179 19.5716 19.5716 20.6179 18.2805 20.6193Z"
          fill="black"
        />
        <path
          d="M15.6836 13.8648C15.7885 13.9254 15.8757 14.0126 15.9362 14.1176C16.1269 14.4477 16.0138 14.8699 15.6836 15.0606L10.222 18.2138C10.1171 18.2744 9.99801 18.3063 9.87684 18.3063C9.49559 18.3063 9.18652 17.9972 9.18652 17.616V11.3095M15.6836 13.8648L10.222 10.7116M15.6836 13.8648L15.4336 14.2978M15.6836 13.8648L15.4335 14.2978M10.222 10.7116C9.89184 10.521 9.46965 10.6341 9.27902 10.9643C9.21843 11.0693 9.18653 11.1883 9.18652 11.3095M10.222 10.7116L9.97204 11.1446L15.4335 14.2978M10.222 10.7116L9.97203 11.1446C9.88097 11.0921 9.76459 11.1233 9.71204 11.2143L9.71204 11.2143C9.69533 11.2433 9.68653 11.2761 9.68652 11.3095H9.18652M9.18652 11.3095L9.68652 11.3095V17.616C9.68652 17.7211 9.77176 17.8063 9.87684 17.8063C9.9103 17.8063 9.9431 17.7975 9.97195 17.7808L9.97203 17.7808L15.4336 14.6276L15.4336 14.6275C15.5246 14.575 15.5558 14.4586 15.5032 14.3675L15.5032 14.3675C15.4865 14.3386 15.4625 14.3146 15.4336 14.2978M15.4336 14.2978L15.4335 14.2978M15.4336 14.2978L15.4335 14.2978M10.0672 16.4203V17.2863L10.8172 16.8533L14.2077 14.8957L14.9577 14.4627L14.2077 14.0297L10.8172 12.0722L10.0672 11.6392V12.5052V16.4203Z"
          fill="black"
          stroke="black"
        />
      </g>
      <defs>
        <clipPath id="clip0_2060_14122">
          <rect width={20} height={20} fill="white" transform="translate(2 2)" />
        </clipPath>
      </defs>
    </svg>
  )
}
export const IcFile: React.FC<Props> = ({ width = 24, height = 24, color = '#061C3D' }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 24 24" fill="none">
      <path
        d="M18.75 21H5.24996C5.05106 21 4.8603 20.921 4.71965 20.7803C4.57901 20.6397 4.5 20.4489 4.5 20.25V3.75C4.5 3.55109 4.57901 3.36033 4.71965 3.21968C4.8603 3.07903 5.05106 3 5.24996 3H14.2503L19.5 8.25V20.25C19.5 20.4489 19.421 20.6397 19.2803 20.7803C19.1397 20.921 18.9489 21 18.75 21V21Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M14.25 3V8.25H19.5007" stroke="#061C3D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
export const IcDownloadSimple: React.FC<Props> = ({ width = 25, height = 24, color = '#FFFFFF' }) => {
  return (
    <svg width={width} height={height} viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g id="DownloadSimple">
        <path
          id="Vector"
          d="M8.5625 10.3145L12.5 14.2509L16.4375 10.3145"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          id="Vector_2"
          d="M12.5 3.75V14.2472"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          id="Vector_3"
          d="M20.75 14.25V19.5C20.75 19.6989 20.671 19.8897 20.5303 20.0303C20.3897 20.171 20.1989 20.25 20 20.25H5C4.80109 20.25 4.61032 20.171 4.46967 20.0303C4.32902 19.8897 4.25 19.6989 4.25 19.5V14.25"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}
