/*
 * Божур · settings read by the page and copied to the top of the Google script (apps-script/Code.gs).
 * A made-up demo studio: names, hours and days are invented. Days are ISO weekdays: 1 = Monday … 7 = Sunday.
 */
var SHOP_CONFIG = {
  shopName: 'Божур',
  personLabel: 'Татуист',
  tz: 'Europe/Sofia',
  address: 'ул. Железарска, Капана, Пловдив',
  siteUrl: '',               // public address with the trailing slash; used for cancel links in invitations
  ownerEmail: '',            // never fill this in here: the file is public. Set it only in the private Code.gs

  slotStep: 30,              // a consultation starts on the hour or the half hour
  leadMinutes: 240,          // earliest booking: four hours from now
  horizonDays: 28,           // latest booking: four weeks ahead
  maxFuturePerPhone: 2,      // upcoming bookings one phone number may hold

  hours: { 1: null, 2: ['11:00', '19:00'], 3: ['11:00', '19:00'], 4: ['11:00', '19:00'], 5: ['11:00', '19:00'], 6: ['11:00', '17:00'], 7: null },

  // The first service is the one behind "first free slot". Price 0 shows as "безплатно".
  services: [
    { id: 'consult', name: 'Консултация', minutes: 30, price: 0, color: '11' },
    { id: 'touchup', name: 'Корекция до 3 месеца', minutes: 30, price: 0, color: '8' },
  ],

  // Photo: assets/img/person-<id>.webp, 800×898. calendarId stays '' here; setup() makes the calendars.
  barbers: [
    { id: 'mila', name: 'Мила', role: 'фина линия и цветя', days: [2, 3, 4, 5, 6], calendarId: '' },
    { id: 'stefan', name: 'Стефан', role: 'блекуърк и орнамент', days: [2, 3, 4, 5], calendarId: '' },
    { id: 'vlado', name: 'Владо', role: 'традиционал и цвят', days: [3, 4, 5, 6], calendarId: '' },
  ],
};

if (typeof module !== 'undefined' && module.exports) module.exports = SHOP_CONFIG;
