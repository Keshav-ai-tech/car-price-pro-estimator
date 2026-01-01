-- Add sequential valuation number column
ALTER TABLE public.car_valuations
  ADD COLUMN valuation_no BIGSERIAL;

-- Create unique index for the valuation number
CREATE UNIQUE INDEX IF NOT EXISTS car_valuations_valuation_no_uidx
  ON public.car_valuations (valuation_no);