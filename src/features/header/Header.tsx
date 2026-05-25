import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { routes } from '~/routes/routes';
import { IconSibeBar } from '~/shared/icons';
import { ComButton } from '~/shared/ui';
import { useLayout } from '~/shared/contexts';

export const Header = () => {
  const { isCollapse, setIsCollapse } = useLayout();

  const handleSideBarButton = () => {
    if (isCollapse) {
      setIsCollapse(false);
      return;
    }

    setIsCollapse(true);
  };

  return (
    <div className="header">
      <ComButton
        onClick={handleSideBarButton}
        variant="image"
        icon={<IconSibeBar isActive={isCollapse} />}
      />
    </div>
  );
};
