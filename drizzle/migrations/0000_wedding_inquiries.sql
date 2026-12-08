CREATE TABLE public.wedding_inquiries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL,
 email text NOT NULL,
 phone text NOT NULL,
 wedding_date date,
 venue text NOT NULL,
 experience text NOT NULL,
 guest_count integer,
 message text NOT NULL DEFAULT '',
 consent boolean NOT NULL,
 consent_version text NOT NULL DEFAULT '2026-12-08'
);
GRANT ALL ON public.wedding_inquiries TO service_role;
ALTER TABLE public.wedding_inquiries ENABLE ROW LEVEL SECURITY;
CREATE INDEX wedding_inquiries_email_created_idx ON public.wedding_inquiries (email, created_at);
CREATE FUNCTION public.submit_wedding_inquiry(p_name text, p_email text, p_phone text, p_wedding_date date, p_venue text, p_experience text, p_guest_count integer, p_message text) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE new_id uuid;
BEGIN
 PERFORM pg_advisory_xact_lock(hashtext(lower(p_email)));
 IF (SELECT count(*) FROM public.wedding_inquiries WHERE email = lower(p_email) AND created_at > now() - interval '15 minutes') >= 3 THEN
  RAISE EXCEPTION 'Too many requests';
 END IF;
 INSERT INTO public.wedding_inquiries(name,email,phone,wedding_date,venue,experience,guest_count,message,consent) VALUES (p_name,lower(p_email),p_phone,p_wedding_date,p_venue,p_experience,p_guest_count,p_message,true) RETURNING id INTO new_id;
 RETURN new_id;
END;
$$;
REVOKE ALL ON FUNCTION public.submit_wedding_inquiry(text,text,text,date,text,text,integer,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.submit_wedding_inquiry(text,text,text,date,text,text,integer,text) TO service_role;