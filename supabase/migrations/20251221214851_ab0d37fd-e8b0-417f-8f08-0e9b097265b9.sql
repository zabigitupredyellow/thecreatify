-- Create contact_info table to store company contact information
CREATE TABLE public.contact_info (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.contact_info ENABLE ROW LEVEL SECURITY;

-- Allow public read access (contact info is public)
CREATE POLICY "Contact info is publicly readable" 
ON public.contact_info 
FOR SELECT 
USING (true);

-- Insert default contact info
INSERT INTO public.contact_info (phone, email) 
VALUES ('03166102910', 'shoaibmehmood287@gmail.com');