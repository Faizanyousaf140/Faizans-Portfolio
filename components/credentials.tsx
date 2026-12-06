import Image from 'next/image';
import { ArrowUpRight, Medal, Trophy } from 'lucide-react';
import { credentials, recognitions, type Credential, type Recognition } from '@/data/portfolio';

function RecognitionCard({ recognition }: { recognition: Recognition }) {
  return <article className="recognition-card" aria-labelledby={`${recognition.slug}-title`}>
    <a className="recognition-image-link" href={recognition.image.src} target="_blank" rel="noopener noreferrer" aria-label={`View full-size recognition image: ${recognition.title}, ${recognition.dateLabel}`}>
      <Image src={recognition.image.src} width={recognition.image.width} height={recognition.image.height} alt={recognition.image.alt || `${recognition.organization} recognition for Faizan Yousaf`} sizes="(max-width: 980px) 92vw, 440px" />
    </a>
    <div className="recognition-copy">
      <div className="recognition-kicker"><Trophy size={22} aria-hidden="true" /><span>EMPLOYER RECOGNITION</span></div>
      <div className="recognition-meta"><strong>{recognition.organization}</strong><time dateTime={recognition.month}>{recognition.dateLabel}</time></div>
      <h3 id={`${recognition.slug}-title`}>{recognition.title}</h3>
      <p>{recognition.description}</p>
      <div className="recognition-actions">
        <a href={recognition.sourceUrl} target="_blank" rel="noopener noreferrer">View Deaimer announcement <ArrowUpRight size={16} aria-hidden="true" /></a>
        {recognition.repostUrl && <a href={recognition.repostUrl} target="_blank" rel="noopener noreferrer">View my LinkedIn repost <ArrowUpRight size={16} aria-hidden="true" /></a>}
        <a href={recognition.image.src} target="_blank" rel="noopener noreferrer">View full image</a>
      </div>
    </div>
  </article>;
}

function CertificateCard({ credential: c }: { credential: Credential }) {
  return <article className="certificate">
    <a className="certificate-preview" href={c.image.src} target="_blank" rel="noopener noreferrer" aria-label={`View full-size certificate image: ${c.name}`}>
      <Image src={c.image.src} width={c.image.width} height={c.image.height} alt={`${c.name} certificate awarded to Muhammad Faizan Yousaf`} sizes="(max-width: 520px) 90vw, (max-width: 980px) 45vw, 320px" />
    </a>
    <div className="certificate-detail"><span>{c.provider} · {c.date}</span><h3>{c.name}</h3><small>{c.label}</small></div>
    <div className="certificate-actions">
      <a className="certificate-image-link" href={c.image.src} target="_blank" rel="noopener noreferrer" aria-label={`Open certificate image: ${c.name}`}>View image</a>
      {c.url && <a href={c.url} target="_blank" rel="noopener noreferrer" aria-label={`View credential: ${c.name}`} className="certificate-link">Verify credential</a>}
    </div>
  </article>;
}

export function Credentials() {
  return <section className="credentials-section section-pad" id="credentials" aria-labelledby="credentials-title">
    <div className="container">
      <div className="section-heading section-heading-split">
        <div><div className="section-kicker"><span className="section-count">04</span> AWARDS & CREDENTIALS</div><h2 id="credentials-title">Learning & <span className="section-heading-accent">recognition.</span></h2></div>
        <p>Employer recognition, machine learning and NLP coursework, internship certificates and a nationally administered competency assessment.</p>
      </div>
      <div className="recognition-list">{recognitions.map(recognition => <RecognitionCard key={recognition.slug} recognition={recognition} />)}</div>
      <div className="credentials-layout">
        <div className="achievement-card">
          <div className="achievement-top"><div className="achievement-icon"><Medal size={27}/></div><span>HEC · 2026</span></div>
          <div className="achievement-metric">97.7<span>th</span></div><h3>Percentile</h3>
          <p>National Skills Competency Test for IT Graduates · 71 / 100 points</p>
          <a className="achievement-preview" href="/certificates/hec-nsct-result.webp" target="_blank" rel="noopener noreferrer" aria-label="View full-size HEC test result image">
            <span className="achievement-preview-image"><Image src="/certificates/hec-nsct-result.webp" alt="HEC National Skills Competency Test result showing 71 points and 97.7th percentile" width={1601} height={1813} sizes="(max-width: 760px) 85vw, (max-width: 980px) 42vw, 420px" /></span>
            <span className="achievement-preview-caption">View result image</span>
          </a>
          <a className="achievement-foot achievement-proof" href="/certificates/hec-nsct-result.webp" target="_blank" rel="noopener noreferrer" aria-label="View HEC National Skills Competency Test result">VIEW HEC RESULT <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <div className="certification-stack">
          {credentials.slice(0, 4).map(c => <CertificateCard key={c.name} credential={c} />)}
          <details className="additional-credentials"><summary>Additional coursework · Google certificates</summary><div className="certification-stack">{credentials.slice(4).map(c => <CertificateCard key={c.name} credential={c} />)}</div></details>
        </div>
      </div>
    </div>
  </section>;
}
