import Archive0 from "../assets/documents/passports/Passport_MULTEAT_eco18(06.11.2016).pdf"
import Archive1 from "../assets/documents/passports/Passport_MULTEAT_eco40.pdf"
import Archive2 from "../assets/documents/passports/Passport_MULTEAT_MULper(rev29.05.15).pdf"
import Archive3 from "../assets/documents/passports/Passport_MULTEAT_MULper.pdf"
import Archive4 from "../assets/documents/passports/Passport_MULTEAT_MUL_MEper(rev27.09.17).pdf"
import Archive5 from "../assets/documents/passports/Passport_MULTEAT_NEXT_18.pdf"
import Archive6 from "../assets/documents/passports/Passport_MULTEAT_NEXT_20.pdf"
import Archive7 from "../assets/documents/passports/Passport_MULTEAT_PLUS_rev19.12.16.pdf"
import Archive8 from "../assets/documents/passports/Passport_MULTEAT_TEX20.pdf"
import MzhTT20Document from "../assets/documents/MZhTT-20/manual_MJTT (1).pdf"

export type PdfDoc = {
  id: string;
  title: string;
  file?: string; // путь к файлу в /public (например: /pdfs/price-2025.pdf)
  size?: string; // "12.4 MB" (необязательно)
  year?: number; // 2025 (необязательно)
  category?: string; // "Каталоги", "Инструкции" и т.п. (необязательно)
};

export const pdfArchive: PdfDoc[] = [
  { id: "archive-0", title: "Паспорт MULTEAT eco18 — редакция 06.11.2016", file: Archive0 },
  { id: "archive-1", title: "Паспорт MULTEAT eco40", file: Archive1 },
  { id: "archive-2", title: "Паспорт MULTEAT MULper — редакция 29.05.2015", file: Archive2 },
  { id: "archive-3", title: "Паспорт MULTEAT MULper", file: Archive3 },
  { id: "archive-4", title: "Паспорт MULTEAT MUL MEper — редакция 27.09.2017", file: Archive4 },
  { id: "archive-5", title: "Паспорт MULTEAT NEXT 18", file: Archive5 },
  { id: "archive-6", title: "Паспорт MULTEAT NEXT 20", file: Archive6 },
  { id: "archive-7", title: "Паспорт MULTEAT PLUS — редакция 19.12.2016", file: Archive7 },
  { id: "archive-8", title: "Паспорт MULTEAT TEX20", file: Archive8 },
  {
    id: "mzh-tt-20",
    title: "Документ МЖТТ-20",
    file: MzhTT20Document,
  },
];
