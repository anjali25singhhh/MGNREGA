import axios from 'axios';
import { config } from '../config';
import { prisma } from '../db';
import { logger } from '../logger';

const API_BASE = 'https://api.data.gov.in/resource/ee03643a-ee4c-48c2-ac30-9f2ff26ab722';

// Financial years to fetch (2018-2019 to 2024-2025)
const FIN_YEARS = [
  '2018-2019',
  '2019-2020',
  '2020-2021',
  '2021-2022',
  '2022-2023',
  '2023-2024',
  '2024-2025',
];

// All Indian states (will be auto-discovered from API, but here's fallback)
const STATES = [
  'ANDHRA PRADESH', 'ARUNACHAL PRADESH', 'ASSAM', 'BIHAR', 'CHHATTISGARH',
  'GOA', 'GUJARAT', 'HARYANA', 'HIMACHAL PRADESH', 'JHARKHAND',
  'KARNATAKA', 'KERALA', 'MADHYA PRADESH', 'MAHARASHTRA', 'MANIPUR',
  'MEGHALAYA', 'MIZORAM', 'NAGALAND', 'ODISHA', 'PUNJAB',
  'RAJASTHAN', 'SIKKIM', 'TAMIL NADU', 'TELANGANA', 'TRIPURA',
  'UTTAR PRADESH', 'UTTARAKHAND', 'WEST BENGAL'
];

interface ApiRecord {
  fin_year: string;
  month: string;
  state_code: string;
  state_name: string;
  district_code: string;
  district_name: string;
  Average_Wage_rate_per_day_per_person?: number;
  Average_days_of_employment_provided_per_Household?: number;
  Total_Households_Worked?: number;
  Total_Individuals_Worked?: number;
  Total_No_of_Active_Job_Cards?: number;
  Total_No_of_Active_Workers?: number;
  Total_No_of_HHs_completed_100_Days_of_Wage_Employment?: number;
  Total_No_of_JobCards_issued?: number;
  Total_No_of_Workers?: number;
  Total_No_of_Works_Takenup?: number;
  Number_of_Completed_Works?: number;
  Number_of_Ongoing_Works?: number;
  Total_Exp?: number;
  Wages?: number;
  Material_and_skilled_Wages?: number;
  Women_Persondays?: number;
  SC_persondays?: number;
  ST_persondays?: number;
  Differently_abled_persons_worked?: number;
  percent_of_NRM_Expenditure?: number;
  percent_of_Expenditure_on_Agriculture_Allied_Works?: number;
  percentage_payments_gererated_within_15_days?: number;
}

async function sleep(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

async function fetchStateYear(stateName: string, finYear: string): Promise<ApiRecord[]> {
  const limit = 1000;
  let offset = 0;
  let all: ApiRecord[] = [];
  logger.info(`Fetching ${stateName} - ${finYear}`);
  
  while (true) {
    try {
      const url = `${API_BASE}?api-key=${config.dataGovApiKey}&format=json&filters[state_name]=${encodeURIComponent(stateName)}&filters[fin_year]=${encodeURIComponent(finYear)}&limit=${limit}&offset=${offset}`;
      const response = await axios.get(url, { timeout: 30000 });
      const records: ApiRecord[] = response.data.records || [];
      all = all.concat(records);
      
      logger.info(`  -> ${stateName} ${finYear}: +${records.length} records (total: ${all.length})`);
      
      // API returns empty or less than limit means we got all
      if (records.length < limit) break;
      
      offset += limit;
      // Sleep to respect rate limits
      await sleep(500);
    } catch (error: any) {
      logger.error(`Error fetching ${stateName} ${finYear} (offset=${offset})`, { error: error.message });
      await sleep(2000);
      // Try one more time, then break
      if (offset > 0) break;
      break;
    }
  }
  return all;
}

export async function ingestAllData() {
  logger.info('Starting comprehensive data ingestion for ALL states...');
  let totalRecords = 0;
  
  // Ingest all states
  const statesToIngest = config.stateName === 'ALL' ? STATES : [config.stateName];
  
  for (const stateName of statesToIngest) {
    logger.info('=== Processing State: ' + stateName + ' ===');
    
    for (const finYear of FIN_YEARS) {
      const records = await fetchStateYear(stateName, finYear);
      
      if (records.length === 0) {
        logger.warn(`No data for ${stateName} - ${finYear}`);
        continue;
      }
      
      totalRecords += records.length;

      for (const record of records) {
      // Upsert district
      await prisma.district.upsert({
        where: { districtCode: record.district_code },
        update: {
          districtName: record.district_name,
          stateCode: record.state_code,
          stateName: record.state_name,
        },
        create: {
          districtCode: record.district_code,
          districtName: record.district_name,
          stateCode: record.state_code,
          stateName: record.state_name,
        },
      });

      // Helper to convert to number
      const toNum = (val: any) => val ? parseFloat(val) : undefined;
      const toInt = (val: any) => val ? parseInt(val, 10) : undefined;

      // Upsert district record
      await prisma.districtRecord.upsert({
        where: {
          districtCode_finYear_month: {
            districtCode: record.district_code,
            finYear: record.fin_year,
            month: record.month,
          },
        },
        update: {
          averageWageRatePerDayPerPerson: toNum(record.Average_Wage_rate_per_day_per_person),
          averageDaysOfEmploymentProvidedPerHousehold: toInt(record.Average_days_of_employment_provided_per_Household),
          totalHouseholdsWorked: toInt(record.Total_Households_Worked),
          totalIndividualsWorked: toInt(record.Total_Individuals_Worked),
          totalNoOfActiveJobCards: toInt(record.Total_No_of_Active_Job_Cards),
          totalNoOfActiveWorkers: toInt(record.Total_No_of_Active_Workers),
          totalNoOfHHsCompleted100DaysOfWageEmployment: toInt(record.Total_No_of_HHs_completed_100_Days_of_Wage_Employment),
          totalNoOfJobCardsIssued: toInt(record.Total_No_of_JobCards_issued),
          totalNoOfWorkers: toInt(record.Total_No_of_Workers),
          totalNoOfWorksTakenup: toInt(record.Total_No_of_Works_Takenup),
          numberOfCompletedWorks: toInt(record.Number_of_Completed_Works),
          numberOfOngoingWorks: toInt(record.Number_of_Ongoing_Works),
          totalExp: toNum(record.Total_Exp),
          wages: toNum(record.Wages),
          materialAndSkilledWages: toNum(record.Material_and_skilled_Wages),
          womenPersondays: toInt(record.Women_Persondays),
          scPersondays: toInt(record.SC_persondays),
          stPersondays: toInt(record.ST_persondays),
          differentlyAbledPersonsWorked: toInt(record.Differently_abled_persons_worked),
          percentOfNRMExpenditure: toInt(record.percent_of_NRM_Expenditure),
          percentOfExpenditureOnAgricultureAlliedWorks: toInt(record.percent_of_Expenditure_on_Agriculture_Allied_Works),
          percentagePaymentsGeneratedWithin15Days: toNum(record.percentage_payments_gererated_within_15_days),
        },
        create: {
          districtCode: record.district_code,
          finYear: record.fin_year,
          month: record.month,
          averageWageRatePerDayPerPerson: toNum(record.Average_Wage_rate_per_day_per_person),
          averageDaysOfEmploymentProvidedPerHousehold: toInt(record.Average_days_of_employment_provided_per_Household),
          totalHouseholdsWorked: toInt(record.Total_Households_Worked),
          totalIndividualsWorked: toInt(record.Total_Individuals_Worked),
          totalNoOfActiveJobCards: toInt(record.Total_No_of_Active_Job_Cards),
          totalNoOfActiveWorkers: toInt(record.Total_No_of_Active_Workers),
          totalNoOfHHsCompleted100DaysOfWageEmployment: toInt(record.Total_No_of_HHs_completed_100_Days_of_Wage_Employment),
          totalNoOfJobCardsIssued: toInt(record.Total_No_of_JobCards_issued),
          totalNoOfWorkers: toInt(record.Total_No_of_Workers),
          totalNoOfWorksTakenup: toInt(record.Total_No_of_Works_Takenup),
          numberOfCompletedWorks: toInt(record.Number_of_Completed_Works),
          numberOfOngoingWorks: toInt(record.Number_of_Ongoing_Works),
          totalExp: toNum(record.Total_Exp),
          wages: toNum(record.Wages),
          materialAndSkilledWages: toNum(record.Material_and_skilled_Wages),
          womenPersondays: toInt(record.Women_Persondays),
          scPersondays: toInt(record.SC_persondays),
          stPersondays: toInt(record.ST_persondays),
          differentlyAbledPersonsWorked: toInt(record.Differently_abled_persons_worked),
          percentOfNRMExpenditure: toInt(record.percent_of_NRM_Expenditure),
          percentOfExpenditureOnAgricultureAlliedWorks: toInt(record.percent_of_Expenditure_on_Agriculture_Allied_Works),
          percentagePaymentsGeneratedWithin15Days: toNum(record.percentage_payments_gererated_within_15_days),
        },
      });
      }
    }
  }
  
  logger.info('=== Data Ingestion Complete ===');
  logger.info(`Total records processed: ${totalRecords}`);
  
  // Log summary statistics
  const stateCount = await prisma.district.groupBy({
    by: ['stateCode', 'stateName'],
  });
  const districtCount = await prisma.district.count();
  const recordCount = await prisma.districtRecord.count();
  
  logger.info(`States in DB: ${stateCount.length}`);
  logger.info(`Districts in DB: ${districtCount}`);
  logger.info(`District records in DB: ${recordCount}`);
}
