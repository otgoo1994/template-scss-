import { useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation, useSearchParams, useNavigate } from 'react-router-dom';
import { Header } from '~/features/header';
import { Navbar } from '~/features/navbar';
import { useLayout } from '~/shared/contexts';
import { Loading } from '~/shared/components';

export const Layout = () => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { isScreenLoading } = useLayout();

  return (
    <div className="page">
      <div className="page-container">
        <Navbar />
        <div className="main-layout">
          <Header />
          <div className="main-layout-body">
            <Outlet />
          </div>
        </div>
        {isScreenLoading && <Loading />}
      </div>
    </div>
  );
};
