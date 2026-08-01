import styles from "./page.module.css";

const features = [
  {
    iconSrc: "/images/schedule_icon.png",
    title: "スケジュール管理",
    text: "旅行の予定を日ごとに整理。<br />時間ごとの計画も簡単に<br />作成できます。",
  },
  {
    iconSrc: "/images/checklist_icon.png",
    title: "チェックリスト",
    text: "持ち物や行きたい所を<br />リスト化できます。",
  },
  {
    iconSrc: "/images/camera_icon.png",
    title: "思い出の記録",
    text: "旅の素敵な思い出を<br />写真で残せます。",
  },
  {
    iconSrc: "/images/place_icon.png",
    title: "地図で場所を確認",
    text: "行きたい場所を地図上で確認して、<br />スムーズに旅を楽しめます。",
  },
];

const steps = [
  {
    iconSrc: "/images/旅行を計画.png",
    iconClassName: "stepIconImagePlan",
    title: "旅行を計画",
    text: "voyageを使ってスケジュールや<br />持ち物を事前に準備",
  },
  {
    iconSrc: "/images/旅を楽しむ.png",
    iconClassName: "stepIconImageFlight",
    title: "旅を楽しむ",
    text: "voyageでスケジュールを<br />確認しながらスムーズに行動",
  },
  {
    iconSrc: "/images/思い出を記録.png",
    iconClassName: "stepIconImageCamera",
    title: "思い出を記録",
    text: "写真やメモを残して<br />旅の記録を保存",
  },
  {
    iconSrc: "/images/思い出を振り返る.png",
    iconClassName: "stepIconImageHeart",
    title: "思い出を振り返る",
    text: "いつでも見返して<br />旅の思い出を楽しめます",
  },
];

const screenshots = [
  { label: "しおり", imageSrc: "/images/iPhone_しおり.png" },
  { label: "しおり共有", imageSrc: "/images/iPhone_しおり共有.png" },
  { label: "スケジュール", imageSrc: "/images/iPhone_スケジュール一覧.png" },
  { label: "スケジュール詳細", imageSrc: "/images/iPhone_スケジュール詳細.png" },
  { label: "チェックリスト", imageSrc: "/images/iPhone_チェックリスト.png" },
];

const APP_STORE_URL =
  "https://apps.apple.com/jp/app/voyage-%E6%97%85%E3%81%AE%E3%81%97%E3%81%8A%E3%82%8A%E4%BD%9C%E6%88%90/id6759196614";
const TERMS_OF_SERVICE_URL = "https://voyage.lifebox.co.jp/terms-of-service";
const PRIVACY_POLICY_URL = "https://voyage.lifebox.co.jp/privacy-policy";
const CONTACT_EMAIL = "nao.ohashi@lifebox.co.jp";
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

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <img src="/images/voyage_logo.png" alt="voyage" className={styles.logo} />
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
              voyageは、旅の計画を「しおり」として作れるアプリです。<br />
              行きたい場所を調べたり、スケジュールを考えたり、持ち物を準備したり。<br />
              そんな旅の準備の時間も、きっと旅の楽しみのひとつ。
            </span>
            <span className={styles.heroLeadMobile}>
              voyageは、旅の計画を「しおり」として
              <br />
              まとめて残せるアプリです。
              <br />
              行きたい場所を調べたり、
              <br />
              スケジュールを考えたり、
              <br />
              持ち物を準備したり。
              <br />
              そんな準備の時間まで、
              <br />
              旅の楽しみに変えてくれます。
            </span>
          </p>

          <ul className={styles.heroFeatureList}>
            <li>旅行のスケジュール管理</li>
            <li>チェックリスト作成</li>
            <li>メモ・写真で思い出を記録</li>
            <li>リマインド設定もできる</li>
          </ul>

          <a
            className={styles.appStoreBadgeLink}
            href={APP_STORE_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Download on the App Store"
          >
            <img
              src="/images/download-on-the-app-store.svg"
              alt="Download on the App Store"
              className={styles.appStoreBadgeImage}
            />
          </a>
        </div>

        <div className={styles.heroShowcaseMobile}>
          <div className={styles.heroFeatureStack}>
            <div className={styles.heroFeaturePill}>
              旅行の
              <br />
              スケジュール管理
            </div>
            <div className={styles.heroFeaturePill}>
              チェックリスト
              <br />
              作成
            </div>
          </div>
          <div className={styles.heroShowcasePhone}>
            <img
              src="/images/toppage.png"
              alt="voyage app top page"
              className={styles.heroShowcasePhoneImage}
            />
          </div>
          <div className={`${styles.heroFeatureStack} ${styles.heroFeatureStackRight}`}>
            <div className={styles.heroFeaturePill}>
              メモ・写真で
              <br />
              思い出を記録
            </div>
            <div className={styles.heroFeaturePill}>
              リマインド設定も
              <br />
              できる
            </div>
          </div>
        </div>

        <div className={styles.phoneMock}>
          <img
            src="/images/toppage.png"
            alt="voyage app top page"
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
                <img
                  src={feature.iconSrc}
                  alt={feature.title}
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
            旅行の計画から思い出まで、これひとつで
          </span>
          <span className={styles.howtoTitleMobile}>
            旅行の計画から思い出まで、
            <br />
            これひとつで
          </span>
        </h2>

        <div className={styles.stepGrid}>
          {steps.map((step, index) => (
            <div className={styles.stepItem} key={step.title}>
              <div className={styles.stepIcon}>
                <img
                  src={step.iconSrc}
                  alt={step.title}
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
        <h2>アプリ画面</h2>

        <div className={styles.screenshotGrid}>
          {screenshots.map((screenshot) => (
            <div className={styles.screenshotItem} key={screenshot.label}>
              {screenshot.imageSrc ? (
                <img
                  src={screenshot.imageSrc}
                  alt={screenshot.label}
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
          <img
            src="/images/voyage_icon.png"
            alt="voyage icon"
            className={styles.ctaIconImage}
          />
        </div>
        <div>
          <h2>さあ、voyageをはじめよう</h2>
          <p>今すぐダウンロードして、あなただけの素敵な旅を計画しましょう。</p>
        </div>
        <a className={styles.ctaButton} href={APP_STORE_URL} target="_blank" rel="noreferrer">
          App Storeでダウンロード
        </a>
      </section>

      <footer className={styles.footer}>
        <img src="/images/voyage_logo.png" alt="voyage" className={styles.logo} />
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

      <script dangerouslySetInnerHTML={{ __html: CONTACT_MODAL_SCRIPT }} />
    </main>
  );
}
