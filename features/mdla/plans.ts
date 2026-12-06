import type { Benefit } from "@/components/benefits";
import { formatRupiah } from "@/lib/format";
import type { Plan } from "./constants";

export type PlanInfo = {
  title: string;
  badge: string;
  summary: string;
  maturity: (sumAssured: number) => string;
};

export const PLAN_INFO: Record<Plan, PlanInfo> = {
  A: {
    title: "Plan A",
    badge: "Proteksi murni",
    summary:
      "Perlindungan jiwa murni dengan premi paling terjangkau, tanpa manfaat akhir.",
    maturity: () => "Tanpa manfaat akhir",
  },
  B: {
    title: "Plan B",
    badge: "Premi kembali 100%",
    summary:
      "100% premi dikembalikan jika tertanggung hidup hingga akhir masa pertanggungan.",
    maturity: () => "100% premi kembali",
  },
  C: {
    title: "Plan C",
    badge: "Cair 100% UP",
    summary:
      "100% UP dibayarkan jika tertanggung hidup hingga akhir masa pertanggungan.",
    maturity: (sumAssured) => `100% UP · ${formatRupiah(sumAssured)}`,
  },
};

export const MDLA_BENEFITS: Benefit[] = [
  {
    title: "Bebas Pilih Manfaat Akhir Masa Pertanggungan",
    description:
      "Bebas pilih Manfaat Akhir Masa Pertanggungan antara tidak ada, 100% pengembalian Premi, atau 100% Uang Pertanggungan.",
  },
  {
    title: "Bebas Pilih Masa Pertanggungan",
    description:
      "Bebas pilih Masa Pertanggungan mulai dari 20 tahun hingga 90 tahun yang disesuaikan dengan kebutuhan.",
  },
  {
    title: "Bebas Pilih Masa Pembayaran Premi",
    description:
      "Bebas pilih Masa Pembayaran Premi antara 5/10/15/20 tahun sesuai dengan rencana finansial.",
  },
  {
    title: "Bebas Pilih Perlindungan Tambahan",
    description:
      "Bebas pilih perlindungan tambahan berupa tambahan UP dan/atau pembebasan Premi karena penyakit kritis.",
  },
];
