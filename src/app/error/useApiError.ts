import axios from 'axios';
import { useCallback, useMemo } from 'react';

const toastSettings = {
  autoClose: 3000,
  hideProgressBar: true,
  pauseOnHover: false,
  draggable: false,
};

export const useApiError = () => {
  const statusHandlers = useMemo(
    () => ({
      400: (msg: string) => {
        console.log(`400 Error:: ${msg}`, toastSettings);
      },
      401: (msg: string, errorCode: string) => {
        console.log(`401 Error:: ${msg}`, toastSettings);
      },
      403: (msg: string) => console.log(`403 Error:: ${msg}`, toastSettings),
      404: (msg: string) => console.log(`404 Error:: ${msg}`, toastSettings),
      500: () => console.log('500 Error:: A server error occurred.', toastSettings),
      default: () => console.log('An unknown error occurred on the server.', toastSettings),
    }),
    [],
  );

  const handleError = useCallback(
    (error: unknown) => {
      if (axios.isAxiosError(error)) {
        if (error.response) {
          const httpStatus = error.response?.status;
          const errorResponse = error.response?.data;
          const httpMessage = errorResponse.message
            ? errorResponse.message
            : errorResponse.head.message;
          const httpErrorCode = errorResponse.error
            ? errorResponse.error || null
            : errorResponse.head.code || null;
          const handle =
            httpStatus && statusHandlers[httpStatus as keyof typeof statusHandlers]
              ? statusHandlers[httpStatus as keyof typeof statusHandlers]
              : statusHandlers.default;

          handle(httpMessage, httpErrorCode);
        } else {
          console.log('The server connection is not stable.', toastSettings);
        }
      } else {
        console.log('A network connection error or another error has occurred.', toastSettings);
      }
    },
    [statusHandlers],
  );

  return { handleError };
};
