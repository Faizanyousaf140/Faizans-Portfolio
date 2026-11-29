import Image from 'next/image';
import { deaimerAuthorUrl, mediumWriting, profile, research } from '@/data/portfolio';

function publicationDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export function Research() {
  return <section className="research-section section-pad" id="research" aria-labelledby="research-title">
    <div className="container">
      <div className="section-heading section-heading-split">
        <div><div className="section-kicker">PUBLISHED ON DEAIMER</div><h2 id="research-title">Research & <span className="section-heading-accent">writing.</span></h2></div>
        <p>Perspectives on Deaimer&apos;s research platform, covering agent coordination, human oversight and security, alongside practical project writing on Medium.</p>
      </div>
      <div className="research-grid">{research.map(article => <article className="research-card" key={article.slug}>
        <div className="research-cover"><Image src={article.image} alt="" fill sizes="(max-width: 520px) 90vw, (max-width: 980px) 50vw, (max-width: 1296px) calc(50vw - 58px), 590px" /></div>
        <div className="research-card-body">
          <div className="research-meta"><span>{article.topic}</span><span>Perspective</span></div>
          <time dateTime={article.date}>{publicationDate(article.date)}</time>
          <h3><a href={article.url} target="_blank" rel="noopener noreferrer">{article.title}</a></h3>
          <p>{article.description}</p>
          <div className="research-actions">
            <a className="research-read" href={article.url} target="_blank" rel="noopener noreferrer" aria-label={`Read article: ${article.title}`}>Read article</a>
            <a href={`${article.url}/download`} target="_blank" rel="noopener noreferrer" aria-label={`Download PDF: ${article.title}`}>Download PDF</a>
          </div>
        </div>
      </article>)}</div>
      <a className="research-author-link" href={deaimerAuthorUrl} target="_blank" rel="noopener noreferrer">View my Deaimer author profile</a>
      <section className="medium-writing" aria-labelledby="medium-writing-title">
        <div className="medium-writing-heading">
          <div><span className="medium-kicker">ON MEDIUM</span><h3 id="medium-writing-title">Project write-ups &amp; tutorials.</h3></div>
          <a href={profile.medium} target="_blank" rel="noopener noreferrer">View my Medium profile</a>
        </div>
        <p className="medium-writing-intro">Notes from building models, exploring data and turning experiments into interactive applications.</p>
        <div className="writing-list">{mediumWriting.map(article => <a className="writing-row" key={article.slug} href={article.url} target="_blank" rel="noopener noreferrer" aria-label={article.title}>
          <div className="writing-meta"><span>{article.topic}</span><time dateTime={article.date}>{publicationDate(article.date)}</time></div>
          <div><h4>{article.title}</h4><p>{article.description}</p></div>
        </a>)}</div>
      </section>
    </div>
  </section>;
}
