import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

const footerLinks = [
  { label: "About Us", href: "/about" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
  { label: "Offers", href: "/offers" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
  { label: "Track Order", href: "/track-order" },
  { label: "Refund & Return", href: "/refund-return" },
];

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-primary text-on-primary">
      <div className="max-w-container-max mx-auto px-gutter-desktop py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-14">
          {/* LINKS */}
          <div>
            <h3 className="font-headline text-headline-md mb-8">Quick Links</h3>

            <div className="flex flex-col gap-5">
              {footerLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="
                    text-body-lg
                    text-on-primary/80
                    transition-colors
                    duration-250
                    hover:text-secondary-fixed
                  "
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 className="font-headline text-headline-md mb-6">
              Stay Updated
            </h3>

            <p className="text-body-lg text-on-primary/70 mb-6 leading-relaxed">
              Subscribe to receive better deals, packaging updates, and
              exclusive offers.
            </p>

            <form className="flex flex-col gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="
                  h-14
                  px-5
                  rounded-xl
                  bg-surface
                  text-on-surface
                  border
                  border-outline-variant
                  outline-none
                  placeholder:text-on-surface-variant
                  focus:border-secondary-fixed
                "
              />

              <button
                type="submit"
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  h-14
                  px-6
                  rounded-xl
                  bg-secondary-container
                  text-primary
                  font-semibold
                  transition-all
                  duration-300
                  hover:scale-[1.02]
                  hover:shadow-soft
                "
              >
                Subscribe
                <ArrowRight size={18} />
              </button>
            </form>

            <p className="text-sm text-on-primary/50 mt-4 leading-relaxed">
              We’ll connect through Email & WhatsApp communications.
            </p>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="font-headline text-headline-md mb-8">Reach Us At</h3>

            <div className="space-y-6">
              {/* ADDRESS */}
              <div className="flex items-start gap-4">
                <div
                  className="
                    w-11
                    h-11
                    rounded-xl
                    bg-on-primary/10
                    flex
                    items-center
                    justify-center
                    shrink-0
                  "
                >
                  <MapPin size={18} />
                </div>

                <p className="text-body-lg text-on-primary/80 leading-relaxed">
                  PLOT. NO. 331 , TIF MSME INDUSTRIAL PARK, CHOUTUPPAL,
                  TELANGANA <br />
                  508252
                </p>
              </div>

              {/* EMAIL */}
              <div className="flex items-center gap-4">
                <div
                  className="
                    w-11
                    h-11
                    rounded-xl
                    bg-on-primary/10
                    flex
                    items-center
                    justify-center
                    shrink-0
                  "
                >
                  <Mail size={18} />
                </div>

                <a
                  href="mailto:signetmail@gmail.com"
                  className="
                    text-body-lg
                    text-on-primary/80
                    hover:text-secondary-fixed
                    transition-colors
                  "
                >
                  signetmail@gmail.com
                </a>
              </div>

              {/* PHONE */}
              <div className="flex items-center gap-4">
                <div
                  className="
                    w-11
                    h-11
                    rounded-xl
                    bg-on-primary/10
                    flex
                    items-center
                    justify-center
                    shrink-0
                  "
                >
                  <Phone size={18} />
                </div>

                <a
                  href="tel:9100888292"
                  className="
                    text-body-lg
                    text-on-primary/80
                    hover:text-secondary-fixed
                    transition-colors
                  "
                >
                  +91 91008 88292
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div
          className="
            mt-16
            pt-8
            border-t
            border-on-primary/10
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-5
          "
        >
          <p className="text-body-md text-on-primary/50">
            © 2026 Signet Packaging. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="
                text-on-primary/60
                hover:text-secondary-fixed
                transition-colors
              "
            >
              Privacy
            </Link>

            <Link
              href="#"
              className="
                text-on-primary/60
                hover:text-secondary-fixed
                transition-colors
              "
            >
              Terms
            </Link>

            <Link
              href="#"
              className="
                text-on-primary/60
                hover:text-secondary-fixed
                transition-colors
              "
            >
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
