import Link from "next/link";
import { Icon } from "@/components/shared/Icon";
import { LightLogo } from "@/components/shared/Logo";
import { FLAVORS } from "@/data/flavors";
import { flavorHref } from "@/lib/nav";

const SOCIAL = [
  { label: "Instagram", icon: "instagram" },
  { label: "TikTok", icon: "tiktok" },
  { label: "YouTube", icon: "youtube" },
] as const;

const PAY = ["VISA", "MC", "AMEX", "PayPal", "Apple Pay", "Shop Pay"];

/** Dark footer with the giant TEMPO word behind the legal row. */
export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div className="ftr-brand">
            <LightLogo />
            <p>Cold brew steeped for 18 hours and canned cold in Austin, Texas. Six flavors, three tempos, shipped across the US.</p>
            <div className="social">
              {SOCIAL.map((s) => (
                <a key={s.label} href="#" aria-label={s.label}>
                  <Icon name={s.icon} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h5>Shop</h5>
            <ul>
              {FLAVORS.map((f) => (
                <li key={f.id}>
                  <Link href={flavorHref(f.id)}>{f.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Help</h5>
            <ul>
              <li>
                <Link href="/orders">Track an order</Link>
              </li>
              <li>
                <Link href="/#club">Manage Fridge Club</Link>
              </li>
              <li>
                <Link href="/#tempo">Caffeine guide</Link>
              </li>
              <li>
                <a href="mailto:hello@tempo.example">Contact us</a>
              </li>
            </ul>
          </div>
          <div>
            <h5>Company</h5>
            <ul>
              <li>
                <Link href="/#made">How it&apos;s made</Link>
              </li>
              <li>
                <a href="#">Find us in stores</a>
              </li>
              <li>
                <a href="#">Wholesale</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="ftr-word" aria-hidden="true">
          TEMPO
        </div>
        <div className="ftr-bot">
          <span>© 2026 Tempo Cold Brew Co.</span>
          <nav aria-label="Legal">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Accessibility</a>
          </nav>
          <div className="pay" aria-label="Accepted payments">
            {PAY.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
        </div>
        <p className="concept">Design concept by Naxified. Tempo is a fictional brand; products, prices, nutrition and reviews are sample content.</p>
      </div>
    </footer>
  );
}
