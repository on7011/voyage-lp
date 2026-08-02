import Image from "next/image";
import styles from "./page.module.css";
import { siteConfig } from "./siteConfig";

const features = [
  {
    iconSrc: "/images/スケジュール管理.png",
    width: 390,
    height: 393,
    title: "スケジュール管理",
    text: "旅行の予定を日ごとに整理。<br />時間ごとの計画も簡単に<br />作成できます。",
  },
  {
    iconSrc: "/images/チェックリスト.png",
    width: 389,
    height: 389,
    title: "チェックリスト",
    text: "持ち物や行きたい場所を<br />一緒に整理して<br />準備漏れを減らせます。",
  },
  {
    iconSrc: "/images/しおり共有.png",
    width: 1254,
    height: 1254,
    title: "しおり共有",
    text: "一緒に行く人としおりを共有して、<br />予定をみんなで更新できます。",
  },
  {
    iconSrc: "/images/思い出の記録.png",
    width: 563,
    height: 567,
    title: "思い出の記録",
    text: "写真やメモを残して、<br />旅行のあとも思い出を<br />振り返れます。",
  },
];

const steps = [
  {
    iconSrc: "/images/旅行を計画.png",
    width: 645,
    height: 588,
    iconClassName: "stepIconImagePlan",
    title: "旅行を計画",
    text: "スケジュールやチェックリストを<br />作成して旅行の計画を立てる",
  },
  {
    iconSrc: "/images/みんなで共有して作る.png",
    width: 716,
    height: 524,
    iconClassName: "stepIconImageFlight",
    title: "みんなで共有して作る",
    text: "一緒に行く人としおりを共有して<br />予定や行きたい場所をシェアする",
  },
  {
    iconSrc: "/images/旅先でしおりを見る.png",
    width: 629,
    height: 502,
    iconClassName: "stepIconImageCamera",
    title: "旅行中にしおりを見る",
    text: "共有したしおりを見ながら<br />当日の移動や予定確認もスムーズ",
  },
  {
    iconSrc: "/images/思い出を振り返る.png",
    width: 566,
    height: 481,
    iconClassName: "stepIconImageHeart",
    title: "思い出を残して振り返る",
    text: "写真やメモを残して<br />旅行のあとも見返せます",
  },
];

const screenshots = [
  { label: "しおり一覧", 
    imageSrc: "/images/iPhone_しおり.png", 
    width: 599, height: 1151 },
  {
    label: "しおり共有",
    imageSrc: "/images/iPhone_しおり共有.png",
    width: 643,
    height: 1233,
  },
  {
    label: "スケジュール一覧",
    imageSrc: "/images/iPhone_スケジュール一覧.png",
    width: 641,
    height: 1232,
  },
  {
    label: "スケジュール詳細",
    imageSrc: "/images/iPhone_スケジュール詳細.png",
    width: 600,
    height: 1152,
  },
  {
    label: "チェックリスト",
    imageSrc: "/images/iPhone_チェックリスト.png",
    width: 650,
    height: 1234,
  },
];

const APP_STORE_URL = siteConfig.appStoreUrl;
const TERMS_OF_SERVICE_URL = siteConfig.termsUrl;
const PRIVACY_POLICY_URL = siteConfig.privacyUrl;
const CONTACT_EMAIL = "lb.biz@lifebox.co.jp";
const CONTACT_SUBJECT_PREFIX = "voyage LPからのお問い合わせ";
const CONTACT_MODAL_SCRIPT = `
(() => {
  const overlay = document.querySelector("[data-contact-overlay]");
  const form = document.querySelector("[data-contact-form]");
  const replyInput = document.querySelector("[data-contact-reply]");
  const subjectInput = document.querySelector("[data-contact-subject]");
  const messageInput = document.querySelector("[data-contact-message]");
  const openButtons = document.querySelectorAll("[data-contact-open]");
  const closeButtons = document.querySelectorAll("[data-contact-close]");
  const recipientEmail = ${JSON.stringify(CONTACT_EMAIL)};
  const subjectPrefix = ${JSON.stringify(CONTACT_SUBJECT_PREFIX)};

  if (!overlay || !form || !replyInput || !subjectInput || !messageInput) {
    return;
  }

  const openModal = () => {
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    replyInput.focus();
  };

  const closeModal = () => {
    overlay.hidden = true;
    document.body.style.overflow = "";
  };

  openButtons.forEach((button) => {
    button.addEventListener("click", openModal);
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !overlay.hidden) {
      closeModal();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) {
      return;
    }

    const replyEmail = replyInput.value.trim();
    const subject = subjectPrefix + " - " + subjectInput.value.trim();
    const message = messageInput.value.trim();
    const body = [
      subjectPrefix,
      "",
      "返信先メールアドレス: " + replyEmail,
      "",
      "お問い合わせ内容:",
      message,
    ].join("\\n");

    form.reset();
    closeModal();
    window.location.href =
      "mailto:" +
      recipientEmail +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
  });
})();
`;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: siteConfig.name,
  applicationCategory: "TravelApplication",
  operatingSystem: "iOS",
  inLanguage: "ja-JP",
  url: siteConfig.url,
  downloadUrl: APP_STORE_URL,
  image: `${siteConfig.url}/images/voyage_icon.png`,
  description: siteConfig.description,
  featureList: features.map((feature) => feature.title),
  publisher: {
    "@type": "Organization",
    name: siteConfig.companyName,
    url: siteConfig.url,
  },
};

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Image
          src="/images/voyage_logo.png"
          alt="voyageのロゴ"
          width={1983}
          height={793}
          sizes="(max-width: 640px) 100px, 120px"
          className={`${styles.logoBase} ${styles.headerLogo}`}
          priority
        />
        <nav className={styles.nav}>
          <a href="#features">機能紹介</a>
          <a href="#howto">使い方</a>
          <a href="#screenshots">アプリ画面</a>
        </nav>
        <a className={styles.headerButton} href={APP_STORE_URL} target="_blank" rel="noreferrer">
          App Storeでダウンロード
        </a>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroText}>
          <h1>
            <span className={styles.heroTitleDesktop}>
              旅の計画から思い出まで、
              <br />
              ひとつのしおりに。
            </span>
            <span className={styles.heroTitleMobile}>
              <span className={styles.heroTitleMobileLine}>
                旅の計画から思い出まで、
              </span>
              <br />
              <span className={styles.heroTitleMobileLine}>
                ひとつのしおりに。
              </span>
            </span>
          </h1>
          <p>
            <span className={styles.heroLeadDesktop}>
              voyageは、旅行の計画から思い出までを<br />ひとつのしおりにまとめられる旅行アプリです。<br />
              スケジュールや持ち物をひとつにまとめて、みんなで共有しながら作れて、<br />
              旅行のあとには写真やメモも思い出として残せます。
            </span>
            <span className={styles.heroLeadMobile}>
              voyageは、旅行の計画から思い出までを
              <br />
              ひとつのしおりにまとめられる
              <br />
              旅行アプリです。
              <br />
              スケジュールや持ち物を
              <br />
              ひとつにまとめて
              <br />
              みんなで共有しながら作れて、
              <br />
              旅行のあとには写真やメモも
              <br />
              残せます。
            </span>
          </p>

          <ul className={styles.heroFeatureList}>
            <li>旅行のスケジュール作成</li>
            <li>みんなでしおりを共有して作成</li>
            <li>持ち物や行きたい場所のチェックリストを作成</li>
            <li>写真やメモで思い出を残す</li>
          </ul>

          <a
            className={styles.appStoreBadgeLink}
            href={APP_STORE_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Download on the App Store"
          >
            <Image
              src="/images/download-on-the-app-store.svg"
              alt="Download on the App Store"
              width={120}
              height={40}
              sizes="(max-width: 640px) 175px, 190px"
              className={styles.appStoreBadgeImage}
            />
          </a>
        </div>

        <div className={styles.heroShowcaseMobile}>
          <div className={styles.heroFeatureStack}>
            <div className={styles.heroFeaturePill}>
              みんなで
              <br />
              しおりを共有
            </div>
            <div className={styles.heroFeaturePill}>
              旅行の予定を
              <br />
              ひとつに整理
            </div>
          </div>
          <div className={styles.heroShowcasePhone}>
            <Image
              src="/images/toppage.png"
              alt="voyageのトップ画面"
              width={670}
              height={1151}
              sizes="164px"
              priority
              className={styles.heroShowcasePhoneImage}
            />
          </div>
          <div className={`${styles.heroFeatureStack} ${styles.heroFeatureStackRight}`}>
            <div className={styles.heroFeaturePill}>
              写真・メモで
              <br />
              思い出を残す
            </div>
            <div className={styles.heroFeaturePill}>
              旅行のあとも
              <br />
              振り返れる
            </div>
          </div>
        </div>

        <div className={styles.phoneMock}>
          <Image
            src="/images/toppage.png"
            alt="voyageのトップ画面"
            width={670}
            height={1151}
            sizes="(max-width: 900px) 320px, 360px"
            priority
            className={styles.phoneImage}
          />
        </div>
      </section>

      <section id="features" className={styles.section}>
        <h2>voyageでできること</h2>
        <div className={styles.underline} />
        <div className={styles.featureGrid}>
          {features.map((feature) => (
            <div className={styles.featureCard} key={feature.title}>
              <div className={styles.featureIcon}>
                <Image
                  src={feature.iconSrc}
                  alt={feature.title}
                  width={feature.width}
                  height={feature.height}
                  sizes="(max-width: 640px) 76px, (max-width: 900px) 88px, 100px"
                  className={styles.featureIconImage}
                />
              </div>
              <h3>{feature.title}</h3>
              <p>
                {feature.text.split(/<br\s*\/?>/i).map((line, index) => (
                  <span key={`${feature.title}-${index}`}>
                    {index > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="howto" className={styles.howto}>
        <h2>
          <span className={styles.howtoTitleDesktop}>
            旅行の計画から思い出まで、これひとつ
          </span>
          <span className={styles.howtoTitleMobile}>
            旅行の計画から思い出まで、
            <br />
            これひとつ
          </span>
        </h2>

        <div className={styles.stepGrid}>
          {steps.map((step, index) => (
            <div className={styles.stepItem} key={step.title}>
              <div className={styles.stepIcon}>
                <Image
                  src={step.iconSrc}
                  alt={step.title}
                  width={step.width}
                  height={step.height}
                  sizes="(max-width: 640px) 54px, (max-width: 900px) 60px, 60px"
                  className={`${styles.stepIconImage} ${styles[step.iconClassName]}`}
                />
              </div>
              <h3>{step.title}</h3>
              <p>
                {step.text.split(/<br\s*\/?>/i).map((line, lineIndex) => (
                  <span key={`${step.title}-${lineIndex}`}>
                    {lineIndex > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
              {index !== steps.length - 1 && <div className={styles.arrow}>→</div>}
            </div>
          ))}
        </div>
      </section>

      <section id="screenshots" className={styles.section}>
        <h2>voyageのアプリ画面</h2>
        <p className={styles.sectionLead}>
          しおり共有、スケジュール確認、チェックリスト、思い出の記録まで、
          旅行の流れに沿って使える画面です。
        </p>

        <div className={styles.screenshotGrid}>
          {screenshots.map((screenshot) => (
            <div className={styles.screenshotItem} key={screenshot.label}>
              {screenshot.imageSrc ? (
                <Image
                  src={screenshot.imageSrc}
                  alt={screenshot.label}
                  width={screenshot.width}
                  height={screenshot.height}
                  sizes="(max-width: 640px) 148px, (max-width: 900px) 170px, 200px"
                  className={styles.screenshotRawImage}
                />
              ) : (
                <div className={styles.miniPhone}>
                  <div className={styles.miniPhoneInner}>{screenshot.label}</div>
                </div>
              )}
              <p>{screenshot.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaIcon}>
          <Image
            src="/images/voyage_icon.png"
            alt="voyageのアプリアイコン"
            width={1254}
            height={1254}
            sizes="(max-width: 640px) 74px, 90px"
            className={styles.ctaIconImage}
          />
        </div>
        <div>
          <h2>さあ、voyageをはじめよう</h2>
          <p>今すぐダウンロードして、素敵な旅のしおりを作りましょう。</p>
        </div>
        <a className={styles.ctaButton} href={APP_STORE_URL} target="_blank" rel="noreferrer">
          App Storeでダウンロード
        </a>
      </section>

      <footer className={styles.footer}>
        <Image
          src="/images/voyage_logo.png"
          alt="voyageのロゴ"
          width={1983}
          height={793}
          sizes="(max-width: 640px) 100px, 120px"
          className={`${styles.logoBase} ${styles.footerLogo}`}
        />
        <nav>
          <a href={TERMS_OF_SERVICE_URL} target="_blank" rel="noreferrer">利用規約</a>
          <a href={PRIVACY_POLICY_URL} target="_blank" rel="noreferrer">プライバシーポリシー</a>
          <button
            type="button"
            className={styles.footerLinkButton}
            aria-haspopup="dialog"
            aria-controls="contact-modal"
            data-contact-open
          >
            お問い合わせ
          </button>
        </nav>
        <p>© 2026 voyage Operated by 株式会社LifeBox</p>
      </footer>

      <div className={styles.modalOverlay} data-contact-overlay hidden>
        <div
          className={styles.contactModal}
          id="contact-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <button
            type="button"
            className={styles.modalCloseButton}
            data-contact-close
            aria-label="閉じる"
          >
            ×
          </button>

          <h2 id="contact-modal-title">お問い合わせ</h2>
          <p className={styles.modalLead}>
            送信を押すとメールアプリが開き、
            <br />
            宛先・件名・本文が入った下書きが作成されます。
          </p>

          <form className={styles.contactForm} data-contact-form>
            <label className={styles.formField}>
              <span className={styles.formLabel}>返信先メールアドレス</span>
              <input
                className={styles.formInput}
                type="email"
                name="replyEmail"
                placeholder="yourname@example.com"
                required
                data-contact-reply
              />
            </label>

            <label className={styles.formField}>
              <span className={styles.formLabel}>件名</span>
              <input
                className={styles.formInput}
                type="text"
                name="subject"
                placeholder="お問い合わせ件名"
                required
                data-contact-subject
              />
            </label>

            <label className={styles.formField}>
              <span className={styles.formLabel}>お問い合わせ内容</span>
              <textarea
                className={styles.formTextarea}
                name="message"
                placeholder="お問い合わせ内容をご入力ください"
                required
                data-contact-message
              />
            </label>

            <div className={styles.modalActions}>
              <button
                type="button"
                className={styles.modalCancelButton}
                data-contact-close
              >
                キャンセル
              </button>
              <button type="submit" className={styles.modalSubmitButton}>
                送信
              </button>
            </div>
          </form>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script dangerouslySetInnerHTML={{ __html: CONTACT_MODAL_SCRIPT }} />
    </main>
  );
}
