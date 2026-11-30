export function hasSupabaseConfig(url: string | undefined, key: string | undefined): boolean {
  const supabaseUrl = url?.trim();
  const publishableKey = key?.trim();
  if (!supabaseUrl || !publishableKey) return false;
  if (
    /your-project|placeholder/i.test(supabaseUrl) ||
    /your-key|placeholder/i.test(publishableKey)
  ) {
    return false;
  }

  try {
    const parsed = new URL(supabaseUrl);
    return (
      parsed.protocol === "https:" ||
      (parsed.protocol === "http:" && parsed.hostname === "localhost")
    );
  } catch {
    return false;
  }
}
