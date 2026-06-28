import styles from "./page.module.css";

const features = [
  { icon: "📅", title: "スケジュール管理", text: "旅行の予定を日ごとに整理。時間ごとの計画も簡単に作成できます。" },
  { icon: "🧳", title: "持ち物チェックリスト", text: "持ち物をリスト化して、忘れ物を防ぎます。" },
  { icon: "📝", title: "メモ・写真の記録", text: "気づいたことや思い出をメモや写真で残せます。" },
  { icon: "📍", title: "地図で場所を確認", text: "行きたい場所を地図上で確認して、スムーズに旅を楽しめます。" },
];

const steps = [
  { icon: "🧳", title: "旅行を計画", text: "スケジュールや持ち物を事前に準備。" },
  { icon: "✈️", title: "旅を楽しむ", text: "スケジュールを確認しながら、スムーズに行動。" },
  { icon: "📷", title: "思い出を記録", text: "写真やメモを残して、旅の記録を保存。" },
  { icon: "💙", title: "思い出を振り返る", text: "いつでも見返して、旅の思い出を楽しめます。" },
];

const screenshots = [
  { label: "旅行一覧", src: "/screenshot-1.png" },
  { label: "スケジュール", src: "/screenshot-2.png" },
  { label: "持ち物リスト", src: "/screenshot-3.png" },
  { label: "メモ", src: "/screenshot-4.png" },
  { label: "地図", src: "/screenshot-5.png" },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.logo}>voyage ✈</div>
        <nav className={styles.nav}>
          <a href="#features">機能紹介</a>
          <a href="#howto">使い方</a>
          <a href="#screenshots">スクリーンショット</a>
          <a href="#faq">よくある質問</a>
        </nav>
        <a className={styles.headerButton} href="#">App Storeでダウンロード</a>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroText}>
          <h1>旅の計画から思い出まで、<br />ひとつのしおりに。</h1>
          <p>voyageは、旅行の計画から思い出の記録までを<br />ひとつにまとめるトラベルアプリです。</p>

          <ul>
            <li>旅行のスケジュール管理</li>
            <li>持ち物チェックリスト</li>
            <li>メモ・写真で思い出を記録</li>
            <li>オフラインでも使える</li>
          </ul>

          <a className={styles.appStoreButton} href="#">
            <span>Download on the</span>
            <strong>App Store</strong>
          </a>
        </div>

        <div className={styles.phoneMock}>
          <div className={styles.phone}>
            <div className={styles.phoneTop} />
            <div className={styles.phoneContent}>
              <div className={styles.appLogo}>voyage ✈</div>
              <div className={styles.tripCard}>
                <div>
                  <strong>ギリシャ旅行</strong>
                  <span>2024/09/10 - 2024/09/16</span>
                </div>
              </div>
              <div className={styles.iconRow}>
                <span>📅<small>スケジュール</small></span>
                <span>🧳<small>持ち物</small></span>
                <span>📝<small>メモ</small></span>
                <span>📍<small>地図</small></span>
              </div>
              <div className={styles.scheduleBox}>
                <h3>スケジュール</h3>
                <p><span>10:00</span> 成田空港 出発</p>
                <p><span>17:40</span> アテネ国際空港 到着</p>
                <p><span>20:00</span> ホテルチェックイン</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className={styles.section}>
        <h2>voyageでできること</h2>
        <div className={styles.underline} />

        <div className={styles.featureGrid}>
          {features.map((feature) => (
            <div className={styles.featureCard} key={feature.title}>
              <div className={styles.featureIcon}>{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="howto" className={styles.howto}>
        <h2>旅行の計画から思い出まで、これひとつで</h2>

        <div className={styles.stepGrid}>
          {steps.map((step, index) => (
            <div className={styles.stepItem} key={step.title}>
              <div className={styles.stepIcon}>{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              {index !== steps.length - 1 && <div className={styles.arrow}>→</div>}
            </div>
          ))}
        </div>
      </section>

      <section id="screenshots" className={styles.section}>
        <h2>スクリーンショット</h2>

        <div className={styles.screenshotGrid}>
          {screenshots.map((screenshot) => (
            <div className={styles.screenshotItem} key={screenshot.label}>
              <div className={styles.miniPhone}>
                <div className={styles.miniPhoneInner}>{screenshot.label}</div>
              </div>
              <p>{screenshot.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaIcon}>✈️</div>
        <div>
          <h2>さあ、voyageをはじめよう</h2>
          <p>今すぐダウンロードして、あなただけの素敵な旅を計画しましょう。</p>
        </div>
        <a className={styles.appStoreButton} href="#">
          <span>Download on the</span>
          <strong>App Store</strong>
        </a>
      </section>

      <footer className={styles.footer}>
        <div className={styles.logo}>voyage</div>
        <nav>
          <a href="#">利用規約</a>
          <a href="#">プライバシーポリシー</a>
          <a href="#">お問い合わせ</a>
        </nav>
        <p>© 2026 voyage. All rights reserved.</p>
      </footer>
    </main>
  );
}