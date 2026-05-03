-- Tighten car_valuations RLS to require matching x-session-id header
DROP POLICY IF EXISTS "Session-scoped update for car_valuations" ON public.car_valuations;
CREATE POLICY "Session-scoped update for car_valuations"
  ON public.car_valuations FOR UPDATE TO anon, authenticated
  USING (
    session_id IS NOT NULL
    AND session_id = current_setting('request.headers', true)::json->>'x-session-id'
  )
  WITH CHECK (
    session_id IS NOT NULL
    AND session_id = current_setting('request.headers', true)::json->>'x-session-id'
  );

DROP POLICY IF EXISTS "Session-scoped select for car_valuations" ON public.car_valuations;
CREATE POLICY "Session-scoped select for car_valuations"
  ON public.car_valuations FOR SELECT TO anon, authenticated
  USING (
    session_id IS NOT NULL
    AND session_id = current_setting('request.headers', true)::json->>'x-session-id'
  );

-- Stricter INSERT validation for car_valuations
DROP POLICY IF EXISTS "Allow public insert for car_valuations" ON public.car_valuations;
CREATE POLICY "Allow public insert for car_valuations"
  ON public.car_valuations FOR INSERT TO anon, authenticated
  WITH CHECK (
    session_id IS NOT NULL
    AND length(session_id) BETWEEN 8 AND 100
    AND length(car_make) BETWEEN 1 AND 100
    AND length(car_model) BETWEEN 1 AND 100
    AND manufacture_year BETWEEN 1980 AND EXTRACT(YEAR FROM CURRENT_DATE)::int + 1
    AND kilometers_driven BETWEEN 0 AND 9999999
    AND owner_number BETWEEN 1 AND 20
    AND length(registration_state) <= 100
    AND length(registration_city) <= 100
    AND length(registration_number) <= 50
    AND (additional_notes IS NULL OR length(additional_notes) <= 2000)
  );

-- Stricter INSERT validation for lead_submissions (server-side PII format checks)
DROP POLICY IF EXISTS "Allow public insert for lead_submissions" ON public.lead_submissions;
CREATE POLICY "Allow public insert for lead_submissions"
  ON public.lead_submissions FOR INSERT TO anon, authenticated
  WITH CHECK (
    contact_method IN ('phone','email')
    AND (name IS NULL OR length(name) <= 100)
    AND (phone IS NULL OR phone ~ '^[6-9][0-9]{9}$')
    AND (email IS NULL OR (length(email) <= 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'))
    AND (phone IS NOT NULL OR email IS NOT NULL)
  );