/* Change your invitation details here. Dates must include the timezone offset. */
window.WEDDING = {
  groom: 'Sooraj K',
  bride: 'Anusree Anil',
  // Wedding muhurtham — drives the countdown and the celebration poppers.
  date: '2026-12-20T12:10:00+05:30',
  timeZone: 'Asia/Kolkata',
  city: 'Mokeri',
  // Wedding venue name and place (shown together on the wedding card).
  venue: 'Bride’s House: Kalpana',
  address: 'Mokeri',
  ceremonyTime: '12:10 PM – 12:40 PM',
  // End of the wedding muhurtham (used for the calendar download).
  endDate: '2026-12-20T12:40:00+05:30',
  // Dinner party, held the evening before the wedding.
  dinner: {
    date: '2026-12-19T17:30:00+05:30',
    time: '5:30 PM – 9:30 PM',
    venue: 'Groom’s House: Udhayam, Kongatta',
    mapUrl: 'https://maps.app.goo.gl/G8DngPHZhzqayGdn7'
  },
  // Google Maps link for the wedding venue (Kalpana, Mokeri).
  mapUrl: 'https://maps.app.goo.gl/su92vpkxxbFsWypX6?g_st=aw',
  heroPhoto: '',
  // What fills the two arches when no photo is set:
  //   'figure'  = drawn groom & bride in traditional Kerala dress
  //   'initial' = large gold initial under a jasmine garland
  //   'couple'  = one large arch with couplePhoto, names and families below
  portraitStyle: 'couple',
  couplePhoto: 'assets/couple-watercolor.jpg', // original photo: assets/couple.jpg
  // Leave empty to use portraitStyle above.
  // To use a real portrait later, set e.g. 'assets/groom.jpg'.
  groomPhoto: '',
  bridePhoto: '',
  groomFamily: { parents: 'S/o Mr. Rajan P V & Mrs. Sajina K', home: 'Udhayam, Pattiam, Pookode' },
  brideFamily: { parents: 'D/o Mr. Anil Kumar T & Mrs. Bindu P K', home: 'Kalpana, Mokeri, Panoor' },
  // Optional one-line descriptions shown under the family details. Leave empty to hide.
  groomDescription: '',
  brideDescription: ''
};

