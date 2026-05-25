interface IconCommentToggleProps {
  direction?: 'left' | 'right' | 'up' | 'down';
}

export const IconCommentToggle = ({ direction = 'up' }: IconCommentToggleProps) => {
  const getTransform = () => {
    switch (direction) {
      case 'left':
        return 'rotate(-90deg)';
      case 'right':
        return 'rotate(90deg)';
      case 'up':
        return '';
      case 'down':
        return 'rotate(180deg)';
      default:
        return 'rotate(0deg)';
    }
  };

  return (
    <svg
      width="11"
      height="10"
      viewBox="0 0 11 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: getTransform() }}
    >
      <path
        d="M1.33398 6.66797L5.45962 2.5013L9.66732 6.66797"
        stroke="#999999"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
