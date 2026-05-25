import { useNavigate } from 'react-router-dom';
import { useLayout } from '~/shared/contexts';

export const Navbar = () => {
  const navigate = useNavigate();
  const { isCollapse } = useLayout();

  const handleNavigate = (route: string) => {
    navigate(route);
  };

  return (
    <div className={`navbar ${isCollapse && 'hidden'}`}>
      <div className="navbar--header">
        <img src="/images/logo.png" alt="" className="w-1/2 h-auto" />
      </div>
      <ul className="w-full">
        <li onClick={() => handleNavigate('table')}>Table</li>
        <li onClick={() => handleNavigate('button')}>Button</li>
      </ul>
    </div>
  );
};
