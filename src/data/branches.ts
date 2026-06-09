import type { Branch } from "@/types";

export const branches: Branch[] = [
  {
    id: "al-akramiyah",
    name: "فرع الأكرمية",
    address: "مقابل جامع جنيد",
    area: "الأكرمية",
    phone: "0952409006",
    coordinates: {
      lat: 36.2152,
      lng: 37.1416,
    },
    image: {
      src: "/images/branches/akramiyah.jpg",
      alt: "فرع الأكرمية",
    },
    order: 1,
  },
  {
    id: "bab-al-faraj",
    name: "فرع باب الفرج",
    address: "سوق الصابون",
    area: "باب الفرج",
    phone: "0952409006",
    coordinates: {
      lat: 36.2028,
      lng: 37.1528,
    },
    image: {
      src: "/images/branches/bab-al-faraj.jpg",
      alt: "فرع باب الفرج",
    },
    order: 2,
  },
  {
    id: "new-aleppo",
    name: "فرع حلب الجديدة",
    address: "أرينا مول",
    area: "حلب الجديدة",
    phone: "0952409006",
    coordinates: {
      lat: 36.2256,
      lng: 37.1259,
    },
    image: {
      src: "/images/branches/new-aleppo.jpg",
      alt: "فرع حلب الجديدة",
    },
    order: 3,
  },
];
