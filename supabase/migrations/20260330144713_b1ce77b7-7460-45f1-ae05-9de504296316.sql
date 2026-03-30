
-- Add server-side validation constraints for car_valuations
ALTER TABLE car_valuations ADD CONSTRAINT valid_year
  CHECK (manufacture_year BETWEEN 1980 AND 2027);

ALTER TABLE car_valuations ADD CONSTRAINT valid_km
  CHECK (kilometers_driven >= 0 AND kilometers_driven < 10000000);

ALTER TABLE car_valuations ADD CONSTRAINT valid_owner
  CHECK (owner_number BETWEEN 1 AND 10);

ALTER TABLE car_valuations ADD CONSTRAINT valid_registration_number
  CHECK (length(registration_number) BETWEEN 4 AND 20);

ALTER TABLE car_valuations ADD CONSTRAINT valid_car_make
  CHECK (length(car_make) BETWEEN 1 AND 100);

ALTER TABLE car_valuations ADD CONSTRAINT valid_car_model
  CHECK (length(car_model) BETWEEN 1 AND 100);

-- Add server-side validation constraints for lead_submissions
ALTER TABLE lead_submissions ADD CONSTRAINT valid_phone
  CHECK (phone IS NULL OR phone ~ '^[6-9][0-9]{9}$');

ALTER TABLE lead_submissions ADD CONSTRAINT valid_email
  CHECK (email IS NULL OR email ~ '^[^@]+@[^@]+\.[^@]+$');

ALTER TABLE lead_submissions ADD CONSTRAINT valid_contact_method
  CHECK (contact_method IN ('phone', 'email'));

ALTER TABLE lead_submissions ADD CONSTRAINT valid_name_length
  CHECK (name IS NULL OR length(name) BETWEEN 1 AND 200);
