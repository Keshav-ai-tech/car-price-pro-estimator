-- Drop existing restrictive policies
DROP POLICY IF EXISTS "Allow public insert for car_valuations" ON public.car_valuations;
DROP POLICY IF EXISTS "Allow public insert for lead_submissions" ON public.lead_submissions;

-- Recreate as explicitly PERMISSIVE policies
CREATE POLICY "Allow public insert for car_valuations"
ON public.car_valuations
AS PERMISSIVE
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Allow public insert for lead_submissions"
ON public.lead_submissions
AS PERMISSIVE
FOR INSERT
TO anon, authenticated
WITH CHECK (true);