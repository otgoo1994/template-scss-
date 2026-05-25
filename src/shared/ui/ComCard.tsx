/* eslint-disable react/require-default-props */
import React from 'react';

interface ComFullModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children?: React.ReactNode;
}

export const ComModal = ({ isOpen, onClose, title, children }: ComFullModalProps) => {
  return <div className="px-[16px] py-[14px]">{children}</div>;
};
