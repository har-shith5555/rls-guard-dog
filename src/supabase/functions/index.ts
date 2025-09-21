// @deno-types="https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm.d.ts"
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";
import { serve } from "https://deno.land/std@0.203.0/http/server.ts";

serve(async (req) => {
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!
  );

  const { data, error } = await supabase.from("progress").select("score");

  if (error) return new Response(JSON.stringify({ error }), { status: 400 });

  const scores = data.map((s: any) => s.score);
  const average = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;

  return new Response(JSON.stringify({ average }), {
    headers: { "Content-Type": "application/json" },
  });
});
