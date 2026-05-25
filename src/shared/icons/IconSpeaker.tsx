interface IconSpeakerProps {
  color?: string;
}

export const IconSpeaker = ({ color = '#F46E6E' }: IconSpeakerProps) => {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12.4165 6.99817C12.4165 6.99817 16.3535 9.5543 12.5193 13.3199"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.2386 4.99805C14.2386 4.99805 16.8731 6.47688 17.1962 9.83119C17.1962 9.83119 17.3383 14.0914 14.2729 15.4968"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.2246 6.83286C5.83691 7.09201 5.14725 7.30012 4.68872 7.30012L3.83132 7.30012C3.37279 7.30012 3 7.69277 3 8.17574L3 12.1926C3 12.6756 3.37279 13.0682 3.83132 13.0682L4.9534 13.0682C5.41193 13.0682 3.93197 13.0682 4.3905 13.0682L4.87512 13.0682C5.33365 13.0682 6.03076 13.2685 6.42218 13.5119L9.28425 15.8953C9.6794 16.1388 10 15.9424 10 15.4634V4.52405C10 4.04109 9.68313 3.86047 9.29916 4.11569L6.2246 6.83286Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
