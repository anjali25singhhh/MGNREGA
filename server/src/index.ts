import express from 'express';
import cors from 'cors';
import compression from 'compression';
import cron from 'node-cron';
import { config } from './config';
import { prisma } from './db';
import { reverseGeocode } from './services/geocode';
import { ingestAllData } from './services/ingest';
import { logger } from './logger';

const app = express();

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:;");
  next();
});

app.use(cors());
app.use(compression()); // Enable gzip compression
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Get all states
app.get('/api/states', async (req, res) => {
  try {
    const states = await prisma.district.findMany({
      select: {
        stateCode: true,
        stateName: true,
      },
      distinct: ['stateCode'],
      orderBy: { stateName: 'asc' },
    });
    res.json(states);
  } catch (error) {
    logger.error('Error fetching states', { error });
    res.status(500).json({ error: 'Failed to fetch states' });
  }
});

// Get all districts (with optional state filter)
app.get('/api/districts', async (req, res) => {
  try {
    const { stateCode } = req.query;
    const where = stateCode ? { stateCode: stateCode as string } : {};
    
    const districts = await prisma.district.findMany({
      where,
      orderBy: { districtName: 'asc' },
    });
    res.json(districts);
  } catch (error) {
    logger.error('Error fetching districts', { error });
    res.status(500).json({ error: 'Failed to fetch districts' });
  }
});

// Get available financial years
app.get('/api/financial-years', async (req, res) => {
  try {
    const years = await prisma.districtRecord.findMany({
      select: { finYear: true },
      distinct: ['finYear'],
      orderBy: { finYear: 'desc' },
    });
    res.json(years.map(y => y.finYear));
  } catch (error) {
    logger.error('Error fetching financial years', { error });
    res.status(500).json({ error: 'Failed to fetch financial years' });
  }
});

// Get district data by code with filters
app.get('/api/district-data/:districtCode', async (req, res) => {
  try {
    const { districtCode } = req.params;
    const { finYear } = req.query;

    const where: any = { districtCode };
    if (finYear) where.finYear = finYear;

    const records = await prisma.districtRecord.findMany({
      where,
      orderBy: [{ finYear: 'desc' }, { month: 'desc' }],
    });

    res.json(records);
  } catch (error) {
    logger.error('Error fetching district data', { error });
    res.status(500).json({ error: 'Failed to fetch district data' });
  }
});

// Reverse geocode user location to district
app.post('/api/reverse-geocode', async (req, res) => {
  try {
    const { lat, lon } = req.body;
    if (!lat || !lon) {
      return res.status(400).json({ error: 'lat and lon are required' });
    }

    const result = await reverseGeocode(lat, lon);
    res.json(result);
  } catch (error) {
    logger.error('Error reverse geocoding', { error });
    res.status(500).json({ error: 'Failed to reverse geocode' });
  }
});

// Schedule daily data ingestion at 02:00 IST
cron.schedule(
  '0 2 * * *',
  async () => {
    console.log('Running scheduled data ingestion...');
    try {
      await ingestAllData();
      console.log('Scheduled ingestion complete.');
    } catch (error) {
      console.error('Scheduled ingestion failed:', error);
    }
  },
  {
    timezone: 'Asia/Kolkata',
  }
);

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});
