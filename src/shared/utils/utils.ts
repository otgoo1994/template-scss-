import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { jwtDecode } from 'jwt-decode';

export const sleep = async (ms: number) => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

export const cn = (...args: any) => {
  return twMerge(clsx(args));
};

export const getUserInfo = () => {
  const token = localStorage.getItem('accessToken');
  if (!token) return null;

  const user = jwtDecode(token);
  return user;
};


export const isEmpty = (str: string) => {
  return /^(?:\s|&nbsp;|<br\s*\/?>|<p>(?:\s|&nbsp;|<br\s*\/?>)*<\/p>)*$/i.test(str);
};
