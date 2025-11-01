import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  DATABASE_URL: z.string(),
  DATA_GOV_API_KEY: z.string(),
  STATE_NAME: z.string().default('MADHYA PRADESH'),
  NOMINATIM_BASE: z.string().default('https://nominatim.openstreetmap.org'),
  NODE_ENV: z.string().default('development'),
  PORT: z.string().default('3001'),
});

const parsed = envSchema.parse(process.env);

export const config = {
  databaseUrl: parsed.DATABASE_URL,
  dataGovApiKey: parsed.DATA_GOV_API_KEY,
  stateName: parsed.STATE_NAME,
  nominatimBase: parsed.NOMINATIM_BASE,
  nodeEnv: parsed.NODE_ENV,
  port: parseInt(parsed.PORT, 10),
};
