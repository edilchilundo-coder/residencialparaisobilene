CREATE POLICY "Reservations are not publicly readable"
ON public.reservations
FOR SELECT
TO public
USING (false);

CREATE POLICY "Reservations cannot be created directly"
ON public.reservations
FOR INSERT
TO public
WITH CHECK (false);