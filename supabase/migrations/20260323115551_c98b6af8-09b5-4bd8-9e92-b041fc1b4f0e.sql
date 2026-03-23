
CREATE POLICY "Allow public update for car_valuations"
ON public.car_valuations
FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);
