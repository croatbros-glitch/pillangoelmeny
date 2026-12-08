CREATE OR REPLACE FUNCTION public.submit_wedding_inquiry(p_name text, p_email text, p_phone text, p_wedding_date date DEFAULT NULL, p_venue text DEFAULT '', p_experience text DEFAULT 'Még nem tudom', p_guest_count integer DEFAULT NULL, p_message text DEFAULT '') RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE new_id uuid;
BEGIN
 PERFORM pg_advisory_xact_lock(hashtext(lower(p_email)));
 IF (SELECT count(*) FROM public.wedding_inquiries WHERE email = lower(p_email) AND created_at > now() - interval '15 minutes') >= 3 THEN RAISE EXCEPTION 'Too many requests'; END IF;
 INSERT INTO public.wedding_inquiries(name,email,phone,wedding_date,venue,experience,guest_count,message,consent) VALUES (p_name,lower(p_email),p_phone,p_wedding_date,p_venue,p_experience,p_guest_count,p_message,true) RETURNING id INTO new_id;
 RETURN new_id;
END;
$$;