import { largestClass, site, trainingRecord } from "@/data/site";

const stats = [
  { label: "累計担当受講者数", value: trainingRecord.reduce((n,r) => n+r.participants,0), unit: "名", icon: "M18 18a6 6 0 1 0 12 0 6 6 0 1 0-12 0M12 43v-6a12 12 0 0 1 24 0v6M12 14a5 5 0 1 0-4 7m28-7a5 5 0 1 1 4 7M3 38v-6q0-8 9-8m33 14v-6q0-8-9-8" },
  { label: "累計登壇日数", value: trainingRecord.reduce((n,r) => n+r.days,0), unit: "日", icon: "M5 10h38v33H5zM5 19h38M14 5v10M34 5v10M13 27h2m8 0h2m8 0h2M13 35h2m8 0h2" },
  { label: "最大研修規模", value: largestClass, unit: "名", icon: "M4 5h40v23H4zM24 28v8m-10 7 10-7 10 7M13 21l8-7 6 4 8-7" },
];

export default function Hero() {
  return (
    <>
      <section id="about" className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-copy">
          <p>{site.name}　/　IT研修講師</p>
          <h1 id="hero-title">自ら考え、<em>動き出す</em><br/>新人を育てる。</h1>
          <p>新人IT研修・生成AI活用研修</p>
          <div className="hero-actions">
            <a className="primary" href="#training-contact">研修について相談する　↗</a>
            <a className="outline" href="#services">研修内容を見る　↓</a>
          </div>
        </div>
      </section>
      <div className="wrap stats">
        <dl>{stats.map(({label,value,unit,icon},i) => (
          <div key={label}>
            <dt><svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d={icon}/></svg>{label}</dt>
            <dd>{!i && "約"}<strong>{value}</strong>{unit}</dd>
          </div>
        ))}</dl>
        <small>2023〜2026年の実績</small>
      </div>
    </>
  );
}
