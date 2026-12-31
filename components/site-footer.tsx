import { Mail, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <p className="text-lg font-semibold tracking-tight text-slate-900">
          Get in touch
        </p>

        <address className="flex flex-col gap-3 not-italic sm:flex-row sm:gap-8">
          <a
            href="tel:+918840096343"
            className="group flex items-center gap-3 rounded-md text-base text-slate-700 outline-none hover:text-indigo-600 focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <span className="flex size-9 items-center justify-center rounded-lg bg-white text-indigo-600 ring-1 ring-slate-200">
              <Phone aria-hidden="true" className="size-4" />
            </span>
            <span>
              <span className="sr-only">Mobile: </span>+91 8840096343
            </span>
          </a>
          <a
            href="mailto:akanshaanitdubey@gmail.com"
            className="group flex items-center gap-3 rounded-md text-base text-slate-700 outline-none hover:text-indigo-600 focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <span className="flex size-9 items-center justify-center rounded-lg bg-white text-indigo-600 ring-1 ring-slate-200">
              <Mail aria-hidden="true" className="size-4" />
            </span>
            <span>
              <span className="sr-only">Email: </span>akanshaanitdubey@gmail.com
            </span>
          </a>
        </address>
      </div>
    </footer>
  );
}
