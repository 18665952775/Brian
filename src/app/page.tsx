import Link from "next/link";
import { Photo } from "@/components/Photo";
import { getCatalog } from "@/lib/content";
import { casePhoto, insightPhoto, photos, productPhoto, solutionPhoto } from "@/lib/media";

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
          <Photo photo={photos.factory} priority className="hero-photo" />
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

      <section className="band alt" id="scenes">
        <div className="band-inner">
          <div className="section-head">
            <h2>核心业务场景</h2>
            <p className="section-note">每个模块都读写同一张工单</p>
          </div>
          <div className="scene-tabs">
            {products.map((item) => (
              <a href={`#scene-${item.slug}`} key={item.slug}>
                {item.name}
              </a>
            ))}
          </div>
          <div className="scene-stack">
            {products.map((item, index) => (
              <article className={index % 2 === 1 ? "scene-block is-reverse" : "scene-block"} id={`scene-${item.slug}`} key={item.slug}>
                <div className="scene-copy">
                  <p className="kicker">{item.code}</p>
                  <h3>{item.name}</h3>
                  <p>{item.summary}</p>
                  <ul>
                    {item.capabilities.map((capability) => (
                      <li key={capability}>{capability}</li>
                    ))}
                  </ul>
                  <Link className="btn ghost" href={`/products/${item.slug}`}>
                    进入模块
                  </Link>
                </div>
                <Photo photo={productPhoto(item.slug)} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <div className="section-head">
            <h2>业务架构</h2>
            <p className="section-note">工单把计划、现场和复盘串在一起</p>
          </div>
          <div className="arch-layout">
            <Photo photo={photos.desk} className="arch-photo" />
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
        </div>
      </section>

      <section className="band alt">
        <div className="band-inner">
          <div className="section-head">
            <h2>应用价值</h2>
            <p className="section-note">先让现场把当班动作做完</p>
          </div>
          <div className="value-grid">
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

      <section className="band">
        <div className="band-inner">
          <div className="section-head">
            <h2>行业方案</h2>
            <p className="section-note">按现场节拍选择进入方式</p>
          </div>
          <div className="industry-grid">
            {solutions.map((item) => (
              <Link className="industry-card photo-card" href={`/solutions/${item.slug}`} key={item.slug}>
                <Photo photo={solutionPhoto(item.slug)} />
                <span className="code">{item.code}</span>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="band-inner">
          <div className="section-head">
            <h2>客户案例</h2>
            <p className="section-note">用现场问题说明交付</p>
          </div>
          {featured ? (
            <article className="feature-case">
              <Photo photo={casePhoto(featured.slug)} className="case-photo" />
              <div className="case-copy">
                <p className="kicker">{featured.code} · 示例案例</p>
                <h3>{featured.title}</h3>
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
          <div className="case-row">
            {cases.slice(1).map((item) => (
              <Link className="module-tile photo-card" href={`/cases/${item.slug}`} key={item.slug}>
                <Photo photo={casePhoto(item.slug)} />
                <span className="tile-index">{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <span className="tile-go">阅读案例</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band-inner">
          <div className="section-head">
            <h2>资讯</h2>
            <p className="section-note">实施前后反复出现的判断</p>
          </div>
          <div className="news-grid">
            {featuredNews ? (
              <Link className="news-card photo-card" href={`/insights/${featuredNews.slug}`}>
                <Photo photo={insightPhoto(featuredNews.slug)} />
                <span className="code">{featuredNews.date}</span>
                <h3>{featuredNews.title}</h3>
                <p>{featuredNews.summary}</p>
              </Link>
            ) : null}
            <div className="news-side">
              {insights.slice(1).map((item) => (
                <Link href={`/insights/${item.slug}`} key={item.slug}>
                  <Photo photo={insightPhoto(item.slug)} className="news-thumb" />
                  <span>
                    <time>{item.date}</time>
                    <strong>{item.title}</strong>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band alt">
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
