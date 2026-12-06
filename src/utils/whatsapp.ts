import type { Language } from '../types.ts';

export const DEFAULT_WHATSAPP_BASE = 'https://wa.me/996702155157';

export function buildWhatsappUrl(baseLink: string, message: string): string {
  const cleanBase = baseLink && baseLink.startsWith('https://wa.me/')
    ? baseLink.split('?')[0]
    : DEFAULT_WHATSAPP_BASE;
  return `${cleanBase}?text=${encodeURIComponent(message)}`;
}

export interface BookingMessagePayload {
  bookingId: string;
  fullName: string;
  country: string;
  whatsappNumber: string;
  email: string;
  arrivalDate: string;
  departureDate: string;
  guestsCount: number;
  pickupLocation: string;
  destination: string;
  accommodationNeeds: string;
  transportationNeeds: string;
  preferredLanguage: string;
  message: string;
}

export function formatBookingWhatsappMessage(lang: Language, data: BookingMessagePayload): string {
  if (lang === 'ru') {
    return [
      `Здравствуйте! Новая заявка с сайта DISCOVER ISSYK-KUL (${data.bookingId}):`,
      `Имя: ${data.fullName}`,
      `Страна: ${data.country}`,
      `WhatsApp: ${data.whatsappNumber}`,
      `Email: ${data.email}`,
      `Даты: ${data.arrivalDate} — ${data.departureDate}`,
      `Гостей: ${data.guestsCount}`,
      `Место встречи: ${data.pickupLocation}`,
      `Направление: ${data.destination}`,
      `Жильё: ${data.accommodationNeeds || 'Требуется консультация'}`,
      `Транспорт: ${data.transportationNeeds || 'Через партнёров по согласованию'}`,
      `Язык общения: ${data.preferredLanguage}`,
      data.message ? `Комментарий: ${data.message}` : '',
      `Прошу подтвердить возможность организации поездки.`,
    ]
      .filter(Boolean)
      .join('\n');
  }

  if (lang === 'kg') {
    return [
      `Саламатсызбы! DISCOVER ISSYK-KUL сайтынан жаңы суроо-талап (${data.bookingId}):`,
      `Аты-жөнү: ${data.fullName}`,
      `Өлкө: ${data.country}`,
      `WhatsApp: ${data.whatsappNumber}`,
      `Email: ${data.email}`,
      `Даталар: ${data.arrivalDate} — ${data.departureDate}`,
      `Конок саны: ${data.guestsCount}`,
      `Тосуп алуу жери: ${data.pickupLocation}`,
      `Багыт: ${data.destination}`,
      `Жатакана: ${data.accommodationNeeds || 'Кеңеш керек'}`,
      `Транспорт: ${data.transportationNeeds || 'Өнөктөштөр аркылуу макулдашуу'}`,
      `Тил: ${data.preferredLanguage}`,
      data.message ? `Билдирүү: ${data.message}` : '',
      `Сапарды уюштуруу мүмкүнчүлүгүн тастыктап коюуңузду суранам.`,
    ]
      .filter(Boolean)
      .join('\n');
  }

  return [
    `Hello! New booking request from DISCOVER ISSYK-KUL (${data.bookingId}):`,
    `Full Name: ${data.fullName}`,
    `Country: ${data.country}`,
    `WhatsApp: ${data.whatsappNumber}`,
    `Email: ${data.email}`,
    `Dates: ${data.arrivalDate} to ${data.departureDate}`,
    `Guests: ${data.guestsCount}`,
    `Pickup Location: ${data.pickupLocation}`,
    `Destination: ${data.destination}`,
    `Accommodation: ${data.accommodationNeeds || 'Need recommendations'}`,
    `Transportation: ${data.transportationNeeds || 'Arrange via partner driver'}`,
    `Preferred Language: ${data.preferredLanguage}`,
    data.message ? `Message: ${data.message}` : '',
    `Please confirm availability and details directly.`,
  ]
    .filter(Boolean)
    .join('\n');
}
