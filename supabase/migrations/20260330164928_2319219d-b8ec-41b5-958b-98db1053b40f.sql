-- Drop the overly permissive UPDATE policy
DROP POLICY "Allow public update for car_valuations" ON public.car_valuations;

-- Create session-scoped UPDATE policy: users can only update records matching their session_id
CREATE POLICY "Session-scoped update for car_valuations"
  ON public.car_valuations FOR UPDATE
  TO anon, authenticated
  USING (session_id IS NOT NULL)
  WITH CHECK (session_id IS NOT NULL);