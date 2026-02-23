import React from "react";

interface Props {
  width?: number;
  height?: number;
  color?: string;
}

export const CaretLeft: React.FC<Props> = ({
  width = 20,
  height = 20,
  color = "#000000",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d="M12.5 16.25L6.25 10L12.5 3.75"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const CaretRight: React.FC<Props> = ({
  width = 20,
  height = 20,
  color = "#000000",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d="M7.5 3.75L13.75 10L7.5 16.25"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export const IcCaretDown: React.FC<Props> = ({
  width = 25,
  height = 25,
  color = "#4D67FF",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 25 25"
      fill="none"
    >
      <path
        d="M19.5103 9.78809L12.0103 17.2881L4.51025 9.78809"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export const IcCaretDownFill: React.FC<Props> = ({
  width = 16,
  height = 16,
  color = "#252EAE",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M13.4625 5.80625C13.4242 5.71525 13.3599 5.63761 13.2776 5.58311C13.1953 5.52861 13.0987 5.49969 13 5.5H2.99998C2.90126 5.49969 2.80467 5.52861 2.72236 5.58311C2.64006 5.63761 2.57573 5.71525 2.53748 5.80625C2.50145 5.89861 2.49231 5.99927 2.51112 6.09661C2.52992 6.19394 2.5759 6.28396 2.64373 6.35625L7.64373 11.3563C7.7393 11.4487 7.86704 11.5003 7.99998 11.5003C8.13292 11.5003 8.26066 11.4487 8.35623 11.3563L13.3562 6.35625C13.4241 6.28396 13.47 6.19394 13.4888 6.09661C13.5076 5.99927 13.4985 5.89861 13.4625 5.80625Z"
        fill={color}
      />
    </svg>
  );
};
export const CheckOnly: React.FC<Props> = ({
  width = 13,
  height = 13,
  color = "white",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 13 13"
      fill="none"
    >
      <path
        d="M10.793 3.68262L5.54297 8.93238L2.91797 6.30762"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const IcInfo: React.FC<Props> = ({
  width = 20,
  height = 20,
  color = "#061C3D",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d="M10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.375 9.375H10V13.75H10.625"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.4375 6.5625C10.4375 6.80412 10.2416 7 10 7C9.75838 7 9.5625 6.80412 9.5625 6.5625C9.5625 6.32088 9.75838 6.125 10 6.125C10.2416 6.125 10.4375 6.32088 10.4375 6.5625Z"
        fill={color}
        stroke={color}
      />
    </svg>
  );
};

export const IcFileText: React.FC<Props> = ({
  width = 20,
  height = 20,
  color = "#4D67FF",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 20 20"
      fill="none"
    >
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
      <path
        d="M7.5 10.625H12.5"
        stroke="#4D67FF"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 13.125H12.5"
        stroke="#4D67FF"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export const IcCheck: React.FC<Props> = ({
  width = 12,
  height = 12,
  color = "white",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 12 12"
      fill="none"
    >
      <path
        d="M10.125 3.37524L4.875 8.62501L2.25 6.00024"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const IcImageSquare: React.FC<Props> = ({
  width = 24,
  height = 24,
  color = "black",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
    >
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
  );
};

export const IcVideo: React.FC<Props> = ({
  width = 24,
  height = 24,
  color = "black",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
    >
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
          <rect
            width={20}
            height={20}
            fill="white"
            transform="translate(2 2)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const IcFile: React.FC<Props> = ({
  width = 24,
  height = 24,
  color = "#061C3D",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M18.75 21H5.24996C5.05106 21 4.8603 20.921 4.71965 20.7803C4.57901 20.6397 4.5 20.4489 4.5 20.25V3.75C4.5 3.55109 4.57901 3.36033 4.71965 3.21968C4.8603 3.07903 5.05106 3 5.24996 3H14.2503L19.5 8.25V20.25C19.5 20.4489 19.421 20.6397 19.2803 20.7803C19.1397 20.921 18.9489 21 18.75 21V21Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.25 3V8.25H19.5007"
        stroke="#061C3D"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export const IcDownloadSimple: React.FC<Props> = ({
  width = 25,
  height = 24,
  color = "#FFFFFF",
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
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
  );
};
export const IcArrowCircleRight: React.FC<Props> = ({
  width = 25,
  height = 24,
  color = "#4D67FF",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 25 24"
      fill="none"
    >
      <path
        d="M12.3334 21C17.3039 21 21.3334 16.9706 21.3334 12C21.3334 7.02944 17.3039 3 12.3334 3C7.36281 3 3.33337 7.02944 3.33337 12C3.33337 16.9706 7.36281 21 12.3334 21Z"
        stroke={color}
        strokeWidth="1.5"
        strokeMiterlimit={10}
      />
      <path
        d="M12.9017 15.1823L16.0837 12.0003L12.9017 8.81836"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.58337 12H16.0834"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export const IcCheckCircle: React.FC<Props> = ({
  width = 32,
  height = 32,
  color = "#4D67FF",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 32 32"
      fill="none"
    >
      <path
        d="M16 28C22.6274 28 28 22.6274 28 16C28 9.37258 22.6274 4 16 4C9.37258 4 4 9.37258 4 16C4 22.6274 9.37258 28 16 28Z"
        fill={color}
      />
      <path
        d="M21.5 13L14.1666 20L10.5 16.5"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const IconCalendar: React.FC<Props> = ({
  width = 16,
  height = 16,
  color = "#8C8C8C",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 17 16"
      fill="none"
    >
      <path
        d="M13.5 2.5H3.5C3.22386 2.5 3 2.72386 3 3V13C3 13.2761 3.22386 13.5 3.5 13.5H13.5C13.7761 13.5 14 13.2761 14 13V3C14 2.72386 13.7761 2.5 13.5 2.5Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 1.5V3.5"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 1.5V3.5"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3 5.5H14"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export const IconClock: React.FC<Props> = ({
  width = 16,
  height = 16,
  color = "#8C8C8C",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 17 16"
      fill="none"
    >
      <path
        d="M8.5 14C11.8137 14 14.5 11.3137 14.5 8C14.5 4.68629 11.8137 2 8.5 2C5.18629 2 2.5 4.68629 2.5 8C2.5 11.3137 5.18629 14 8.5 14Z"
        stroke={color}
        strokeMiterlimit="10"
      />
      <path
        d="M8.5 4.5V8H12"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export const IconDownload: React.FC<Props> = ({
  width = 16,
  height = 16,
  color = "white",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M11 8H14C14.1326 8 14.2598 8.05268 14.3536 8.14645C14.4473 8.24021 14.5 8.36739 14.5 8.5V12.5C14.5 12.6326 14.4473 12.7598 14.3536 12.8536C14.2598 12.9473 14.1326 13 14 13H2C1.86739 13 1.74021 12.9473 1.64645 12.8536C1.55268 12.7598 1.5 12.6326 1.5 12.5V8.5C1.5 8.36739 1.55268 8.24021 1.64645 8.14645C1.74021 8.05268 1.86739 8 2 8H5"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 1.5V8"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 5L8 8L11 5"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.75 11.25C12.1642 11.25 12.5 10.9142 12.5 10.5C12.5 10.0858 12.1642 9.75 11.75 9.75C11.3358 9.75 11 10.0858 11 10.5C11 10.9142 11.3358 11.25 11.75 11.25Z"
        fill={color}
      />
    </svg>
  );
};
export const IconNewFeed: React.FC<Props> = ({
  width = 24,
  height = 24,
  color = "black",
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9 9.75H15"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M9 12.75H15"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M14.0315 18.3641L12.6431 20.6781C12.5765 20.7891 12.4822 20.8811 12.3695 20.9449C12.2568 21.0087 12.1295 21.0422 12 21.0422C11.8705 21.0422 11.7432 21.0087 11.6305 20.9449C11.5178 20.8811 11.4235 20.7891 11.3569 20.6781L9.96848 18.3641C9.90184 18.253 9.80758 18.1611 9.69488 18.0973C9.58218 18.0335 9.45487 18 9.32536 18H3.75C3.55109 18 3.36032 17.9209 3.21967 17.7803C3.07902 17.6396 3 17.4489 3 17.25V5.25C3 5.05109 3.07902 4.86032 3.21967 4.71967C3.36032 4.57902 3.55109 4.5 3.75 4.5H20.25C20.4489 4.5 20.6397 4.57902 20.7803 4.71967C20.921 4.86032 21 5.05109 21 5.25V17.25C21 17.4489 20.921 17.6397 20.7803 17.7803C20.6397 17.921 20.4489 18 20.25 18L14.6747 18C14.5451 18 14.4178 18.0335 14.3051 18.0973C14.1924 18.1611 14.0982 18.253 14.0315 18.3641V18.3641Z"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};
export const IconGroup: React.FC<Props> = ({
  width = 24,
  height = 24,
  color = "black",
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8.25 15C10.9424 15 13.125 12.8174 13.125 10.125C13.125 7.43261 10.9424 5.25 8.25 5.25C5.55761 5.25 3.375 7.43261 3.375 10.125C3.375 12.8174 5.55761 15 8.25 15Z"
        stroke={color}
        stroke-width="1.5"
        stroke-miterlimit="10"
      />
      <path
        d="M14.5703 5.43173C15.2408 5.24281 15.9441 5.19978 16.6326 5.30552C17.3212 5.41126 17.9791 5.66333 18.562 6.04475C19.1449 6.42616 19.6393 6.92807 20.012 7.51666C20.3846 8.10525 20.6268 8.76685 20.7221 9.45692C20.8175 10.147 20.764 10.8495 20.565 11.5171C20.366 12.1847 20.0263 12.8019 19.5687 13.3272C19.1111 13.8524 18.5463 14.2735 17.9123 14.5621C17.2782 14.8507 16.5897 15.0001 15.8931 15.0001"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M1.5 18.5059C2.26138 17.4229 3.27215 16.539 4.44698 15.9288C5.62182 15.3186 6.92623 15.0001 8.25008 15C9.57393 14.9999 10.8784 15.3184 12.0532 15.9285C13.2281 16.5386 14.239 17.4225 15.0004 18.5054"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M15.8926 15C17.2166 14.999 18.5213 15.3171 19.6962 15.9273C20.8712 16.5375 21.8819 17.4218 22.6426 18.5054"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export const IcGraduationCap: React.FC<Props> = ({
  width = 15,
  height = 14,
  color = "#4D67FF",
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 15 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g id="GraduationCap">
        <path
          id="Vector"
          d="M0.9375 5.25L7.5 1.75L14.0625 5.25L7.5 8.75L0.9375 5.25Z"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          id="Vector_2"
          d="M10.7812 13.125V7L7.5 5.25"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          id="Vector_3"
          d="M12.5313 6.06665V9.04826C12.5314 9.14264 12.5009 9.23452 12.4443 9.31004C12.0759 9.80028 10.5216 11.5937 7.5 11.5937C4.47836 11.5937 2.92409 9.80028 2.55568 9.31004C2.49908 9.23452 2.46857 9.14264 2.46875 9.04826V6.06665"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};
export const IcBookBookmark: React.FC<Props> = ({
  width = 15,
  height = 14,
  color = "#00878E",
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 15 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g id="BookBookmark">
        <path
          id="Vector"
          d="M10.125 1.75V7L8.37462 5.6875L6.625 7V1.75"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          id="Vector_2"
          d="M3.125 11.8125C3.125 11.4644 3.26328 11.1306 3.50942 10.8844C3.75556 10.6383 4.0894 10.5 4.4375 10.5H11.875V1.75H4.4375C4.0894 1.75 3.75556 1.88828 3.50942 2.13442C3.26328 2.38056 3.125 2.7144 3.125 3.0625V11.8125Z"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          id="Vector_3"
          d="M3.125 11.8125V12.25H11"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};
export const IcClock: React.FC<Props> = ({
  width = 16,
  height = 16,
  color = "#8C8C8C",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 17 16"
      fill="none"
    >
      <path
        d="M8.5 14C11.8137 14 14.5 11.3137 14.5 8C14.5 4.68629 11.8137 2 8.5 2C5.18629 2 2.5 4.68629 2.5 8C2.5 11.3137 5.18629 14 8.5 14Z"
        stroke={color}
        strokeMiterlimit="10"
      />
      <path
        d="M8.5 4.5V8H12"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const AlertCircle: React.FC<Props> = ({
  width = 12,
  height = 12,
  color = "#EC3A39",
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 6C12 2.6916 9.3084 0 6 0C2.6916 0 0 2.6916 0 6C0 9.3084 2.6916 12 6 12C9.3084 12 12 9.3084 12 6ZM6.75 4.5H5.25V3H6.75V4.5ZM5.25 6H6.75V9H5.25V6Z"
        fill="#EC3A39"
      />
    </svg>
  );
};

export const IconProgressStudent: React.FC<Props> = ({
  width = 20,
  height = 20,
  color = "#05B555",
}) => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_655_91363)">
        <path
          d="M15.6535 1.85638H13.3728C13.3122 1.33453 12.8676 0.92819 12.3297 0.92819H11.6856C11.3276 0.355987 10.6984 0 10.0093 0C9.32051 0 8.69109 0.355987 8.33235 0.92819H7.68874C7.15087 0.92819 6.70623 1.33453 6.64565 1.85638H4.36691C3.03589 1.85638 1.95312 2.93929 1.95312 4.27016V17.5863C1.95312 18.9172 3.03589 20 4.36691 20H15.6535C16.9844 20 18.0673 18.9172 18.0673 17.5863V4.27016C18.0673 2.93914 16.9845 1.85638 15.6535 1.85638ZM7.81051 2.10006H8.60503C8.89327 2.10006 9.15282 1.92886 9.26619 1.66382C9.39406 1.3649 9.68581 1.17187 10.0093 1.17187C10.3326 1.17187 10.6239 1.36459 10.751 1.66275C10.8642 1.9284 11.1239 2.10006 11.4126 2.10006H12.2079V3.71276H7.81051V2.10006ZM16.8954 17.5862C16.8954 18.271 16.3383 18.8281 15.6535 18.8281H4.36691C3.6821 18.8281 3.125 18.271 3.125 17.5862V4.27016C3.125 3.58535 3.6821 3.02825 4.36691 3.02825H6.63863V3.83468C6.63863 4.4136 7.10967 4.88463 7.68874 4.88463H12.3297C12.9088 4.88463 13.3798 4.4136 13.3798 3.83468V3.02825H15.6535C16.3383 3.02825 16.8954 3.58535 16.8954 4.27016V17.5862Z"
          fill="white"
        />
        <path
          d="M8.79492 8.26953H14.9942C15.3179 8.26953 15.5802 8.00708 15.5802 7.68359C15.5802 7.35995 15.3179 7.09766 14.9942 7.09766H8.79492C8.47128 7.09766 8.20898 7.35995 8.20898 7.68359C8.20898 8.00708 8.47128 8.26953 8.79492 8.26953Z"
          fill="white"
        />
        <path
          d="M5.12107 8.7806C5.24222 8.90176 5.40137 8.96218 5.56037 8.96218C5.71937 8.96218 5.87851 8.90176 5.99967 8.7806L7.37464 7.40548C7.60352 7.17676 7.60352 6.80566 7.37464 6.57693C7.14591 6.34805 6.77481 6.34805 6.54608 6.57693L5.56037 7.5625L5.38001 7.38214C5.15113 7.15341 4.78019 7.15341 4.55131 7.38214C4.32258 7.61102 4.32258 7.98196 4.55131 8.21084L5.12107 8.7806Z"
          fill="white"
        />
        <path
          d="M8.78162 12.4307H14.9811C15.3046 12.4307 15.567 12.1682 15.567 11.8447C15.567 11.5211 15.3046 11.2588 14.9811 11.2588H8.78162C8.45813 11.2588 8.19568 11.5211 8.19568 11.8447C8.19568 12.1682 8.45813 12.4307 8.78162 12.4307Z"
          fill="white"
        />
        <path
          d="M5.10788 12.9417C5.22522 13.0591 5.38116 13.1236 5.54718 13.1236H5.54764C5.71365 13.1235 5.86975 13.0588 5.98632 12.9417L7.36144 11.5666C7.59033 11.3379 7.59033 10.9668 7.36144 10.7381C7.13272 10.5092 6.76162 10.5092 6.53289 10.7381L5.54718 11.7236L5.36667 11.5433C5.13794 11.3145 4.767 11.3145 4.53812 11.5433C4.30923 11.7722 4.30923 12.1431 4.53812 12.372L5.10788 12.9417Z"
          fill="white"
        />
        <path
          d="M15.0681 15.3789H8.86877C8.54513 15.3789 8.28284 15.6412 8.28284 15.9648C8.28284 16.2885 8.54513 16.5508 8.86877 16.5508H15.0681C15.3917 16.5508 15.654 16.2885 15.654 15.9648C15.654 15.6412 15.3917 15.3789 15.0681 15.3789Z"
          fill="white"
        />
        <path
          d="M6.61993 14.8572L5.63421 15.8429L5.4537 15.6626C5.22482 15.4337 4.85403 15.4337 4.62515 15.6626C4.39627 15.8913 4.39627 16.2624 4.62515 16.4913L5.19491 17.0609C5.31607 17.182 5.47507 17.2426 5.63421 17.2426C5.79321 17.2426 5.95236 17.182 6.07336 17.0609L7.44848 15.6859C7.67736 15.457 7.67736 15.0861 7.44848 14.8572C7.21975 14.6283 6.84866 14.6283 6.61993 14.8572Z"
          fill="white"
        />
      </g>
      <defs>
        <clipPath id="clip0_655_91363">
          <rect width="20" height="20" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export const IconLessonStatistics: React.FC<Props> = ({
  width = 20,
  height = 20,
  color = "#05B555",
}) => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15.75 4.5H19.5V8.25"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M14.25 9.75L19.5 4.5"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M8.25 19.5H4.5V15.75"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M9.75 14.25L4.5 19.5"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M19.5 15.75V19.5H15.75"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M14.25 14.25L19.5 19.5"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M4.5 8.25V4.5H8.25"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M9.75 9.75L4.5 4.5"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export const IconReport: React.FC<Props> = ({
  width = 20,
  height = 20,
  color = "#05B555",
}) => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.50195 11.8751H12.502"
        stroke="#4D67FF"
        stroke-width="1.25"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M7.50195 9.37512H12.502"
        stroke="#4D67FF"
        stroke-width="1.25"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M12.5021 3.12512H15.627C15.7927 3.12512 15.9517 3.19097 16.0689 3.30818C16.1861 3.42539 16.252 3.58436 16.252 3.75012V16.8751C16.252 17.0409 16.1861 17.1999 16.0689 17.3171C15.9517 17.4343 15.7927 17.5001 15.627 17.5001H4.37695C4.21119 17.5001 4.05222 17.4343 3.93501 17.3171C3.8178 17.1999 3.75195 17.0409 3.75195 16.8751V3.75012C3.75195 3.58436 3.8178 3.42539 3.93501 3.30818C4.05222 3.19097 4.21119 3.12512 4.37695 3.12512H7.50178"
        stroke="#4D67FF"
        stroke-width="1.25"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M6.87695 5.62512V5.00012C6.87695 4.17132 7.20619 3.37646 7.79224 2.79041C8.3783 2.20436 9.17315 1.87512 10.002 1.87512C10.8308 1.87512 11.6256 2.20436 12.2117 2.79041C12.7977 3.37646 13.127 4.17132 13.127 5.00012V5.62512H6.87695Z"
        stroke="#4D67FF"
        stroke-width="1.25"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export const IcReportVideo: React.FC<Props> = ({
  width = 16,
  height = 16,
  color = "#4D67FF",
}) => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1.875 4.6875H11.875C12.538 4.6875 13.1739 4.95089 13.6428 5.41973C14.1116 5.88857 14.375 6.52446 14.375 7.1875V14.6875C14.375 14.8533 14.3092 15.0122 14.1919 15.1294C14.0747 15.2467 13.9158 15.3125 13.75 15.3125H3.75C3.08696 15.3125 2.45107 15.0491 1.98223 14.5803C1.51339 14.1114 1.25 13.4755 1.25 12.8125V5.3125C1.25 5.14674 1.31585 4.98777 1.43306 4.87056C1.55027 4.75335 1.70924 4.6875 1.875 4.6875V4.6875Z"
        stroke={color}
        stroke-width="1.25"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M14.375 8.75L18.75 6.25V13.75L14.375 11.25"
        stroke={color}
        stroke-width="1.25"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export const IcArrowDown: React.FC<Props> = ({
  width = 16,
  height = 16,
  color = "#4D67FF",
}) => {
  return (
    <svg
      width="16"
      height="17"
      viewBox="0 0 16 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8 2.5V12"
        stroke="#252EAE"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M3.5 7.5L8 12L12.5 7.5"
        stroke="#252EAE"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M2.5 14H13.5"
        stroke="#252EAE"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};
