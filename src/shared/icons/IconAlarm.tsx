interface IconAlarmProps {
  // eslint-disable-next-line react/require-default-props
  count: number;
}

export const IconAlarm = ({ count }: IconAlarmProps) => {
  return (
    <div className="relative">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_4011_930)">
          <mask id="path-1-inside-1_4011_930" fill="white">
            <path d="M9.00012 19C9.00012 20.6588 10.3413 22 12.0001 22C13.6589 22 15.0001 20.6588 15.0001 19" />
          </mask>
          <path
            d="M10.5001 19C10.5001 18.1716 9.82855 17.5 9.00012 17.5C8.17169 17.5 7.50012 18.1716 7.50012 19H10.5001ZM16.5001 19C16.5001 18.1716 15.8285 17.5 15.0001 17.5C14.1717 17.5 13.5001 18.1716 13.5001 19H16.5001ZM7.50012 19C7.50012 21.4873 9.51287 23.5 12.0001 23.5V20.5C11.1697 20.5 10.5001 19.8304 10.5001 19H7.50012ZM12.0001 23.5C14.4874 23.5 16.5001 21.4873 16.5001 19H13.5001C13.5001 19.8304 12.8305 20.5 12.0001 20.5V23.5Z"
            fill="#333333"
            mask="url(#path-1-inside-1_4011_930)"
          />
          <path
            d="M3 18.3008H21"
            stroke="#333333"
            strokeWidth="1.5"
            strokeLinecap="square"
            strokeLinejoin="round"
          />
          <path
            d="M4.75012 10C4.75012 5.99594 7.99606 2.75 12.0001 2.75C16.0042 2.75 19.2501 5.99594 19.2501 10V18.25H4.75012V10Z"
            stroke="#333333"
            strokeWidth="1.5"
          />
        </g>
        <defs>
          <clipPath id="clip0_4011_930">
            <rect width="24" height="24" fill="white" />
          </clipPath>
        </defs>
      </svg>
      <div className="absolute top-[-2px] right-[5px] translate-x-1/2 bg-red flex items-center justify-center px-[3px] h-[12px] rounded-full">
        <span className="text-[8px] font-bold text-white whitespace-nowrap leading-[11.84px]">
          {count > 0 ? count : 0}
        </span>
      </div>
    </div>
  );
};
