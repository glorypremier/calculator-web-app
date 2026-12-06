import type { Plan } from "./constants";

export type PlanInfo = {
  title: string;
  region: string;
  limitLabel: string;
  gemClass: string;
  coverageArea: string;
  annualLimit: string;
  booster: string;
  outsideArea: string;
  room: string;
  benefits: string[];
};

const benefitsWithRoom = (...roomFacilities: string[]) => [
  "Perlindungan rawat inap & pembedahan dijamin hingga usia 110 tahun.",
  ...roomFacilities,
  "Rawat jalan terkait rawat inap (30 hari sebelum & 90 hari sesudah perawatan).",
  "Perlindungan kanker lengkap (kemoterapi, radioterapi, immunotherapy, dll) dibayar sesuai tagihan.",
  "Santunan meninggal dunia (biaya pemakaman) sebesar Rp30.000.000.",
  "No Claim Bonus: Kenaikan manfaat tahunan sampai 50% dari manfaat tahunan awal.",
  "No Claim Discount: diskon premi 10% di tahun ke-1, naik menjadi 15% pada tahun seterusnya.",
];

export const PLAN_INFO: Record<Plan, PlanInfo> = {
  "Jade ID": {
    title: "Jade Indonesia",
    region: "ID Coverage",
    limitLabel: "Rp4 M / Thn",
    gemClass: "text-teal-500",
    coverageArea: "Indonesia Saja",
    annualLimit: "Rp 4.000.000.000",
    booster: "Rp 6.000.000.000 (Seumur Hidup)",
    outsideArea: "Rp 100.000.000",
    room: "Double Standard Room / Rp 500.000 (Mana yang lebih besar)",
    benefits: benefitsWithRoom(
      "Fasilitas kamar Double Standard Room di Indonesia (Atau Rp500.000/hari).",
    ),
  },
  Jade: {
    title: "Jade",
    region: "Asia Coverage",
    limitLabel: "Rp4 M / Thn",
    gemClass: "text-emerald-500",
    coverageArea: "Seluruh Asia (Kecuali SG, HK, JP)",
    annualLimit: "Rp 4.000.000.000",
    booster: "Rp 6.000.000.000 (Seumur Hidup)",
    outsideArea: "Rp 100.000.000",
    room: "Double Standard Room / Rp 500.000 (Mana yang lebih besar)",
    benefits: benefitsWithRoom(
      "Fasilitas kamar Double Standard Room di Indonesia, Malaysia, dan negara Asia sesuai wilayah.",
    ),
  },
  "Topaz ID": {
    title: "Topaz Indonesia",
    region: "ID Coverage",
    limitLabel: "Rp10 M / Thn",
    gemClass: "text-orange-500",
    coverageArea: "Indonesia Saja",
    annualLimit: "Rp 10.000.000.000",
    booster: "Rp 8.000.000.000",
    outsideArea: "Rp 200.000.000",
    room: "Single Standard Room",
    benefits: benefitsWithRoom(
      "Fasilitas Kamar Pribadi (Single Standard Room) tanpa batas harga kamar.",
    ),
  },
  Topaz: {
    title: "Topaz",
    region: "Asia Coverage",
    limitLabel: "Rp10 M / Thn",
    gemClass: "text-amber-500",
    coverageArea: "Seluruh Asia (Kecuali SG, HK, JP)",
    annualLimit: "Rp 10.000.000.000",
    booster: "Rp 8.000.000.000",
    outsideArea: "Rp 200.000.000",
    room: "Single Standard Room",
    benefits: benefitsWithRoom(
      "Fasilitas Kamar Pribadi (Single Standard Room) kecuali wilayah SG, HK, JP.",
    ),
  },
  Emerald: {
    title: "Emerald",
    region: "World Coverage",
    limitLabel: "Rp10 M / Thn",
    gemClass: "text-purple-500",
    coverageArea: "Seluruh Dunia (Kecuali AS / USA)",
    annualLimit: "Rp 10.000.000.000",
    booster: "Rp 8.000.000.000",
    outsideArea: "Rp 200.000.000",
    room: "Single Standard Room",
    benefits: benefitsWithRoom(
      "Biaya kamar Asia (kecuali SG, HK, JP) hingga Rp1.000.000/hari atau sesuai biaya Single Standard Room, mana yang lebih besar.",
      "Biaya kamar seluruh wilayah lain hingga Rp3.000.000/hari atau sesuai biaya Double Standard Room, mana yang lebih besar.",
    ),
  },
  Ruby: {
    title: "Ruby",
    region: "World Coverage",
    limitLabel: "Rp15 M / Thn",
    gemClass: "text-rose-500",
    coverageArea: "Seluruh Dunia (Kecuali AS / USA)",
    annualLimit: "Rp 15.000.000.000",
    booster: "Rp 10.000.000.000 (Semua Penyakit, 1x Seumur Hidup)",
    outsideArea: "Rp 400.000.000 / Tahun",
    room: "Single Standard Room",
    benefits: benefitsWithRoom(
      "Biaya kamar Indonesia & Malaysia hingga Rp2.000.000/hari atau sesuai biaya Single Standard Room, mana yang lebih besar.",
      "Biaya kamar Asia hingga Rp6.000.000/hari atau sesuai biaya Single Standard Room, mana yang lebih besar.",
      "Biaya kamar wilayah pertanggungan hingga Rp6.000.000/hari atau sesuai biaya Single Standard Room, mana yang lebih besar.",
    ),
  },
  Diamond: {
    title: "Diamond",
    region: "World Coverage",
    limitLabel: "Rp20 M / Thn",
    gemClass: "text-sky-500",
    coverageArea: "Seluruh Dunia (Kecuali AS / USA)",
    annualLimit: "Rp 20.000.000.000",
    booster: "Rp 15.000.000.000 (Semua Penyakit)",
    outsideArea: "Rp 600.000.000",
    room: "Single Standard Room",
    benefits: benefitsWithRoom(
      "Biaya kamar Indonesia & Malaysia hingga Rp3.000.000/hari atau sesuai biaya Single Standard Room, mana yang lebih besar.",
      "Biaya kamar seluruh wilayah lain hingga Rp9.000.000/hari atau sesuai biaya Single Standard Room, mana yang lebih besar.",
    ),
  },
};
