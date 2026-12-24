# Sahaay

To restart from the sahaay folder on this Mac, run

```sh
PATH="$PWD/.node/bin:$PATH" npm run dev -- --host 127.0.0.1
```

Open the local link printed in Terminal. Press Control+C to stop the server.

Click a card or type “How much is shipping?” and press Enter. Start over clears the chat.
Messages stay in the page and disappear on refresh. Use fictional examples only.

Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env.local
using the project URL and publishable key from Supabase Connect.
Restart Vite after saving. Only use a publishable key in the frontend.

Edit FAQs in Supabase Table Editor under public.faq_entries. Publish a row
and refresh Sahaay to show it. Cards and exact questions use the stored
answer. Typed keywords use the first matching category in question order.
Edit keyword patterns in faq.js and colors and layout in style.css.
