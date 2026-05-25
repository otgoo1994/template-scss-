/* eslint-disable react/require-default-props */
import { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '~/shared/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  btnId?: string;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  label?: string;
  icon?: ReactNode;
  disabled?: boolean;
  variant?: 'primary' | 'outline' | 'ghost' | 'info' | 'image';
}

export const ComButton = ({
  btnId,
  type,
  className,
  label,
  icon,
  disabled = false,
  variant,
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type ?? 'button'}
      id={btnId}
      className={cn('button', {
        primary: variant === 'primary' && !disabled,
        info: variant === 'info' && !disabled,
        'outline-button': variant === 'outline' && !disabled,
        ghost: variant === 'ghost' && !disabled,
        'image-button': variant === 'image' && !disabled,
        disabled: disabled,
        [className || '']: className,
      })}
      {...props}
    >
      {variant === 'image' ? icon : label}
    </button>
  );
};
