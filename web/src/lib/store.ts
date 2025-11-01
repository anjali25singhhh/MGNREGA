import { create } from 'zustand';
import type { Lang } from './translations';

interface District {
  id: string;
  districtCode: string;
  districtName: string;
  stateCode: string;
  stateName: string;
}

interface DistrictRecord {
  id: string;
  districtCode: string;
  finYear: string;
  month: string;
  averageWageRatePerDayPerPerson?: number;
  averageDaysOfEmploymentProvidedPerHousehold?: number;
  totalHouseholdsWorked?: number;
  totalIndividualsWorked?: number;
  totalNoOfActiveJobCards?: number;
  totalNoOfActiveWorkers?: number;
  totalNoOfHHsCompleted100DaysOfWageEmployment?: number;
  totalNoOfJobCardsIssued?: number;
  totalNoOfWorkers?: number;
  totalNoOfWorksTakenup?: number;
  numberOfCompletedWorks?: number;
  numberOfOngoingWorks?: number;
  totalExp?: number;
  wages?: number;
  materialAndSkilledWages?: number;
  womenPersondays?: number;
  scPersondays?: number;
  stPersondays?: number;
  differentlyAbledPersonsWorked?: number;
  percentOfNRMExpenditure?: number;
  percentOfExpenditureOnAgricultureAlliedWorks?: number;
  percentagePaymentsGeneratedWithin15Days?: number;
  createdAt: string;
  updatedAt: string;
}

interface State {
  stateCode: string;
  stateName: string;
}

interface AppState {
  lang: Lang;
  states: State[];
  selectedStateCode: string | null;
  districts: District[];
  selectedDistrictCode: string | null;
  financialYears: string[];
  selectedFinYear: string | null;
  districtRecords: DistrictRecord[];
  setLang: (lang: Lang) => void;
  setStates: (states: State[]) => void;
  setSelectedStateCode: (code: string | null) => void;
  setDistricts: (districts: District[]) => void;
  setSelectedDistrictCode: (code: string | null) => void;
  setFinancialYears: (years: string[]) => void;
  setSelectedFinYear: (year: string | null) => void;
  setDistrictRecords: (records: DistrictRecord[]) => void;
}

// Helper to safely access localStorage
const getLocalStorage = (key: string, fallback: any) => {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

const setLocalStorage = (key: string, value: any) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('localStorage error:', error);
  }
};

export const useStore = create<AppState>((set) => ({
  lang: getLocalStorage('mgnrega_lang', 'en'),
  states: [],
  selectedStateCode: getLocalStorage('mgnrega_stateCode', null),
  districts: [],
  selectedDistrictCode: getLocalStorage('mgnrega_districtCode', null),
  financialYears: [],
  selectedFinYear: getLocalStorage('mgnrega_finYear', null),
  districtRecords: [],
  setLang: (lang) => {
    setLocalStorage('mgnrega_lang', lang);
    set({ lang });
  },
  setStates: (states) => set({ states }),
  setSelectedStateCode: (code) => {
    setLocalStorage('mgnrega_stateCode', code);
    set({ selectedStateCode: code, selectedDistrictCode: null });
  },
  setDistricts: (districts) => set({ districts }),
  setSelectedDistrictCode: (code) => {
    setLocalStorage('mgnrega_districtCode', code);
    set({ selectedDistrictCode: code });
  },
  setFinancialYears: (years) => set({ financialYears: years }),
  setSelectedFinYear: (year) => {
    setLocalStorage('mgnrega_finYear', year);
    set({ selectedFinYear: year });
  },
  setDistrictRecords: (records) => set({ districtRecords: records }),
}));
