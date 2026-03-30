CREATE POLICY "Session-scoped select for car_valuations"
ON public.car_valuations
FOR SELECT
TO anon, authenticated
USING (session_id IS NOT NULL AND session_id = session_id);