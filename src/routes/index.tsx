import { createFileRoute } from "@tanstack/react-router";
import {
  AlignHorizontalSpaceAround,
  Disc3,
  Gauge,
  Hammer,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

export const Route = createFileRoute("/")({ component: Home });

const services = [
  {
    icon: Wrench,
    n: "۰۱",
    t: "جلوبندی و عقب‌بندی",
    d: "عیب‌یابی و تعمیر تخصصی خودروهای ایرانی و خارجی، با قطعه مرغوب و گارانتی کار.",
  },
  {
    icon: Disc3,
    n: "۰۲",
    t: "سرویس پولوس",
    d: "تعویض گردگیر، گریس‌کاری اصولی و رفع صدا و لرزش.",
  },
  {
    icon: Gauge,
    n: "۰۳",
    t: "جعبه فرمان",
    d: "رفع سفتی، خلاصی و صدا برای فرمان نرم و دقیق.",
  },
  {
    icon: Hammer,
    n: "۰۴",
    t: "پرس و احیای سیبک",
    d: "اگر سیبک قابل احیا باشد، با پرس مثل نو برمی‌گردد؛ هزینه کمتر از تعویض.",
  },
  {
    icon: AlignHorizontalSpaceAround,
    n: "۰۵",
    t: "بالا رفتن روی جک قیچی",
    d: "خودرو روی جک بالابر قیچی بالا می‌رود تا دید کافی باشد و تعمیر دقیق‌تر انجام شود.",
  },
  {
    icon: Sparkles,
    n: "۰۶",
    t: "جوش و تراش",
    d: "جوشکاری و تراشکاری جلوبندی همان‌جا، بدون مراجعه جدا.",
  },
];

function Home() {
  return (
    <div className="shell">
      <div className="orbit" aria-hidden />
      <header className="wrap nav">
        <a className="brand" href="#top">
          <span className="mark">
            <AlignHorizontalSpaceAround size={18} />
          </span>
          غرب تکنیک
        </a>
        <nav className="nav-links">
          <a href="#services">خدمات</a>
          <a href="#workshop">کارگاه</a>
          <a href="#process">مراحل</a>
          <a href="#faq">پرسش‌ها</a>
          <a href="#contact">تماس</a>
        </nav>
        <a className="cta" href="tel:09123990558">
          نوبت
        </a>
      </header>

      <main id="top">
        <section className="wrap hero">
          <div>
            <p className="kicker">
              <i />
              داخل کارواش یاس · تهرانسر
            </p>
            <h1 className="display">
              جلوبندی‌سازی
              <br />
              <em>با دقت مداری</em>
            </h1>
            <p className="lede">
              خودرو روی جک بالابر قیچی بالا می‌رود تا زیر ماشین دید کافی باشد و تعمیر بهتر انجام شود. جلوبندی، احیای سیبک و بقیه کارها همان‌جا، داخل کارواش یاس.
            </p>
            <div className="who">
              <a href="tel:09123990558">
                <span>رضا</span>
                <b>0912 399 0558</b>
              </a>
              <a href="tel:09372418063">
                <span>فرشاد</span>
                <b>0937 241 8063</b>
              </a>
            </div>
            <div className="meta-row">
              <span className="chip">جک قیچی</span>
              <span className="chip">پرس سیبک</span>
              <span className="chip">گارانتی کار</span>
              <span className="chip">ایرانی و خارجی</span>
            </div>
          </div>
          <figure className="frame">
            <img src="/media/hero.jpg" alt="خودرو روی جک قیچی در کارگاه غرب تکنیک" />
            <figcaption>
              <span className="hud-dot">LIVE · قیچی</span>
              <span>خودرو روی جک قیچی بالا می‌رود</span>
            </figcaption>
          </figure>
        </section>

        <section className="wrap section" id="services">
          <p className="kicker">
            <i />
            خدمات
          </p>
          <h2>همان‌جا که ماشین بالا می‌رود، کار تمام می‌شود</h2>
          <p className="sub">شش کار اصلی کارگاه. بدون شعار اضافه، با ابزار واقعی.</p>
          <div className="grid-3">
            {services.map((s) => (
              <article className="card" key={s.n}>
                <div className="ico">
                  <s.icon size={18} />
                </div>
                <p className="num">{s.n}</p>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap section" id="workshop">
          <div className="split">
            <img src="/media/align.jpg" alt="هد تنظیم زاویه روی چرخ" />
            <div>
              <p className="kicker">
                <i />
                کارگاه
              </p>
              <h2>تجهیزات واقعی، نه عکس استوک</h2>
              <p className="sub">
                خودرو برای دید کافی و تعمیر بهتر روی جک بالابر قیچی بالا می‌رود. پرس سیبک، جوش و تراش هم داخل همین کارگاه در کارواش یاس انجام می‌شود.
              </p>
              <div className="grid-2 pair">
                <article className="card">
                  <ShieldCheck size={18} />
                  <h3>گارانتی کار</h3>
                  <p>کاری که انجام می‌شود با توضیح و گارانتی تحویل داده می‌شود.</p>
                </article>
                <article className="card">
                  <MapPin size={18} />
                  <h3>یک آدرس</h3>
                  <p>تهرانسر، بلوار یاس، داخل کارواش یاس. تابلو: جلوبندی‌سازی غرب تکنیک.</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap section" id="process">
          <div className="split">
            <div>
              <p className="kicker">
                <i />
                مسیر
              </p>
              <h2>از تماس تا تحویل</h2>
              <div className="steps">
                {[
                  ["۰۱", "تماس", "زنگ یا واتساپ؛ نوبت هماهنگ می‌شود."],
                  ["۰۲", "عیب‌یابی", "ماشین روی جک می‌رود. صدا، لقی و زاویه سنجیده می‌شود."],
                  ["۰۳", "تعمیر یا احیا", "قطعه تعمیر، پرس یا در صورت لزوم تعویض می‌شود."],
                  ["۰۴", "تحویل", "زاویه تنظیم می‌شود و کار انجام‌شده توضیح داده می‌شود."],
                ].map(([n, t, d]) => (
                  <div className="step" key={n}>
                    <span className="badge">{n}</span>
                    <div>
                      <h3>{t}</h3>
                      <p>{d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <img src="/media/floor.jpg" alt="هندسه تنظیم روی کف کارگاه" />
          </div>
        </section>

        <section className="wrap section" id="faq">
          <p className="kicker">
            <i />
            قبل از آمدن
          </p>
          <h2>چهار سؤال پرتکرار</h2>
          <div className="faq">
            <details open>
              <summary>خودروی ایرانی و خارجی هر دو قبول می‌کنید؟</summary>
              <p>بله. جلوبندی و عقب‌بندی هر دو در همین کارگاه انجام می‌شود.</p>
            </details>
            <details>
              <summary>سیبک را عوض می‌کنید یا پرس؟</summary>
              <p>اگر قابل احیا باشد با پرس برمی‌گردد و هزینه خیلی کمتر است. اگر نباشد، تعویض می‌شود.</p>
            </details>
            <details>
              <summary>ماشین چطور بالا می‌رود؟</summary>
              <p>خودرو روی جک بالابر قیچی بالا می‌رود تا دید کافی باشد و تعمیر بهتر انجام شود.</p>
            </details>
            <details>
              <summary>آدرس دقیق؟</summary>
              <p>تهران، تهرانسر، بلوار یاس، داخل کارواش یاس.</p>
            </details>
          </div>
        </section>

        <section className="wrap section" id="contact">
          <p className="kicker">
            <i />
            تماس
          </p>
          <h2>نوبت یا مشاوره</h2>
          <div className="contact-grid">
            <div className="phone">
              <div>
                <strong>رضا</strong>
                <span>هماهنگی نوبت</span>
              </div>
              <a href="tel:09123990558">
                <b>0912 399 0558</b>
              </a>
            </div>
            <div className="phone">
              <div>
                <strong>فرشاد</strong>
                <span>مشاوره کار</span>
              </div>
              <a href="tel:09372418063">
                <b>0937 241 8063</b>
              </a>
            </div>
          </div>
          <div className="actions">
            <a className="cta" href="https://wa.me/989123990558">
              واتساپ رضا
            </a>
            <a className="ghost" href="https://wa.me/989372418063">
              واتساپ فرشاد
            </a>
            <a
              className="ghost"
              href="https://www.google.com/maps?q=35.687111,51.258806"
            >
              نقشه
            </a>
          </div>
        </section>
      </main>
      <footer className="wrap foot">
        <span>غرب تکنیک · جلوبندی‌سازی تهرانسر</span>
        <span>بلوار یاس · داخل کارواش یاس</span>
      </footer>
    </div>
  );
}
