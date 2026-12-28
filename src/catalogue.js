export function filterDatasets(datasets, query = '', topic = 'All topics') {
  const normalizedQuery = query.trim().toLowerCase();

  return datasets.filter((dataset) => {
    const matchesTopic = topic === 'All topics' || dataset.topic === topic;
    const searchable = `${dataset.title} ${dataset.description} ${dataset.publisher} ${dataset.topic}`.toLowerCase();
    return matchesTopic && searchable.includes(normalizedQuery);
  });
}
