import { useEffect, useMemo, useState } from 'react';
import { datasets, type Dataset } from './data';
import './career.css';

const topics = ['All topics', 'Housing', 'Climate', 'Transport', 'Economy'];

type Opportunity = {
  id: string;
  title: string;
  organization: string;
  type: string;
  location: string;
  mode: string;
  description: string;
  required_skills: string[];
  source_name: string;
  source_url: string;
  closes_at: string | null;
  updated_at: string;
  is_demo: boolean;
};

export default function App() {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('All topics');
  const [selected, setSelected] = useState<Dataset | null>(null);
  const [sortMode, setSortMode] = useState('title');
  const [careerQuery, setCareerQuery] = useState('');
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [feedMessage, setFeedMessage] = useState('Connect the opportunity API to view imported listings.');
  const visibleDatasets = useMemo(() => datasets.filter((dataset) => {
    const matchesTopic = topic === 'All topics' || dataset.topic === topic;
    const searchable = `${dataset.title} ${dataset.description} ${dataset.publisher} ${dataset.topic}`.toLowerCase();
    return matchesTopic && searchable.includes(query.toLowerCase());
  }).sort((left, right) => sortMode === 'topic'
    ? left.topic.localeCompare(right.topic) || left.title.localeCompare(right.title)
    : left.title.localeCompare(right.title)), [query, topic, sortMode]);
  const visibleOpportunities = useMemo(() => {
    const normalized = careerQuery.trim().toLowerCase();
    return opportunities.filter((opportunity) => `${opportunity.title} ${opportunity.organization} ${opportunity.location} ${opportunity.type} ${opportunity.required_skills.join(' ')}`.toLowerCase().includes(normalized));
  }, [careerQuery, opportunities]);

  useEffect(() => {
    const controller = new AbortController();
    const apiUrl = import.meta.env.VITE_OPPORTUNITY_API_URL
      || (import.meta.env.DEV ? '/api/opportunities/' : '');
    if (!apiUrl) {
      setFeedMessage('Demo deployment. Set VITE_OPPORTUNITY_API_URL to connect the opportunity API.');
      return () => controller.abort();
    }
    async function loadOpportunities() {
      try {
        const response = await fetch(apiUrl, { headers: { Accept: 'application/json' }, signal: controller.signal });
        if (!response.ok) throw new Error(`Opportunity feed returned ${response.status}`);
        if (!response.headers.get('content-type')?.includes('application/json')) throw new Error('Opportunity API did not return JSON');
        const payload: { count: number; results: Opportunity[] } = await response.json();
        if (!Array.isArray(payload.results)) throw new Error('Opportunity feed response is missing results');
        setOpportunities(payload.results);
        setFeedMessage(payload.count
          ? `${payload.count} record(s) · source and freshness are shown on each listing`
          : 'The feed is connected but has no records yet. Import a verified CSV to populate it.');
      } catch (error) {
        if (!controller.signal.aborted) {
          setFeedMessage(error instanceof Error ? `Opportunity feed unavailable: ${error.message}` : 'Opportunity feed unavailable.');
        }
      }
    }
    void loadOpportunities();
    return () => controller.abort();
  }, []);

  return (
    <main className="app-shell">
      <header className="header"><a className="logo" href="#home"><span className="logo-mark">f.</span> fieldnotes</a><nav><a className="nav-active" href="#explore">Explore</a><a href="#opportunities">Opportunities</a></nav><a className="submit-button" href="https://github.com/WreAckLes/public-data-explorer/issues/new?template=feature_request.yml">Suggest a dataset <span>↗</span></a></header>
      <section className="hero"><div className="hero-copy"><div className="overline"><span className="live-dot"/> OPEN KNOWLEDGE, MADE USEFUL</div><h1>Find the data<br />behind <em>better</em> questions.</h1><p>Explore thoughtfully curated public datasets. Clear sources, useful context, no digging through portals.</p><div className="search-box"><span>⌕</span><input aria-label="Search public datasets" placeholder="Try ‘housing’, ‘transit’ or a publisher..." value={query} onChange={(event) => setQuery(event.target.value)} /><kbd>↵</kbd></div><div className="hero-meta"><span>⌕ &nbsp;{datasets.length} sample datasets</span><span>◷ &nbsp;Curated for discovery</span></div></div><div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-center">f.</div><div className="art-card card-one"><span className="mini-icon blue">↗</span><span>Transit access</span><b>+12.8%</b></div><div className="art-card card-two"><span className="mini-icon green">☼</span><span>Air quality</span><b>Good today</b></div><div className="art-card card-three"><span className="mini-icon violet">⌂</span><span>Housing index</span><b>View map →</b></div><div className="art-caption">BETTER QUESTIONS START WITH GOOD DATA</div></div></section>
      <section className="career-feed" id="opportunities"><div className="section-heading"><div><div className="overline muted-overline">CAREER DATA FEED</div><h2>Open opportunities <span>{visibleOpportunities.length.toString().padStart(2, '0')}</span></h2><p className="feed-message" role="status">{feedMessage}</p></div></div><label className="career-search">Search roles, skills, or location<input value={careerQuery} onChange={(event) => setCareerQuery(event.target.value)} placeholder="e.g. data, Pretoria, SQL" /></label><div className="opportunity-grid">{visibleOpportunities.map((opportunity) => <article className="career-card" key={opportunity.id}><div className="career-card-top"><span className="topic-tag">{opportunity.type}</span><span className={opportunity.is_demo ? 'demo-label' : 'live-label'}>{opportunity.is_demo ? 'Sample' : 'Source verified'}</span></div><h3>{opportunity.title}</h3><p>{opportunity.organization} · {opportunity.location} · {opportunity.mode}</p><p>{opportunity.description}</p><div className="row skills-row">{opportunity.required_skills.map((skill) => <span className="topic-tag" key={skill}>{skill}</span>)}</div><div className="career-card-footer"><span>{opportunity.source_name} · Updated {new Date(opportunity.updated_at).toLocaleDateString()}</span>{opportunity.is_demo ? <span>Illustrative only</span> : <a href={opportunity.source_url} target="_blank" rel="noopener noreferrer">Original listing ↗</a>}</div></article>)}</div>{opportunities.length > 0 && visibleOpportunities.length === 0 && <div className="empty">No opportunities match that search.</div>}</section>
      <section className="explore" id="explore"><div className="section-heading"><div><div className="overline muted-overline">THE COLLECTION</div><h2>Explore datasets <span>{visibleDatasets.length.toString().padStart(2, '0')}</span></h2></div><label className="sort-control">Sort by<select className="sort-button" value={sortMode} onChange={(event) => setSortMode(event.target.value)}><option value="title">Title</option><option value="topic">Topic</option></select></label></div><div className="filters" aria-label="Filter datasets by topic">{topics.map((item) => <button key={item} aria-pressed={topic === item} className={topic === item ? 'filter active-filter' : 'filter'} onClick={() => setTopic(item)}>{item}</button>)}</div><div className="dataset-grid">{visibleDatasets.map((dataset) => <button className="dataset-card" key={dataset.id} onClick={() => setSelected(dataset)}><div className="card-top"><span className={`dataset-symbol ${dataset.color}`}>{dataset.symbol}</span><span className="topic-tag">{dataset.topic}</span><span className="arrow">↗</span></div><div className="dataset-body"><h3>{dataset.title}</h3><p>{dataset.description}</p></div><div className="card-footer"><span>{dataset.publisher}</span><span>{dataset.updated}</span></div></button>)}</div>{visibleDatasets.length === 0 && <div className="empty">No datasets match that search. Try another topic or keyword.</div>}<div className="sample-note">Sample content for the interface prototype. Dataset figures and publishers are illustrative.</div></section>
      <footer className="footer"><a className="logo" href="#home"><span className="logo-mark">f.</span> fieldnotes</a><span>Make public information easier to use.</span><span>Built for curious people. <b>↗</b></span></footer>
      {selected && <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}><section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={(event) => event.stopPropagation()}><button className="close-button" aria-label="Close details" onClick={() => setSelected(null)}>×</button><span className={`dataset-symbol ${selected.color}`}>{selected.symbol}</span><span className="topic-tag">{selected.topic}</span><h2 id="detail-title">{selected.title}</h2><p>{selected.description}</p><dl><div><dt>Publisher</dt><dd>{selected.publisher}</dd></div><div><dt>Last updated</dt><dd>{selected.updated}</dd></div><div><dt>Available format</dt><dd>{selected.format}</dd></div></dl><a className="submit-button" href="https://github.com/WreAckLes/public-data-explorer/issues/new?template=feature_request.yml">Suggest a source <span>↗</span></a></section></div>}
    </main>
  );
}
