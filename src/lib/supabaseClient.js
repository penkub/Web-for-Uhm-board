import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://ibuobngxtahodbtyleam.supabase.co"
const supabasePublishableKey = "sb_publishable_xucSCfTEwXlPTVegDeWhag_0wpOwwIr"

export const supabase = createClient(supabaseUrl, supabasePublishableKey)