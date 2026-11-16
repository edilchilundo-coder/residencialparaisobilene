DROP POLICY IF EXISTS "Anyone can create reservations" ON public.reservations;
DROP POLICY IF EXISTS "Anyone can view reservations for availability" ON public.reservations;

DROP POLICY IF EXISTS "Anyone can submit contact messages" ON public.contact_messages;
CREATE POLICY "Public can submit valid contact messages"
ON public.contact_messages
FOR INSERT
TO public
WITH CHECK (
  char_length(btrim(name)) BETWEEN 2 AND 200
  AND char_length(email) BETWEEN 3 AND 320
  AND email ~* '^[A-Z0-9.!#$%&''*+/=?^_`{|}~-]+@[A-Z0-9-]+(\.[A-Z0-9-]+)+$'
  AND char_length(btrim(subject)) BETWEEN 5 AND 500
  AND char_length(btrim(message)) BETWEEN 10 AND 10000
);