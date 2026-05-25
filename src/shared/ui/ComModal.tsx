/* eslint-disable react/require-default-props */
import React from 'react';
import ReactDOM from 'react-dom';
import useScrollLock from '~/shared/utils/useScrollLock';
import { IconFullModalClose } from '~/shared/icons';

interface ComFullModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children?: React.ReactNode;
}

export const ComModal = ({ isOpen, onClose, title, children }: ComFullModalProps) => {
  const modalRoot = document.getElementById('modal');

  useScrollLock(isOpen);
  if (!modalRoot) return null;

  return ReactDOM.createPortal(
    isOpen && (
      <div className="fixed inset-0 z-fullModal flex items-center justify-center">
        <div className="bg-white max-w-[640px] w-full h-full overflow-y-auto pb-[env(safe-area-inset-bottom)]">
          <div className="sticky top-0 left-0 right-0 flex justify-between items-center px-[16px] py-[12px] border-b border-line-gray2 bg-white z-header">
            <div className="flex items-center justify-center w-full relative">
              <button
                type="button"
                onClick={onClose}
                className="absolute left-0 top-[50%] -translate-y-1/2"
              >
                <IconFullModalClose />
                <span className="sr-only">닫기</span>
              </button>
              {title && <span className="text-[18px] tracking-05 text-text-black">{title}</span>}
            </div>
          </div>

          <div className="px-[16px] py-[14px]">{children}</div>
        </div>
      </div>
    ),
    modalRoot,
  );
};
