import { formatRupiah } from "@/lib/format";
import { COVER_TO_AGE, type Plan } from "./constants";
import { planCoverage, type CoverageId } from "./plans";

export type ClaimRow = {
  label: string;
  amount: number | string;
  tone?: "deduct" | "total";
};

export type ClaimScenario = {
  id: string;
  title: string;
  events: string[];
  rows: ClaimRow[];
  note: string;
  plan2Only: boolean;
};

export function claimScenarios(
  plan: Plan,
  sumAssured: number,
): ClaimScenario[] {
  const amount = (id: CoverageId) =>
    planCoverage("2", sumAssured).find((coverage) => coverage.id === id)!
      .amount;
  const early = amount("early-stage");
  const icu = amount("icu");
  const renewal = amount("cancer-renewal");
  const priorClaim = plan === "2" ? early : 0;
  const initial: ClaimRow = { label: "UP awal", amount: sumAssured };
  const priorClaimRow: ClaimRow[] = priorClaim
    ? [
        {
          label: "Klaim akselerasi sebelumnya",
          amount: priorClaim,
          tone: "deduct",
        },
      ]
    : [];

  return [
    {
      id: "early-cancer",
      title: "Terdiagnosis kanker tahap awal",
      plan2Only: true,
      events: [
        "Nasabah melakukan pemeriksaan dan terdiagnosis kanker kandung kemih tahap awal yang memenuhi definisi polis.",
      ],
      rows: [
        initial,
        { label: "Klaim kanker tahap awal (25% UP)", amount: early },
        { label: "Sisa UP utama", amount: sumAssured - early, tone: "total" },
      ],
      note: `Nasabah menerima ${formatRupiah(early)} untuk membantu kebutuhan finansial selama pengobatan dan pemulihan. Jika kemudian memenuhi syarat penyakit kritis tahap akhir, manfaat akhirnya dihitung setelah pengurangan klaim akselerasi.`,
    },
    {
      id: "early-heart",
      title: "Mengalami serangan jantung tahap awal",
      plan2Only: true,
      events: [
        "Nasabah mengalami gangguan jantung dan menjalani pemeriksaan. Diagnosis termasuk salah satu dari 65 penyakit tahap awal sesuai definisi polis.",
      ],
      rows: [
        initial,
        { label: "Klaim tahap awal (25% UP)", amount: early },
        { label: "Sisa UP utama", amount: sumAssured - early, tone: "total" },
      ],
      note: "Tidak semua gangguan jantung atau penyumbatan pembuluh darah otomatis memenuhi kriteria klaim. Diagnosis dan tingkat keparahannya harus sesuai definisi penyakit dalam polis.",
    },
    {
      id: "icu",
      title: "Dirawat di ICU selama 5 hari menggunakan ventilator",
      plan2Only: true,
      events: [
        "Nasabah mengalami komplikasi penyakit dan harus dirawat di ICU dengan ventilasi invasif secara terus-menerus selama 120 jam.",
      ],
      rows: [
        initial,
        { label: "Klaim ICU (25% UP, maks. Rp250 jt)", amount: icu },
        { label: "Sisa UP utama", amount: sumAssured - icu, tone: "total" },
      ],
      note: "Rawat inap biasa selama lima hari tidak otomatis mendapatkan manfaat ini. Harus memenuhi persyaratan ICU dan ventilasi invasif minimal 120 jam.",
    },
    {
      id: "cancer-renewal",
      title: "Kanker tahap awal, kemudian kanker berbeda",
      plan2Only: true,
      events: [
        "Tahun pertama: nasabah didiagnosis kanker tahap awal.",
        `Menerima klaim ${formatRupiah(early)}.`,
        "Lebih dari 12 bulan kemudian, didiagnosis kanker tahap awal berbeda di organ lain.",
        "Memenuhi kriteria histologi dan patologi.",
      ],
      rows: [
        { label: "Kanker tahap awal pertama", amount: early },
        { label: "Pembaruan UP kanker", amount: renewal },
        { label: "Total diterima", amount: early + renewal, tone: "total" },
      ],
      note: `Sisa UP utama tetap ${formatRupiah(sumAssured - early)} karena manfaat pembaruan kanker merupakan manfaat tambahan yang tidak mengurangi UP utama.`,
    },
    {
      id: "late-stage",
      title: "Terkena penyakit kritis tahap akhir",
      plan2Only: false,
      events: [
        "Nasabah didiagnosis salah satu penyakit kritis tahap akhir yang memenuhi definisi polis, misalnya kanker yang memenuhi kriteria tahap akhir.",
      ],
      rows: [
        initial,
        { label: "Klaim tahap akhir (100% UP)", amount: sumAssured },
        ...priorClaimRow,
        {
          label: "Manfaat dibayarkan",
          amount: sumAssured - priorClaim,
          tone: "total",
        },
      ],
      note: `${priorClaim ? `Contoh ini mengasumsikan klaim akselerasi ${formatRupiah(priorClaim)} sudah dibayarkan sebelumnya. ` : ""}Setelah pembayaran 100% UP dan tambahan UP (jika ada), pertanggungan berakhir.`,
    },
    {
      id: "death",
      title: "Meninggal dunia",
      plan2Only: false,
      events: [
        "Tertanggung meninggal dunia selama masa pertanggungan dan polis masih aktif.",
      ],
      rows: [
        initial,
        ...priorClaimRow,
        {
          label: "Manfaat meninggal dunia",
          amount: sumAssured - priorClaim,
          tone: "total",
        },
      ],
      note: "Dibayarkan kepada penerima manfaat yang ditunjuk, setelah pengurangan klaim akselerasi dan kewajiban lainnya jika ada.",
    },
    {
      id: "maturity",
      title: `Tidak pernah mengalami penyakit kritis sampai usia ${COVER_TO_AGE} tahun`,
      plan2Only: false,
      events: [
        "Tertanggung tetap hidup sampai akhir masa pertanggungan, polis aktif, dan belum ada pembayaran UP sampai 100%.",
      ],
      rows: [
        { label: "UP", amount: sumAssured },
        { label: "Tambahan nilai tunai", amount: "Jika ada" },
        {
          label: "Total manfaat",
          amount: `${formatRupiah(sumAssured)} + nilai tunai (jika ada)`,
          tone: "total",
        },
      ],
      note: "Jika pernah ada klaim akselerasi, manfaat akhir dibayarkan setelah dikurangi klaim tersebut.",
    },
  ];
}
