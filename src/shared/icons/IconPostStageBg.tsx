/* eslint-disable react/require-default-props */
interface IconPostStateBgProps {
  color?: 'red' | 'purple' | 'gray';
}

export const IconPostStateBg = ({ color = 'red' }: IconPostStateBgProps) => {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <mask
        id="mask0_2012_436"
        style={{ maskType: 'alpha' }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="32"
        height="32"
      >
        <circle cx="16" cy="16" r="16" fill="#D9D9D9" />
      </mask>
      <g mask="url(#mask0_2012_436)">
        <circle cx="16" cy="16" r="16" fill={color === 'red' ? '#FF5E5E' : '#8465DE'} />
        <rect y="20" width="32" height="12" fill={color === 'red' ? '#FFEDED' : '#F3EBFC'} />
      </g>
    </svg>
  );
};
