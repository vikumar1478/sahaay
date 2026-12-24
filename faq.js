import { createClient } from '@supabase/supabase-js'

const categories = [
  {
    title: 'Track my order',
    match: /track|where is my order|status|order number/i,
    icon: 'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5'
  },
  {
    title: 'Returns & refunds',
    match: /return|refund|exchange/i,
    icon: 'M9 4L3 10l6 6 M3 10h12a5 5 0 010 10h-3'
  },
  {
    title: 'Shipping costs',
    match: /ship|cost|fee|delivery|deliver/i,
    icon: 'M2 17V5h12v12H8 M2 17h2 M14 9h4l4 5v3h-2 M14 17h2 M8 17a2 2 0 11-4 0 2 2 0 014 0 M20 17a2 2 0 11-4 0 2 2 0 014 0'
  }
]

export async function loadFaqs(url, key) {
  if (!url || !key?.startsWith('sb_publishable_')) {
    throw new Error('Set the Supabase project URL and publishable key in .env.local, then restart Sahaay.')
  }
  const client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
  })
  const { data, error } = await client.from('faq_entries')
    .select('id, question, answer')
    .eq('is_published', true)
    .order('question')
  if (error) throw error
  return data.map(row => ({
    title: 'FAQ',
    icon: 'M5 5h14v11H9l-4 4z',
    ...categories.find(category => category.match.test(row.question)),
    ...row
  }))
}

export function findFaq(entries, question) {
  return entries.find(entry => entry.question.toLowerCase() === question.toLowerCase())
    ?? entries.find(entry => entry.match?.test(question))
}
