import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface ContactInfo {
  id: string;
  phone: string;
  email: string;
}

export const useContactInfo = () => {
  return useQuery({
    queryKey: ["contact-info"],
    queryFn: async (): Promise<ContactInfo | null> => {
      const { data, error } = await supabase
        .from("contact_info")
        .select("*")
        .limit(1)
        .single();

      if (error) {
        console.error("Error fetching contact info:", error);
        return null;
      }

      return data;
    },
  });
};
