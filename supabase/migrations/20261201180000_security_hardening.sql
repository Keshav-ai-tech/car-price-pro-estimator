-- Security hardening migration:
-- 1. Enforce strict UUID format for car_valuations.session_id in INSERT RLS
-- 2. Align owner_number bounds (1..10) and add server-side numeric/length bounds
-- 3. Prevent status mass assignment on lead_submissions & contact_messages
-- 4. Prevent BOLA attachment of lead_submissions to another session's valuation_id

DROP POLICY IF EXISTS "Allow public insert for car_valuations" ON public.car_valuations;
CREATE POLICY "Allow public insert for car_valuations"
  ON public.car_valuations FOR INSERT TO anon, authenticated
  WITH CHECK (
    session_id IS NOT NULL
    AND session_id ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    AND length(car_make) BETWEEN 1 AND 100
    AND length(car_model) BETWEEN 1 AND 100
    AND manufacture_year BETWEEN 1980 AND EXTRACT(YEAR FROM CURRENT_DATE)::int + 1
    AND kilometers_driven BETWEEN 0 AND 9999999
    AND owner_number BETWEEN 1 AND 10
    AND length(registration_state) <= 100
    AND length(registration_city) <= 100
    AND length(registration_number) BETWEEN 4 AND 20
    AND (additional_notes IS NULL OR length(additional_notes) <= 2000)
    AND (purchase_price IS NULL OR purchase_price > 0)
    AND (estimated_value IS NULL OR estimated_value >= 0)
    AND (value_range_min IS NULL OR value_range_min >= 0)
    AND (value_range_max IS NULL OR value_range_max >= 0)
    AND (depreciation IS NULL OR depreciation >= 0)
    AND (depreciation_percentage IS NULL OR depreciation_percentage BETWEEN 0 AND 100)
    AND (confidence_score IS NULL OR confidence_score BETWEEN 0 AND 100)
  );

ALTER TABLE public.car_valuations
  DROP CONSTRAINT IF EXISTS valid_estimated_value,
  DROP CONSTRAINT IF EXISTS valid_purchase_price,
  DROP CONSTRAINT IF EXISTS valid_confidence_score,
  DROP CONSTRAINT IF EXISTS valid_additional_notes;

ALTER TABLE public.car_valuations
  ADD CONSTRAINT valid_estimated_value CHECK (estimated_value IS NULL OR estimated_value >= 0),
  ADD CONSTRAINT valid_purchase_price CHECK (purchase_price IS NULL OR purchase_price > 0),
  ADD CONSTRAINT valid_confidence_score CHECK (confidence_score IS NULL OR confidence_score BETWEEN 0 AND 100),
  ADD CONSTRAINT valid_additional_notes CHECK (additional_notes IS NULL OR length(additional_notes) <= 2000);

DROP POLICY IF EXISTS "Allow public insert for lead_submissions" ON public.lead_submissions;
CREATE POLICY "Allow public insert for lead_submissions"
  ON public.lead_submissions FOR INSERT TO anon, authenticated
  WITH CHECK (
    status = 'new'
    AND contact_method IN ('phone', 'email')
    AND (name IS NULL OR length(name) <= 100)
    AND (phone IS NULL OR phone ~ '^[6-9][0-9]{9}$')
    AND (email IS NULL OR (length(email) <= 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'))
    AND (phone IS NOT NULL OR email IS NOT NULL)
    AND (
      valuation_id IS NULL
      OR EXISTS (
        SELECT 1
        FROM public.car_valuations cv
        WHERE cv.id = valuation_id
          AND cv.session_id = current_setting('request.headers', true)::json->>'x-session-id'
      )
    )
  );

DROP POLICY IF EXISTS "Allow public insert for contact_messages" ON public.contact_messages;
CREATE POLICY "Allow public insert for contact_messages"
  ON public.contact_messages FOR INSERT TO anon, authenticated
  WITH CHECK (
    status = 'new'
    AND length(trim(name)) > 0 AND length(name) <= 100
    AND length(trim(email)) > 0 AND length(email) <= 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND (phone IS NULL OR (length(phone) <= 20 AND phone ~ '^[6-9][0-9]{9}$'))
    AND length(trim(message)) > 0 AND length(message) <= 2000
  );
