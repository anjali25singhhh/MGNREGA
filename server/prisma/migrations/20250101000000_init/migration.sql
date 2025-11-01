-- CreateTable
CREATE TABLE "districts" (
    "id" TEXT NOT NULL,
    "district_code" TEXT NOT NULL,
    "district_name" TEXT NOT NULL,
    "state_code" TEXT NOT NULL,
    "state_name" TEXT NOT NULL,

    CONSTRAINT "districts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "district_records" (
    "id" TEXT NOT NULL,
    "district_code" TEXT NOT NULL,
    "fin_year" TEXT NOT NULL,
    "month" TEXT NOT NULL,
    "average_wage_rate_per_day_per_person" DOUBLE PRECISION,
    "average_days_of_employment_provided_per_household" INTEGER,
    "total_households_worked" INTEGER,
    "total_individuals_worked" INTEGER,
    "total_no_of_active_job_cards" INTEGER,
    "total_no_of_active_workers" INTEGER,
    "total_no_of_hhs_completed_100_days_of_wage_employment" INTEGER,
    "total_no_of_job_cards_issued" INTEGER,
    "total_no_of_workers" INTEGER,
    "total_no_of_works_takenup" INTEGER,
    "number_of_completed_works" INTEGER,
    "number_of_ongoing_works" INTEGER,
    "total_exp" DOUBLE PRECISION,
    "wages" DOUBLE PRECISION,
    "material_and_skilled_wages" DOUBLE PRECISION,
    "women_persondays" INTEGER,
    "sc_persondays" INTEGER,
    "st_persondays" INTEGER,
    "differently_abled_persons_worked" INTEGER,
    "percent_of_nrm_expenditure" INTEGER,
    "percent_of_expenditure_on_agriculture_allied_works" INTEGER,
    "percentage_payments_generated_within_15_days" DOUBLE PRECISION,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "district_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "location_cache" (
    "id" TEXT NOT NULL,
    "lat" DOUBLE PRECISION NOT NULL,
    "lon" DOUBLE PRECISION NOT NULL,
    "district" TEXT,
    "state" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "location_cache_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "districts_district_code_key" ON "districts"("district_code");

-- CreateIndex
CREATE INDEX "district_records_district_code_idx" ON "district_records"("district_code");

-- CreateIndex
CREATE INDEX "district_records_fin_year_idx" ON "district_records"("fin_year");

-- CreateIndex
CREATE UNIQUE INDEX "district_records_district_code_fin_year_month_key" ON "district_records"("district_code", "fin_year", "month");

-- CreateIndex
CREATE UNIQUE INDEX "location_cache_lat_lon_key" ON "location_cache"("lat", "lon");

-- AddForeignKey
ALTER TABLE "district_records" ADD CONSTRAINT "district_records_district_code_fkey" FOREIGN KEY ("district_code") REFERENCES "districts"("district_code") ON DELETE CASCADE ON UPDATE CASCADE;
