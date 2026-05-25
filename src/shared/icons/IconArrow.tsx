/* eslint-disable react/require-default-props */
interface IconArrowProps {
  // eslint-disable-next-line react/require-default-props
  direction?: 'left' | 'right' | 'up' | 'down';
  color?: string;
}

export const IconArrow = ({ direction = 'down', color = '#333333' }: IconArrowProps) => {
  const getTransform = () => {
    switch (direction) {
      case 'left':
        return 'rotate(-90deg)';
      case 'right':
        return 'rotate(90deg)';
      case 'up':
        return 'rotate(180deg)';
      case 'down':
        return '';
      default:
        return 'rotate(0deg)';
    }
  };

  return (
    <svg
      width="12"
      height="7"
      viewBox="0 0 12 7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: getTransform() }}
    >
      <path
        d="M11 1L6.04923 6L1 1"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
