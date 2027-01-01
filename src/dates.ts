import dayjs from 'dayjs';
import 'dayjs/locale/ru';

dayjs.locale('ru');

/** «20 мая 2030, 19:00» по часам того, кто смотрит. */
export const formatDate = (value: string) => dayjs(value).format('D MMMM YYYY, HH:mm');

/** Время из поля формы → точный момент, одинаковый для всех часовых поясов. */
export const toServerDate = (value: string) => dayjs(value).toISOString();

/** Дата с сервера → вид, который понимает поле datetime-local. */
export const toFieldDate = (value: string) => dayjs(value).format('YYYY-MM-DDTHH:mm');
