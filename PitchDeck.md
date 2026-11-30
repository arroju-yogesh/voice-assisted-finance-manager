# Gharkhata — Voice-Assisted Finance Manager

## 1. Problem & Solution

Many households track spending in notebooks or scattered apps. Small shop owners also need a simple way to track sales, stock purchases, supplier payments, and operating costs. Manual entry takes time, and it is hard to see monthly totals or share selected expenses with family.

Gharkhata lets people record income and expenses by speaking or typing. A free, keyword-based parser turns supported phrases into draft transactions that users can review before saving. Personal and family views summarize spending; Business mode estimates shop profit from sales, inventory costs, and operating expenses.

## 2. Who It's For & Market Potential

**Users**

- Individuals and families who want a shared monthly view of income and expenses.
- Kirana shops and other small local businesses that need a lightweight sales-and-cost tracker.

**Market context**

- India's NSS 73rd Round (2015–16) estimated about 63.4 million unincorporated non-agricultural enterprises. This is a broad, historical indicator—not Gharkhata's addressable market or a count of likely customers.
- Households are another audience, but we will size that segment through local pilots rather than add an unsupported national estimate.
- Initial beachhead: a pilot target of 50 households and 20 shopkeepers in one city. At 2–4 participating members per household, that is roughly 120–220 potential pilot users, not current traction.

## 3. What It Depends On

- **Voice input:** The browser's Web Speech API. Support, accuracy, and network requirements vary by browser and device. If the microphone is unavailable or permission is denied, users can type entries instead.
- **Transaction parsing:** Local keyword rules in `src/lib/voice-parse.ts`; there is no AI model or OpenAI/Google key. Users review drafts before saving. Unrecognized phrases need manual correction, and language coverage will grow from pilot feedback.
- **Accounts and cloud data:** Supabase Auth and Postgres with Row Level Security. The app can show a preview without Supabase configuration; sign-in and cloud saving remain unavailable until configured.

**Cost and fallback plan**

- Rule-based parsing has no per-request AI cost. Typed entry is the fallback for voice recognition issues.
- Supabase free-tier limits may change; we will monitor usage and costs before expanding. If Supabase is unavailable, account and cloud-data features cannot work. There is no offline database or sync fallback today.
- The browser speech service may process audio according to the browser provider's policies; voice support is optional.

## 4. Launch Plan

- **Pilot (first 6 weeks):** Recruit 50 households and 20 shopkeepers through local merchant/community groups, direct outreach, and WhatsApp referrals. Test everyday income, grocery, bill, sales, and supplier-payment entries.
- **Learn:** Ask pilot users to review parsed transactions; measure correction rate, successful saves, weekly return use, and whether monthly summaries are understandable.
- **Expand (months 2–6):** If the pilot shows repeat use and acceptable parsing accuracy, recruit through referrals and nearby merchant groups. A 1,000-user goal is a future target, not existing traction.
- **Later growth:** Add vocabulary and supported languages based on user feedback, then test additional neighborhoods or cities. Defer paid integrations until the core workflow is validated.

*Gharkhata helps families and small businesses understand their money without needing accounting expertise.*