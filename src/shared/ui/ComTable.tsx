/* eslint-disable react/require-default-props */
import styled from 'styled-components';
import { cn } from '../utils';

interface ComTableProps {
  children: React.ReactNode;
  className?: string;
}

export const ComTable = ({ children, className }: ComTableProps) => {
  return (
    <div className={cn('table', className)}>
      <div className="table-body">
        <table>{children}</table>
      </div>
    </div>
  );
};
