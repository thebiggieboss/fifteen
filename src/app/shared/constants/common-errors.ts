import {ICommonError} from '../interfaces/common-error.interface';

export const commonErrors: Record<number, ICommonError> = {
  500: {
    title: 'Error occurred',
    subtitle: 'Please, try later',
  },
  404: {
    title: '404',
    subtitle: 'Page not found',
  },
  403: {
    title: 'Forbidden',
    subtitle: 'Access denied',
  },
}
