import { pageMetadata } from "../../seo";

export const metadata = pageMetadata(
  "/about",
  "دربارهٔ روکسین لبز | چشم‌انداز ما",
  "در روکسین لبز برای ارتباط ساده‌تر میان والدین و مدیران خانه‌های بازی تلاش می‌کنیم؛ با فرصت بیشتر برای سرگرمی و رشد کودکان.",
);

export default function AboutPage() {
  return (
    <main className="r-shell r-inner-page" id="main">
      <header className="r-heading">
        <h1>دربارهٔ روکسین لبز</h1>
        <p>
          ما در روکسین لبز می‌خواهیم والدین و مدیران خانه‌های بازی راحت‌تر به هم
          برسند؛ والدینی که دنبال سرگرمی و رشد مناسب فرزندشان هستند و مدیرانی
          که میان کارهای روزمره، برای ساختن تجربه‌ای بهتر برای بچه‌ها تلاش
          می‌کنند.
        </p>
      </header>
      <section className="r-heading" aria-labelledby="about-vision">
        <h2 id="about-vision">چشم‌انداز ما</h2>
        <p>
          ارتباطی ساده و پیوسته میان خانواده‌ها و خانه‌های بازی؛ تا والدین
          راحت‌تر انتخاب کنند و مدیران فرصت بیشتری برای کودکان و رشد
          کسب‌وکارشان داشته باشند.
        </p>
      </section>
    </main>
  );
}
