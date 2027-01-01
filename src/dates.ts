import dayjs from 'dayjs';
import 'dayjs/locale/ru';

dayjs.locale('ru');

/** «20 мая 2030, 19:00» по часам того, кто смотрит. */
export const formatDate = (value: string) => dayjs(value).format('D MMMM YYYY, HH:mm');
