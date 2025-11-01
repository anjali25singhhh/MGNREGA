import { ingestAllData } from '../services/ingest';

(async () => {
  try {
    console.log('Starting manual data ingestion...');
    await ingestAllData();
    console.log('Done!');
    process.exit(0);
  } catch (error) {
    console.error('Ingestion failed:', error);
    process.exit(1);
  }
})();
