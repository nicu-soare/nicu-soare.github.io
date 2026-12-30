type Result = {
  /** Song and artist as displayed, with diacritics. */
  song: string;
  artist: string;
  /** Place in the final, or how the entry ended without one. */
  place: number | "semifinal" | "cancelled";
};

/** Contest results by year. Source: Wikipedia, Moldova in the Eurovision Song Contest. */
export const results: Record<number, Result> = {
  2005: { song: "Boonika bate doba", artist: "Zdob și Zdub", place: 6 },
  2006: {
    song: "Loca",
    artist: "Arsenium, Natalia Gordienko, Connect-R",
    place: 20,
  },
  2007: { song: "Fight", artist: "Natalia Barbu", place: 10 },
  2008: {
    song: "A Century of Love",
    artist: "Geta Burlacu",
    place: "semifinal",
  },
  2009: { song: "Hora din Moldova", artist: "Nelly Ciobanu", place: 14 },
  2010: { song: "Run Away", artist: "SunStroke Project, Olia Tira", place: 22 },
  2011: { song: "So Lucky", artist: "Zdob și Zdub", place: 12 },
  2012: { song: "Lăutar", artist: "Pasha Parfeni", place: 11 },
  2013: { song: "O mie", artist: "Aliona Moon", place: 11 },
  2014: { song: "Wild Soul", artist: "Cristina Scarlat", place: "semifinal" },
  2015: {
    song: "I Want Your Love",
    artist: "Eduard Romanyuta",
    place: "semifinal",
  },
  2016: { song: "Falling Stars", artist: "Lidia Isac", place: "semifinal" },
  2017: { song: "Hey Mamma", artist: "SunStroke Project", place: 3 },
  2018: { song: "My Lucky Day", artist: "DoReDoS", place: 10 },
  2019: { song: "Stay", artist: "Anna Odobescu", place: "semifinal" },
  2020: { song: "Prison", artist: "Natalia Gordienko", place: "cancelled" },
  2021: { song: "Sugar", artist: "Natalia Gordienko", place: 13 },
  2022: {
    song: "Trenulețul",
    artist: "Zdob și Zdub, Frații Advahov",
    place: 7,
  },
  2023: { song: "Soarele și luna", artist: "Pasha Parfeni", place: 18 },
  2024: { song: "In the Middle", artist: "Natalia Barbu", place: "semifinal" },
  2026: { song: "Viva, Moldova!", artist: "Satoshi", place: 8 },
};
