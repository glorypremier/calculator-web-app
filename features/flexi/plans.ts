import type { Benefit } from "@/components/benefits";
import type { Plan } from "./constants";

export type PlanInfo = {
  title: string;
  badge: string;
  summary: string;
  tagline: string;
  quote: string;
  benefits: Benefit[];
};

export const PLAN_INFO: Record<Plan, PlanInfo> = {
  Amanah: {
    title: "Flexi Amanah",
    badge: "Proteksi murni",
    summary: "Perlindungan jiwa murni dengan kontribusi paling terjangkau.",
    tagline: "The Power of Protection",
    quote: "Sayangi Keluarga, Siapkan Perlindungannya.",
    benefits: [
      {
        title: "Big Protection, Greater Peace of Mind",
        description:
          "Memberikan perlindungan jiwa untuk membantu menjaga kesiapan finansial keluarga ketika risiko kehidupan terjadi.",
      },
      {
        title: "Protect What Matters Most",
        description:
          "Membantu memastikan keluarga memiliki dukungan finansial ketika pencari nafkah meninggal dunia selama masa perlindungan dan Polis aktif.",
      },
      {
        title: "Long-Term Financial Security",
        description:
          "Menjadi bagian dari perencanaan keuangan jangka panjang dengan fokus pada perlindungan jiwa.",
      },
      {
        title: "Sharia-Based Protection",
        description:
          "Memberikan perlindungan yang sesuai dengan prinsip syariah.",
      },
    ],
  },
  Berkah: {
    title: "Flexi Berkah",
    badge: "Kontribusi kembali",
    summary: "Perlindungan hingga usia 110 dengan pengembalian kontribusi.",
    tagline: "Protection Today, Benefits for Tomorrow",
    quote: "Terlindungi Hari Ini, Punya Rencana untuk Esok Hari.",
    benefits: [
      {
        title: "Protection + Living Benefits",
        description:
          "Menggabungkan perlindungan jiwa dengan manfaat hidup yang dijadwalkan sesuai ketentuan plan.",
      },
      {
        title: "Planned Benefits, Planned Future",
        description:
          "Manfaat hidup yang dijadwalkan dapat menjadi bagian dari perencanaan kebutuhan finansial di masa mendatang.",
      },
      {
        title: "Milestone-Based Financial Planning",
        description:
          "Untuk usia masuk 30 hari–60 tahun, manfaat hidup dijadwalkan pada akhir tahun polis ke-20 dan ke-30. Untuk usia masuk 61–70 tahun, manfaat hidup dijadwalkan pada akhir tahun polis ke-15.",
      },
      {
        title: "Additional Policy Termination Benefit",
        description:
          "Tersedia manfaat pengakhiran polis sesuai syarat dan ketentuan program.",
      },
      {
        title: "Sharia-Based Financial Planning",
        description:
          "Membantu menyelaraskan perlindungan keluarga dan perencanaan manfaat finansial dengan prinsip syariah.",
      },
    ],
  },
  Cermat: {
    title: "Flexi Cermat",
    badge: "Cair 100% UP",
    summary: "Manfaat 100% UP dibayarkan di akhir masa asuransi.",
    tagline: "Plan Today, Prepare for Tomorrow",
    quote: "Lindungi Keluarga Sekarang, Persiapkan Manfaat untuk Nanti.",
    benefits: [
      {
        title: "Life Protection with Future Benefits",
        description:
          "Memberikan perlindungan jiwa sekaligus manfaat hidup pada akhir masa asuransi sesuai ketentuan Polis.",
      },
      {
        title: "A Future Financial Milestone",
        description:
          "Membantu nasabah merencanakan manfaat finansial yang dijadwalkan pada akhir masa perlindungan.",
      },
      {
        title: "Protection with a Long-Term Purpose",
        description:
          "Menggabungkan kebutuhan perlindungan keluarga dengan tujuan keuangan jangka panjang.",
      },
      {
        title: "Additional Policy Termination Benefit",
        description:
          "Memiliki manfaat pengakhiran polis sesuai syarat dan ketentuan program.",
      },
      {
        title: "Sharia-Based Protection Planning",
        description:
          "Mendukung perencanaan perlindungan dan manfaat masa depan berdasarkan prinsip syariah.",
      },
    ],
  },
};
