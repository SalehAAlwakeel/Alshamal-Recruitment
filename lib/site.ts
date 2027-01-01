/**
 * Everything that changes often lives here: phone numbers, countries, fees,
 * working hours and address. Edit this file and the whole site updates.
 */
import type { Language } from "@/lib/translations";

type Text = Record<Language, string>;

export const site = {
  url: "https://www.shamalsaudi.com",
  name: { ar: "شركة الشمال للاستقدام", en: "Alshamal Recruiting Co." } as Text,
  commercialRegister: "1010441200",
  instagram: {
    handle: "@alshamalksa_",
    url: "https://www.instagram.com/alshamalksa_",
  },
  hours: {
    ar: "من الأحد إلى الخميس، 10 صباحًا إلى 6 مساءً",
    en: "Sunday to Thursday, 10 am to 6 pm",
  } as Text,
  address: {
    ar: "الدور الثاني، 6547 طريق عثمان بن عفان الفرعي، حي الازدهار، الرياض 12485",
    en: "Floor 2, 6547 Uthman Ibn Affan Branch Rd, Al Izdihar, Riyadh 12485",
  } as Text,
  mapEmbed:
    "https://www.google.com/maps?q=Floor+2,+6547+Uthman+Ibn+Affan+Branch+Rd,+Al+Izdihar,+Riyadh+12485,+Saudi+Arabia&output=embed",
};

export type Phone = { number: string; whatsapp: boolean; call: boolean };

/** Shown in the header, the contact sections and the footer, in this order. */
export const phones: Phone[] = [
  { number: "0552006060", whatsapp: true, call: true },
  { number: "0597372664", whatsapp: false, call: true },
  { number: "0562019199", whatsapp: true, call: false },
];

export type Country = {
  /** Same value the admin page saves for a helper's nationality. */
  key: string;
  name: Text;
  role: Text;
  flag: string;
  /** Recruitment fee in riyals, VAT included. */
  fee: number;
  /** Words that identify this country in older helper records. */
  match: string[];
};

/** Set to false to hide the fees everywhere and keep only the countries. */
export const showFees = true;

const houseWorkers: Text = { ar: "عمالة منزلية", en: "House workers" };
const drivers: Text = { ar: "سائقون", en: "Drivers" };

export const countries: Country[] = [
  {
    key: "Philippines",
    name: { ar: "الفلبين", en: "Philippines" },
    role: houseWorkers,
    flag: "/flags/philippines.svg",
    fee: 14725,
    match: ["philippin", "filipin", "فلبين"],
  },
  {
    key: "Burundi",
    name: { ar: "بوروندي", en: "Burundi" },
    role: houseWorkers,
    flag: "/flags/burundi.svg",
    fee: 5500,
    match: ["burundi", "بوروندي"],
  },
  {
    key: "Ethiopia",
    name: { ar: "إثيوبيا", en: "Ethiopia" },
    role: houseWorkers,
    flag: "/flags/ethiopia.svg",
    fee: 3600,
    match: ["ethiopia", "إثيوبيا", "اثيوبيا", "أثيوبيا"],
  },
  {
    key: "India",
    name: { ar: "الهند", en: "India" },
    role: drivers,
    flag: "/flags/india.svg",
    fee: 4000,
    match: ["india", "الهند", "هندي"],
  },
];

export function findCountry(nationality: string): Country | undefined {
  const value = nationality.trim().toLowerCase();
  return countries.find((c) => c.match.some((m) => value.includes(m)));
}

const international = (number: string) => `966${number.replace(/^0/, "")}`;

export const telLink = (number: string) => `tel:+${international(number)}`;

const mainWhatsapp = phones.find((p) => p.whatsapp)!.number;

export const whatsappLink = (text?: string, number: string = mainWhatsapp) =>
  `https://wa.me/${international(number)}${
    text ? `?text=${encodeURIComponent(text)}` : ""
  }`;

export const formatFee = (fee: number) => fee.toLocaleString("en-US");
