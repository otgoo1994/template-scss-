interface IconCircleCheckboxProps {
  isActive?: boolean;
}

export const IconCircleCheckbox = ({ isActive }: IconCircleCheckboxProps) => {
  return isActive ? (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="white" />
      <path
        d="M8.36328 12.1705L11.0906 14.8978L15.8065 10.1819"
        stroke="#F46E6E"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9.25" stroke="#BBBBBB" strokeWidth="1.5" />
    </svg>
  );
};
