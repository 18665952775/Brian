import Link from "next/link";
import { FactoryScene } from "@/components/FactoryScene";
import { getCatalog } from "@/lib/content";

export default async function HomePage() {
  const catalog = await getCatalog();
  const { home, products, solutions, cases, insights } = catalog;
  const featured = cases[0];
  const featuredNews = insights[0];

  return (
    <main>
      <section className="hero-stage">
        <div className="shell hero">
          <div className="hero-copy">
            <p className="kicker">{home.kicker}</p>
            <h1>{home.headline}</h1>
            <p className="lead">{home.lead}</p>
            <div className="hero-actions">
              <Link className="btn" href="/contact">
                {home.primaryCta}
              </Link>
              <Link className="btn secondary" href="/products">
                {home.secondaryCta}
              </Link>
            </div>
          </div>
          <FactoryScene />
        </div>
      </section>

      <section className="band work-band">
        <div className="band-inner">
          <div className="section-head">
            <h2>现场工单示意</h2>
            <p className="section-note">{home.stripLabel}</p>
          </div>
          <div className="work-table">
            {home.stripRows.map((row) => (
              <div key={row.code}>
                <span>{row.code}</span>
                <strong>{row.station}</strong>
                <em>{row.state}</em>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="band-inner">
          <div className="section-head">
            <h2>核心业务场景</h2>
          </div>
          <div className="scene-tabs">
            {products.map((item, index) => (
              <Link className={index === 0 ? "is-active" : undefined} href={`/products/${item.slug}`} key={item.slug}>
                {item.name}
              </Link>
            ))}
          </div>
          {products[0] ? (
            <article className="scene-feature">
              <div>
                <h3>{products[0].name}</h3>
                <p>{products[0].summary}</p>
                <Link className="btn ghost" href={`/products/${products[0].slug}`}>
                  进入模块
                </Link>
              </div>
              <ul>
                {products[0].capabilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ) : null}
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <div className="section-head">
            <h2>业务架构</h2>
            <p className="section-note">工单把计划、现场和复盘串在一起</p>
          </div>
          <div className="arch">
            <article>
              <strong>计划进入现场</strong>
              <p>订单和计划落成可开工的工单，变更留在同一条记录上。</p>
            </article>
            <article>
              <strong>工序按节拍执行</strong>
              <p>开工、报工、停线和复线由班组完成，产量与进度同源。</p>
            </article>
            <article>
              <strong>物料与质量同行</strong>
              <p>批次、检验和不合格处置跟着工单移动，不靠事后补记。</p>
            </article>
            <article>
              <strong>例外回到管理</strong>
              <p>缺料、停机和超时进入同一张清单，看板口径与报工一致。</p>
            </article>
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="band-inner">
          <div className="section-head">
            <h2>行业方案</h2>
            <p className="section-note">按现场节拍选择进入方式</p>
          </div>
          <div className="industry-grid">
            {solutions.map((item) => (
              <Link className="industry-card" href={`/solutions/${item.slug}`} key={item.slug}>
                <span className="code">{item.code}</span>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <div className="section-head">
            <h2>客户案例</h2>
            <p className="section-note">用现场问题说明交付</p>
          </div>
          {featured ? (
            <article className="feature-case">
              <div className="case-visual">
                <p className="kicker">{featured.code} · 示例案例</p>
                <strong>{featured.title}</strong>
              </div>
              <div className="case-copy">
                <dl>
                  <dt>现场问题</dt>
                  <dd>{featured.challenge}</dd>
                </dl>
                <dl>
                  <dt>交付动作</dt>
                  <dd>{featured.work}</dd>
                </dl>
                <Link className="text-link" href={`/cases/${featured.slug}`}>
                  阅读这篇示例案例
                </Link>
              </div>
            </article>
          ) : null}
          <div className="value-grid" style={{ marginTop: 16 }}>
            {home.principles.map((item) => (
              <article className="value-card" key={item.code}>
                <span>{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="band-inner">
          <div className="section-head">
            <h2>资讯</h2>
            <p className="section-note">实施前后反复出现的判断</p>
          </div>
          <div className="news-grid">
            {featuredNews ? (
              <Link className="news-card" href={`/insights/${featuredNews.slug}`}>
                <span className="code">{featuredNews.date}</span>
                <h3>{featuredNews.title}</h3>
                <p>{featuredNews.summary}</p>
              </Link>
            ) : null}
            <div className="news-side">
              {insights.slice(1).map((item) => (
                <Link href={`/insights/${item.slug}`} key={item.slug}>
                  <time>{item.date}</time>
                  <strong>{item.title}</strong>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <div className="closing">
            <div>
              <h2>{home.closingTitle}</h2>
              <p>{home.closingBody}</p>
            </div>
            <Link className="btn" href="/contact">
              {home.primaryCta}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
