-- Create car_valuations table to store all valuation form data
CREATE TABLE public.car_valuations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  
  -- Car details
  car_make TEXT NOT NULL,
  car_model TEXT NOT NULL,
  car_trim TEXT,
  car_variant TEXT,
  manufacture_year INTEGER NOT NULL,
  fuel_type TEXT NOT NULL,
  transmission TEXT NOT NULL,
  body_type TEXT NOT NULL,
  
  -- Usage and condition
  kilometers_driven INTEGER NOT NULL,
  owner_number INTEGER NOT NULL,
  vehicle_condition TEXT NOT NULL,
  usage_type TEXT,
  purchase_price NUMERIC,
  accident_history BOOLEAN NOT NULL DEFAULT false,
  service_records BOOLEAN NOT NULL DEFAULT false,
  mechanical_issues BOOLEAN NOT NULL DEFAULT false,
  paint_work BOOLEAN NOT NULL DEFAULT false,
  dents BOOLEAN NOT NULL DEFAULT false,
  additional_notes TEXT,
  
  -- Registration details
  registration_state TEXT NOT NULL,
  registration_city TEXT NOT NULL,
  registration_number TEXT NOT NULL,
  challan_pending BOOLEAN NOT NULL DEFAULT false,
  insurance_type TEXT,
  
  -- Valuation results
  estimated_value NUMERIC,
  value_range_min NUMERIC,
  value_range_max NUMERIC,
  depreciation NUMERIC,
  depreciation_percentage NUMERIC,
  confidence_score NUMERIC,
  market_demand TEXT,
  
  -- Tracking
  session_id TEXT
);

-- Create lead_submissions table to store popup form data
CREATE TABLE public.lead_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  valuation_id UUID REFERENCES public.car_valuations(id) ON DELETE SET NULL,
  name TEXT,
  phone TEXT,
  email TEXT,
  contact_method TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new'
);

-- Enable Row Level Security
ALTER TABLE public.car_valuations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_submissions ENABLE ROW LEVEL SECURITY;

-- Allow public inserts (no auth required for form submissions)
CREATE POLICY "Allow public insert for car_valuations"
ON public.car_valuations
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Allow public insert for lead_submissions"
ON public.lead_submissions
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Create indexes for better query performance
CREATE INDEX idx_car_valuations_created_at ON public.car_valuations(created_at DESC);
CREATE INDEX idx_lead_submissions_valuation_id ON public.lead_submissions(valuation_id);
CREATE INDEX idx_lead_submissions_status ON public.lead_submissions(status);