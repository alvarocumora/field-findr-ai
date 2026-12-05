import { supabase } from '@/integrations/supabase/client';

export interface CheckoutSubscription {
  status: string;
  plan_type: string;
  user_id: string;
  organization_id: string | null;
}

// `last_checkout_id` aún no está en los tipos generados: se tipa sólo la
// cadena de consulta que usan las páginas de retorno del checkout.
type CheckoutQuery = {
  select: (columns: string) => {
    eq: (column: string, value: string) => {
      maybeSingle: () => PromiseLike<{ data: CheckoutSubscription | null; error: Error | null }>;
    };
  };
};

export const fetchCheckoutSubscription = async (checkoutId: string): Promise<CheckoutSubscription | null> => {
  const { data, error } = await (supabase as unknown as { from: (table: string) => CheckoutQuery })
    .from('subscriptions')
    .select('status, plan_type, user_id, organization_id')
    .eq('last_checkout_id', checkoutId)
    .maybeSingle();
  if (error) throw error;
  return data;
};
