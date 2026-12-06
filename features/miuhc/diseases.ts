export type Disease = {
  label: string;
  tags: string;
  description?: string;
};

export type DiseaseGroup = {
  title?: string;
  diseases: Disease[];
};

export type DiseaseCategoryId = "cover-1" | "cover-12" | "cover-24" | "exclude";

export type DiseaseCategory = {
  id: DiseaseCategoryId;
  covered: boolean;
  groups: DiseaseGroup[];
};

export const DISEASE_CATEGORIES: DiseaseCategory[] = [
  {
    id: "cover-1",
    covered: true,
    groups: [
      {
        title: "Penyakit Infeksi",
        diseases: [
          { label: "Demam Berdarah (DBD)", tags: "infeksi demam berdarah dbd" },
          { label: "Tifus", tags: "infeksi tifus thypus" },
          { label: "Pneumonia", tags: "infeksi paru pneumonia" },
          { label: "COVID-19", tags: "infeksi virus covid19 corona" },
          { label: "Hepatitis", tags: "infeksi liver hepatitis" },
          { label: "Infeksi saluran kemih", tags: "infeksi saluran kemih isk" },
          { label: "Infeksi paru-paru", tags: "infeksi paru-paru" },
          { label: "Sepsis", tags: "infeksi darah sepsis" },
          {
            label: "Radang usus",
            tags: "infeksi pencernaan radang usus appendicitis",
          },
          {
            label: "Radang lambung",
            tags: "infeksi pencernaan radang lambung maag",
          },
          { label: "Radang hati", tags: "infeksi liver radang hati" },
          { label: "Radang pankreas", tags: "infeksi radang pankreas" },
        ],
      },
      {
        title: "Penyakit Saraf & Autoimun",
        diseases: [
          { label: "Parkinson", tags: "saraf parkinson" },
          { label: "Epilepsi", tags: "saraf epilepsi kejang" },
          { label: "Meningitis", tags: "saraf meningitis radang selaput otak" },
          { label: "Ensefalitis", tags: "saraf ensefalitis radang otak" },
        ],
      },
      {
        title: "Penyakit Saluran Cerna",
        diseases: [
          { label: "GERD", tags: "cerna gerd asam lambung" },
          { label: "Gastritis", tags: "cerna gastritis radang lambung" },
          { label: "Gastroenteritis", tags: "cerna gastroenteritis muntaber" },
          { label: "Kolitis", tags: "cerna kolitis radang usus besar" },
          { label: "Divertikulitis", tags: "cerna divertikulitis" },
        ],
      },
      {
        title: "Penyakit Pernapasan",
        diseases: [
          { label: "Asma", tags: "napas asma sesak" },
          { label: "Bronkitis", tags: "napas bronkitis" },
          { label: "PPOK (COPD)", tags: "napas ppok copd paru obstruktif" },
          { label: "Pneumonia", tags: "napas pneumonia paru" },
        ],
      },
      {
        title: "Penyakit Autoimun",
        diseases: [
          { label: "Lupus", tags: "autoimun lupus sle" },
          {
            label: "Rheumatoid arthritis",
            tags: "autoimun rheumatoid arthritis rematik",
          },
          { label: "Psoriasis", tags: "autoimun psoriasis kulit" },
          { label: "Vasculitis", tags: "autoimun vasculitis pembuluh darah" },
        ],
      },
    ],
  },
  {
    id: "cover-12",
    covered: true,
    groups: [
      {
        diseases: [
          { label: "Hernia (semua jenis)", tags: "hernia turun berok" },
          {
            label: "Tumor / Benjolan / Kista (semua jenis)",
            tags: "tumor benjolan kista nodul",
          },
          { label: "Semua jenis kanker", tags: "kanker leukimia tumor ganas" },
          { label: "Tuberkulosis (TBC)", tags: "tuberkulosis tbc paru" },
          { label: "Endometriosis", tags: "endometriosis rahim kista cokelat" },
          { label: "Wasir (Hemoroid)", tags: "wasir hemoroid ambeien dubur" },
          {
            label: "Amandel & Adenoid / Kelenjar gondok",
            tags: "amandel adenoid kelenjar gondok tenggorokan",
          },
          {
            label: "Kelainan hidung & sinus (sinusitis, polip, deviasi septum)",
            tags: "kelainan hidung sinus sinusitis polip deviasi septum",
          },
          {
            label: "Penyakit tiroid (hipertiroid, hipotiroid, gondok)",
            tags: "penyakit tiroid hipertiroid hipotiroid gondok leher",
          },
          {
            label:
              "Penyakit jantung & pembuluh darah (Jantung koroner, stroke, dll)",
            tags: "penyakit jantung pembuluh darah jantung koroner serangan jantung aritmia gagal jantung stroke tia stroke ringan",
          },
          { label: "Batu empedu", tags: "batu empedu kolestrol kolesistitis" },
          {
            label: "Batu ginjal, saluran kemih & kandung kemih",
            tags: "batu ginjal saluran kemih kandung kemih neprolitiasis",
          },
          {
            label: "Tukak lambung / duodenum",
            tags: "tukak lambung duodenum peptic ulcer",
          },
          {
            label:
              "Gangguan reproduksi wanita (miom rahim, fibroid, kista, dll)",
            tags: "gangguan reproduksi wanita miom rahim fibroid kista reproduksi mioma adenomiosis",
          },
          {
            label: "Histerektomi (dengan/tanpa salpingo-oophorektomi)",
            tags: "histerektomi angkat rahim salpingo oophorektomi",
          },
          {
            label: "Saraf kejepit (HNP)",
            tags: "saraf kejepit hnp intervertebral disc prolapse punggung",
          },
          {
            label: "Diabetes mellitus",
            tags: "diabetes mellitus kencing manis gula darah",
          },
          { label: "Hipertensi", tags: "hipertensi tekanan darah tinggi" },
        ],
      },
    ],
  },
  {
    id: "cover-24",
    covered: true,
    groups: [
      {
        diseases: [
          {
            label: "Katarak",
            tags: "katarak mata lensa keruh",
            description: "Penyembuhan/operasi lensa mata akibat penuaan",
          },
        ],
      },
    ],
  },
  {
    id: "exclude",
    covered: false,
    groups: [
      {
        diseases: [
          {
            label: "Penyakit Sebelumnya (Pre-existing Condition)",
            tags: "penyakit sebelumnya preexisting condition bawaan",
            description:
              "Penyakit yang sudah ada atau sudah didiagnosis sebelum masa polis aktif berlaku.",
          },
          {
            label: "Kelainan Bawaan & Penyakit Keturunan",
            tags: "kelainan bawaan penyakit keturunan genetik thalasemia hemofilia down syndrome cacat lahir kongenital",
            description:
              "Talasemia, hemofilia, sindrom down, cacat jantung bawaan sejak lahir, kelainan genetik lainnya.",
          },
          {
            label: "Gangguan Mental & Psikiatri",
            tags: "gangguan mental psikiatri depresi anxiety cemas bipolar panik stress burnout schizophrenia tidur gila",
            description:
              "Depresi, kecemasan (anxiety), panik, stres, burnout, insomnia/gangguan tidur, ketergantungan obat/alkohol.",
          },
          {
            label: "Sleep Apnea & Mendengkur",
            tags: "sleep apnea mendengkur ngorok snoring obstructive sleep apnea",
            description:
              "Obstructive Sleep Apnea (OSA) dan tindakan medis untuk mengatasi ngorok/snoring.",
          },
          {
            label: "Kehamilan & Kesuburan",
            tags: "kehamilan kesuburan persalinan melahirkan caesar keguguran aborsi ivf program hamil steril impotensi",
            description:
              "Persalinan normal/caesar, keguguran, aborsi, bayi tabung (IVF), kontrasepsi, penanganan mandul/impotensi.",
          },
          {
            label: "Penyakit Gigi (Kecuali Akibat Kecelakaan)",
            tags: "gigi berlubang cabut scaling karang behel kawat gigi pasang implan",
            description:
              "Gigi berlubang, pencabutan gigi, behel, implan, pembersihan karang gigi (kecuali rekonstruksi akibat kecelakaan).",
          },
          {
            label: "Kelainan Mata & Penglihatan",
            tags: "mata penglihatan rabun jauh miopia lasik kacamata lensa multifokal dioptri",
            description:
              "Rabun jauh, kacamata, LASIK, kelainan refraksi (kecuali beda dioptri ekstrem > 5 antara mata kanan & kiri).",
          },
          {
            label: "Obesitas & Program Diet",
            tags: "obesitas diet kurus gemuk penurunan berat badan bariatrik bulimia anorexia",
            description:
              "Tindakan operasi bariatrik, sedot lemak, diet penurun berat badan, atau gangguan makan (anorexia/bulimia).",
          },
          {
            label: "Operasi Ganti Kelamin",
            tags: "operasi ganti kelamin transgender",
            description:
              "Segala jenis terapi hormonal dan bedah rekonstruksi untuk pengubahan identitas jenis kelamin.",
          },
          {
            label: "HIV / AIDS Tertentu",
            tags: "hiv aids narkoba hubungan intim bebas",
            description:
              "Eksklusi jika kondisi sudah ada sebelum polis aktif, atau akibat penyalahgunaan obat terlarang & seks berisiko.",
          },
          {
            label: "Aktivitas & Olahraga Berbahaya",
            tags: "aktivitas berbahaya sky diving bungee jumping balapan panjat tebing arung jeram ekstrim berkuda",
            description:
              "Cedera akibat balap motor/mobil, sky diving, bungee jumping, panjat tebing, bela diri profesional ekstrem.",
          },
          {
            label: "Perawatan Alternatif / Tradisional",
            tags: "perawatan alternatif tradisional akupuntur chiropractic sinshe pijat refleksi herbal naturopati aromaterapi",
            description:
              "Pengobatan sinshe, akupuntur non-medis, chiropractic, pijat, ramuan herbal, aromaterapi yang tidak terstandar medis.",
          },
          {
            label: "Perawatan Kosmetik & Estetika",
            tags: "kosmetik estetika bedah plastik kecantikan laser jerawat glowing",
            description:
              "Bedah plastik kecantikan, perawatan anti-aging, menghilangkan tanda lahir/tato, koreksi kosmetik non-rekonstruktif.",
          },
        ],
      },
    ],
  },
];

export function filterDiseases(
  categories: DiseaseCategory[],
  categoryId: DiseaseCategoryId | "all",
  query: string,
): DiseaseCategory[] {
  const needle = query.trim().toLowerCase();
  const matches = ({ label, tags, description = "" }: Disease) =>
    [label, tags, description].some((text) =>
      text.toLowerCase().includes(needle),
    );

  return categories
    .filter((category) => categoryId === "all" || category.id === categoryId)
    .map((category) => ({
      ...category,
      groups: category.groups
        .map((group) => ({
          ...group,
          diseases: group.diseases.filter(matches),
        }))
        .filter((group) => group.diseases.length),
    }))
    .filter((category) => category.groups.length);
}
