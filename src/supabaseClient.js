import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://wzmsshdptvsvlikazqxh.supabase.co'
const supabaseKey = 'sb_publishable_0cV79Gy8xiCFqk9Iq9pJVg_aJOtizIJ'

export const supabase = createClient(supabaseUrl, supabaseKey)
