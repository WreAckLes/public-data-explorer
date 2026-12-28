import type { Dataset } from './data';

export function filterDatasets(
  datasets: Dataset[],
  query?: string,
  topic?: string,
): Dataset[];
