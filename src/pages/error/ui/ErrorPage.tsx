import { Link } from 'react-router-dom';
import { Icon404 } from '~/shared/icons';

export const ErrorPage = () => {

  return (
    <div className="w-full h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center text-center">
        <Icon404 />
        <p className="text-[48px] text-text-dark-gray1">404</p>
        <p className="text-[15px] text-[#BFBFBF] tracking-[-0.25px] font-medium">Page Not Found</p>
      </div>
    </div>
  );
};
