import { useMemo, useState } from 'react';
import { datasets, type Dataset } from './data';

const topics = ['All topics', 'Housing', 'Climate', 'Transport', 'Economy'];

export default function App() {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('All topics');
  const [selected, setSelected] = useState<Dataset | null>(null);
  const visibleDatasets = useMemo(() => datasets.filter((dataset) => {
    const matchesTopic = topic === 'All topics' || dataset.topic === topic;
    const searchable = `${dataset.title} ${dataset.description} ${dataset.publisher} ${dataset.topic}`.toLowerCase();
    return matchesTopic && searchable.includes(query.toLowerCase());
  }), [query, topic]);

  return (
    <main className="app-shell">
      <header className="header"><a className="logo" href="#home"><span className="logo-mark">f.</span> fieldnotes</a><nav><a className="nav-active" href="#explore">Explore</a><a href="#about">About</a></nav><button className="submit-button">Submit a dataset <span>↗</span></button></header>
      <section className="hero"><div className="hero-copy"><div className="overline"><span className="live-dot"/> OPEN KNOWLEDGE, MADE USEFUL</div><h1>Find the data<br />behind <em>better</em> questions.</h1><p>Explore thoughtfully curated public datasets. Clear sources, useful context, no digging through portals.</p><div className="search-box"><span>⌕</span><input aria-label="Search public datasets" placeholder="Try ‘housing’, ‘transit’ or a publisher..." value={query} onChange={(event) => setQuery(event.target.value)} /><kbd>↵</kbd></div><div className="hero-meta"><span>⌕ &nbsp;{datasets.length} sample datasets</span><span>◷ &nbsp;Curated for discovery</span></div></div><div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-center">f.</div><div className="art-card card-one"><span className="mini-icon blue">↗</span><span>Transit access</span><b>+12.8%</b></div><div className="art-card card-two"><span className="mini-icon green">☼</span><span>Air quality</span><b>Good today</b></div><div className="art-card card-three"><span className="mini-icon violet">⌂</span><span>Housing index</span><b>View map →</b></div><div className="art-caption">BETTER QUESTIONS START WITH GOOD DATA</div></div></section>
      <section className="explore" id="explore"><div className="section-heading"><div><div className="overline muted-overline">THE COLLECTION</div><h2>Explore datasets <span>{visibleDatasets.length.toString().padStart(2, '0')}</span></h2></div><button className="sort-button">Recently updated <span>⌄</span></button></div><div className="filters" aria-label="Filter datasets by topic">{topics.map((item) => <button key={item} className={topic === item ? 'filter active-filter' : 'filter'} onClick={() => setTopic(item)}>{item}</button>)}</div><div className="dataset-grid">{visibleDatasets.map((dataset) => <button className="dataset-card" key={dataset.id} onClick={() => setSelected(dataset)}><div className="card-top"><span className={`dataset-symbol ${dataset.color}`}>{dataset.symbol}</span><span className="topic-tag">{dataset.topic}</span><span className="arrow">↗</span></div><div className="dataset-body"><h3>{dataset.title}</h3><p>{dataset.description}</p></div><div className="card-footer"><span>{dataset.publisher}</span><span>{dataset.updated}</span></div></button>)}</div>{visibleDatasets.length === 0 && <div className="empty">No datasets match that search. Try another topic or keyword.</div>}<div className="sample-note">Sample content for the interface prototype. Dataset figures and publishers are illustrative.</div></section>
      <footer className="footer"><a className="logo" href="#home"><span className="logo-mark">f.</span> fieldnotes</a><span>Make public information easier to use.</span><span>Built for curious people. <b>↗</b></span></footer>
      {selected && <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}><section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={(event) => event.stopPropagation()}><button className="close-button" aria-label="Close details" onClick={() => setSelected(null)}>×</button><span className={`dataset-symbol ${selected.color}`}>{selected.symbol}</span><span className="topic-tag">{selected.topic}</span><h2 id="detail-title">{selected.title}</h2><p>{selected.description}</p><dl><div><dt>Publisher</dt><dd>{selected.publisher}</dd></div><div><dt>Last updated</dt><dd>{selected.updated}</dd></div><div><dt>Available format</dt><dd>{selected.format}</dd></div></dl><button className="submit-button" onClick={() => setSelected(null)}>Explore source <span>↗</span></button></section></div>}
    </main>
  );
}
