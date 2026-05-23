-- Bookings table for aircraft charter reservations
-- Preview mode: public access (no auth required)

DROP TYPE IF EXISTS public.payment_mode CASCADE;
CREATE TYPE public.payment_mode AS ENUM ('bank_transfer', 'credit_card', 'wire_transfer', 'crypto');

DROP TYPE IF EXISTS public.booking_status CASCADE;
CREATE TYPE public.booking_status AS ENUM ('pending', 'confirmed', 'cancelled');

CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  aircraft_name TEXT NOT NULL,
  aircraft_category TEXT,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  departure TEXT NOT NULL,
  destination TEXT NOT NULL,
  flight_date DATE NOT NULL,
  passengers INTEGER NOT NULL DEFAULT 1,
  catering BOOLEAN NOT NULL DEFAULT false,
  special_requests TEXT,
  payment_mode public.payment_mode NOT NULL,
  booking_status public.booking_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_bookings_email ON public.bookings(email);
CREATE INDEX IF NOT EXISTS idx_bookings_aircraft_name ON public.bookings(aircraft_name);
CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON public.bookings(created_at DESC);

ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_insert_bookings" ON public.bookings;
CREATE POLICY "public_insert_bookings"
ON public.bookings
FOR INSERT
TO public
WITH CHECK (true);

DROP POLICY IF EXISTS "public_select_own_bookings" ON public.bookings;
CREATE POLICY "public_select_own_bookings"
ON public.bookings
FOR SELECT
TO public
USING (true);
