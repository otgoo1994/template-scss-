import { cn } from '~/shared/utils';

interface WriteModalProps {
  // eslint-disable-next-line react/require-default-props
  className?: string;
}

export const IconCalendar = ({ className }: WriteModalProps) => {
  return (
    <svg
      width="17"
      height="16"
      viewBox="0 0 17 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
    >
      <path
        d="M2.65381 4.70313C2.65381 3.8747 3.32538 3.20312 4.15381 3.20312L12.8205 3.20312C13.6489 3.20312 14.3205 3.8747 14.3205 4.70313L14.3205 12.7031C14.3205 13.5316 13.6489 14.2031 12.8205 14.2031L4.15381 14.2031C3.32538 14.2031 2.65381 13.5316 2.65381 12.7031L2.65381 4.70313Z"
        stroke="#333333"
      />
      <path d="M2.85693 6.92578L14.1162 6.92578" stroke="#333333" strokeLinecap="round" />
      <path d="M11.3025 2V4.81482" stroke="#333333" strokeLinecap="round" />
      <path d="M5.67168 2L5.67168 4.81482" stroke="#333333" strokeLinecap="round" />
    </svg>
  );
};
