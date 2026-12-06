import { ChevronRight, MapPin, Phone } from "lucide-react";

export function SiteFooter({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <footer className="mt-12 border-t border-neutral-800 bg-foreground py-12 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h4 className="mb-4 text-sm font-bold tracking-widest text-primary uppercase">
              Hubungi Kami
            </h4>
            <address className="space-y-3 text-xs leading-relaxed text-neutral-400 not-italic">
              <div className="flex">
                <MapPin className="mt-0.5 mr-2.5 size-3.5 shrink-0 text-primary" />
                <a
                  href="https://maps.app.goo.gl/yyhG9BmBpxCzrdF78"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  Jl. Tebet Barat IV No. 17 8, RT.8/RW.2
                  <br />
                  Tebet Barat, Kec. Tebet
                  <br />
                  Kota Jakarta Selatan, DKI Jakarta 12810
                  <br />
                  Indonesia
                </a>
              </div>
              <div className="flex">
                <Phone className="mt-0.5 mr-2.5 size-3.5 shrink-0 text-primary" />
                <a
                  href="tel:+622183797201"
                  className="transition hover:text-white"
                >
                  +62 21 8379 7201
                </a>
              </div>
            </address>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold tracking-widest text-primary uppercase">
              {title}
            </h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              {items.map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <ChevronRight className="size-3 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="mb-1 text-sm font-bold tracking-widest text-primary uppercase">
              Pernyataan Penolakan
            </h4>
            <p className="text-[11px] leading-relaxed text-neutral-500">
              Aplikasi kalkulator ini merupakan modul simulasi independen yang
              dirancang untuk mendukung operasional agen asuransi Glory Premier
              Agency. Hasil estimasi premi bukan merupakan kontrak asuransi yang
              sah. Nilai premi mengikat seutuhnya ditentukan oleh proses seleksi
              medis dan underwriter resmi perusahaan asuransi jiwa penanggung.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between border-t border-neutral-800 pt-8 text-xs text-neutral-500 sm:flex-row">
          <p>
            &copy; 2026 Glory Premier Agency. All Rights Reserved. Hak cipta
            dilindungi undang-undang.
          </p>
          <div className="mt-4 flex gap-4 sm:mt-0">
            <a href="#" className="transition hover:text-white">
              Kebijakan Privasi
            </a>
            <span>&bull;</span>
            <a href="#" className="transition hover:text-white">
              Syarat &amp; Ketentuan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
