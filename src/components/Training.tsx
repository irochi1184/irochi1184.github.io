import { trainingRecord } from "@/data/site";

const max = Math.max(...trainingRecord.map(r => r.participants));

export function Results() {
  return (
    <section className="wrap section results" id="results">
      <div>
        <h2>登壇実績</h2>
        <p>2023年から、企業の新入社員研修で補佐講師と主講師を経験してきました。5日間の短期研修から60日間の長期研修まで、演習中の質問対応や設計書・コードのレビューを担当しています。</p>
        <a className="text-link" href="#experience">経歴を詳しく見る ↓</a>
      </div>
      <figure>
        <figcaption>年度別の担当受講者数と登壇日数</figcaption>
        <ol>{trainingRecord.map(r => (
          <li key={r.year}>
            <b>{r.year}年</b>
            <div className="bar" style={{height: r.participants / max * 112}}><span>約{r.participants}名</span></div>
            <span>登壇 {r.days}日</span>
          </li>
        ))}</ol>
        <small>人数は短期・長期研修を合わせた延べ人数の概算です。</small>
      </figure>
    </section>
  );
}

export function CaseStudy() {
  return (
    <section className="wrap section case" id="case">
      <h2>研修事例</h2>
      <article>
        <svg viewBox="0 0 300 175" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="30" y="14" width="240" height="134" rx="6" fill="white"/>
          <path d="M11 148h278l-12 9H23zM41 25h218v111H41zM41 45h218"/>
          <path strokeDasharray="4 3" d="M0 14h300M0 157h300M30 0v175M270 0v175" opacity=".5"/>
          <path fill="#c2ede1" d="M52 57h48v66H52zM113 57h134v15H113z"/>
          <path d="M113 84h134v39H113zM113 97h134M113 110h134M146 84v39M209 84v39M62 69h27M62 82h27M62 95h16"/>
          {[53,63,73].map(cx => <circle key={cx} cx={cx} cy="35" r="2" fill="currentColor"/>)}
        </svg>
        <div><h3>チームで挑む、システム構築演習</h3>
          <ol><li>設計</li><li>実装</li><li>テスト・成果発表</li></ol>
          <p>要件定義から成果発表まで、チームごとに開発を支援しました。設計書やコードを一緒に確認し、受講者が自分たちの判断や修正の理由を説明できるよう、問いかけます。</p>
        </div>
      </article>
    </section>
  );
}

export function Book() {
  return (
    <section id="book" className="book">
      <div className="wrap book-inner">
        <div className="cover" role="img" aria-label="新入社員研修の設計図 表紙案"/>
        <div>
          <p className="role">著書　／　執筆中</p>
          <h2>新入社員研修の設計図</h2>
          <p>「分かりました」。でも、演習で手が止まる。<br/>そのとき、講師には何ができるでしょうか。</p>
          <p>教室での失敗や試行錯誤をもとに、研修の組み立て方、声のかけ方、理解度の確かめ方をまとめています。</p>
          <details>
            <summary>序章を試し読みする</summary>
            <h3>教室の後ろを歩いてみると</h3>
            <p>補佐講師をしていた頃、教室の後ろを歩いていると、画面の同じ箇所を何度も見直している人や、操作の途中で手が止まっている人に気づくことがありました。教壇からは、こちらを見てうなずいてくれる人の顔はよく見えます。でも、いざ自分でやってみたときにどこで手が止まるかは、前に立っているだけではなかなか分かりません。</p>
            <p>主講師になった今も、演習が始まると机の間を歩くようにしています。手が止まっていても、自分で考えている途中なら、もう少し待ちたいところです。一方で、どこから質問すればいいのか分からず、困っている人もいます。どちらか迷ったときは、「今、どこまで進みましたか」と聞いてみます。</p>
            <small>『新入社員研修の設計図』序章より抜粋。内容・装丁は制作中です。</small>
          </details>
        </div>
      </div>
    </section>
  );
}
