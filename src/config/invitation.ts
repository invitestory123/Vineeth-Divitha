/**
 * Single source of truth for one couple's invitation.
 * Duplicate the project, edit this file, swap the images in src/assets, deploy.
 */

export type EventDetail = {
  id: string;
  label: string;
  title: string;
  startsAt: string;
  endsAt: string;
  dateLabel: string;
  dayLabel: string;
  timeLabel: string;
  venueName: string;
  venueAddress: string;
  mapsUrl: string;
  secondaryEvent?: {
    label: string;
    timeLabel: string;
    venueName: string;
    venueAddress: string;
    mapsUrl: string;
  };
  note: string;
};

export type VenueDetail = {
  id: string;
  role: string;
  eventDate: string;
  name: string;
  address: string;
  mapsQuery: string;
  url: string;
  lat: number;
  lng: number;
};

export const invitation = {
  couple: {
    bride: "Divitha Clarene Y. P.",
    brideShort: "Divitha",
    brideCredentials: "BBA / MBA",
    brideParents: "D/o Mrs. Pushpa Kumari. R & Late Mr. Yohan Raju. J",
    groom: "Vineeth Kumar",
    groomShort: "Vineeth",
    groomCredentials: "BE",
    groomParents: "S/o Mrs. Sagaya Mary & Late Mr. Anthony Raju",
    hashtag: "#VineethWedsDivitha",
  },
  invite: {
    kicker: "Mrs. Sagaya Mary & Late Mr. Anthony Raju",
    line: "solicit your gracious presence with family & friends on the auspicious occasion of the marriage of our son",
  },
  event: {
    title: "The Wedding of Vineeth & Divitha",
    /** ISO with timezone offset — India Standard Time */
    startsAt: "2027-01-28T10:30:00+05:30",
    endsAt: "2027-01-28T15:00:00+05:30",
    dateLabel: "28 . 01 . 2027",
    heroDateLabel: "28 & 31 . 01 . 2027",
    dayLabel: "Thursday",
    timeLabel: "10:30 in the morning",
    dressCode: "Traditional / Festive Attire",
    note: "Followed by Muhurtham Lunch at 12:00 Noon",
  },
  venue: {
    name: "St. Francis Xavier's Cathedral",
    address: "Frazer Town, Bengaluru - 560 005",
    mapsQuery: "St. Francis Xavier's Cathedral, Frazer Town, Bengaluru 560005",
    url: "https://share.google/Qd8kUcN4DxsbU971u",
    lat: 12.9922,
    lng: 77.6143,
  },
  events: [
    {
      id: "wedding",
      label: "The Wedding",
      title: "Wedding of Vineeth & Divitha",
      startsAt: "2027-01-28T10:30:00+05:30",
      endsAt: "2027-01-28T15:00:00+05:30",
      dateLabel: "28 . 01 . 2027",
      dayLabel: "Thursday",
      timeLabel: "Wedding Mass at 10:30 a.m.",
      venueName: "St. Francis Xavier's Cathedral",
      venueAddress: "Frazer Town, Bengaluru - 560 005",
      mapsUrl: "https://share.google/Qd8kUcN4DxsbU971u",
      secondaryEvent: {
        label: "Muhurtham Lunch",
        timeLabel: "12:00 Noon onwards",
        venueName: "King's Grand Community Hall",
        venueAddress: "Frazer Town, Bengaluru - 560 005",
        mapsUrl: "https://share.google/5mSqtNi5mRRRGJl5a",
      },
      note: "Followed by lunch & celebrations",
    },
    {
      id: "reception",
      label: "The Reception",
      title: "Wedding Reception of Vineeth & Divitha",
      startsAt: "2027-01-31T18:00:00+05:30",
      endsAt: "2027-01-31T22:30:00+05:30",
      dateLabel: "31 . 01 . 2027",
      dayLabel: "Sunday",
      timeLabel: "6:00 p.m. onwards",
      venueName: "King's Court",
      venueAddress: "Gate No. 5, Palace Ground, Bellary Road, Bengaluru - 560 080",
      mapsUrl: "https://share.google/t7b2wrdcH7WywsFXh",
      note: "Hosted by Anthonamma & Mariswamappa Family and Theresamma & Anthonappa Family",
    },
  ] satisfies EventDetail[],
  venues: [
    {
      id: "wedding-cathedral",
      role: "Wedding Mass",
      eventDate: "Thu, 28 Jan · 10:30 AM",
      name: "St. Francis Xavier's Cathedral",
      address: "Frazer Town, Bengaluru - 560 005",
      mapsQuery: "St. Francis Xavier's Cathedral, Frazer Town, Bengaluru 560005",
      url: "https://share.google/Qd8kUcN4DxsbU971u",
      lat: 12.9922,
      lng: 77.6143,
    },
    {
      id: "muhurtham-lunch",
      role: "Muhurtham Lunch",
      eventDate: "Thu, 28 Jan · 12:00 Noon",
      name: "King's Grand Community Hall",
      address: "Frazer Town, Bengaluru - 560 005",
      mapsQuery: "King's Grand Community Hall, Frazer Town, Bengaluru 560005",
      url: "https://share.google/5mSqtNi5mRRRGJl5a",
      lat: 12.996,
      lng: 77.616,
    },
    {
      id: "reception-court",
      role: "Wedding Reception",
      eventDate: "Sun, 31 Jan · 6:00 PM onwards",
      name: "King's Court",
      address: "Gate No. 5, Palace Ground, Bellary Road, Bengaluru - 560 080",
      mapsQuery: "King's Court, Gate No. 5, Palace Ground, Bellary Road, Bengaluru 560080",
      url: "https://share.google/t7b2wrdcH7WywsFXh",
      lat: 13.0056,
      lng: 77.5903,
    },
  ] satisfies VenueDetail[],
  story: [
    {
      year: "Together",
      title: "Two Hearts, One Promise",
      text: "Guided by grace and blessed by our families, two paths intertwined into a shared journey of love, laughter, and faith.",
      image: "story-2",
    },
    {
      year: "The Celebration",
      title: "28th January 2027",
      text: "Join us as we exchange our vows in Holy Matrimony at St. Francis Xavier's Cathedral, followed by Muhurtham Lunch at King's Grand Community Hall.",
      image: "story-1",
    },
    {
      year: "The Reception",
      title: "31st January 2027",
      text: "An evening of joy, music, and warm wishes under the lights at King's Court, Palace Ground, as we begin our new chapter together.",
      image: "story-3",
    },
  ],
  blessing: {
    line: "“What God has joined together, let no one separate.”",
    translation:
      "With love, gratitude, and blessings from Mrs. Sagaya Mary & Late Mr. Anthony Raju, Mrs. Pushpa Kumari. R & Late Mr. Yohan Raju. J, and both families.",
    source: "Matthew 19:6",
  },
  footer: {
    families: "# 2&3, Vineeth Nilaya, 2nd Cross, 2nd Main, Arekere, Bengaluru - 560 076",
    contacts: [{ name: "Call Family · 91086 00111", phone: "+919108600111" }],
  },
  music: {
    youtubeId: "_BduB3uQciw",
    title: "Kudmayi",
  },
  meta: {
    title: "Vineeth & Divitha — Wedding Invitation",
    description:
      "Vineeth Kumar and Divitha Clarene cordially invite you to their Wedding on January 28, 2027 at St. Francis Xavier's Cathedral & King's Grand Community Hall, and Reception on January 31, 2027 at King's Court, Palace Ground, Bengaluru.",
    url: "/",
    image: "/og-image.jpg",
    siteName: "Vineeth & Divitha Wedding",
  },
} as const;

export type Invitation = typeof invitation;
