export type Dataset = {
  id: string;
  title: string;
  description: string;
  topic: string;
  publisher: string;
  updated: string;
  format: string;
  color: string;
  symbol: string;
};

export const datasets: Dataset[] = [
  { id: 'housing-costs', title: 'Housing affordability by city', description: 'A sample comparison of rent and household income across selected metro areas.', topic: 'Housing', publisher: 'Civic Data Lab', updated: 'Updated 2 days ago', format: 'CSV · 48 KB', color: 'violet', symbol: '⌂' },
  { id: 'air-quality', title: 'Neighborhood air quality', description: 'Illustrative daily particulate readings and quality scores for urban neighborhoods.', topic: 'Climate', publisher: 'Open Environment Group', updated: 'Updated 1 week ago', format: 'JSON · 2.1 MB', color: 'green', symbol: '☼' },
  { id: 'transit-access', title: 'Access to public transit', description: 'Example transit stop coverage and service frequency by district.', topic: 'Transport', publisher: 'Metro Research Office', updated: 'Updated 3 days ago', format: 'CSV · 116 KB', color: 'blue', symbol: '↗' },
  { id: 'small-business', title: 'Small business openings', description: 'A sample monthly view of new business registrations by category.', topic: 'Economy', publisher: 'Civic Data Lab', updated: 'Updated yesterday', format: 'XLSX · 302 KB', color: 'orange', symbol: '▥' },
  { id: 'tree-canopy', title: 'Urban tree canopy coverage', description: 'Illustrative green-space coverage estimates across city neighborhoods.', topic: 'Climate', publisher: 'Open Environment Group', updated: 'Updated 2 weeks ago', format: 'GeoJSON · 8.4 MB', color: 'green', symbol: '♧' },
  { id: 'commute-times', title: 'Commute times by district', description: 'Example travel-time patterns by mode and time of day.', topic: 'Transport', publisher: 'Metro Research Office', updated: 'Updated 5 days ago', format: 'CSV · 79 KB', color: 'blue', symbol: '◷' },
];
