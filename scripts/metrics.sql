-- Aggregate counts only. No account names, case answers or submitted evidence.
SELECT 'registered' metric, count(*) total FROM players
UNION ALL SELECT 'demo_learners',count(DISTINCT name) FROM journeys
UNION ALL SELECT 'campaign_learners',count(*) FROM field_profiles
UNION ALL SELECT 'purchasers',count(DISTINCT customer) FROM field_licenses
UNION ALL SELECT 'licensed_accounts',count(DISTINCT name) FROM field_licenses WHERE state='paid' OR (state IN ('active','trialing') AND until>unixepoch()*1000)
UNION ALL SELECT 'active_sessions',count(*) FROM sessions WHERE expires>unixepoch()*1000
UNION ALL SELECT 'review_queue',count(*) FROM field_evidence WHERE verdict IS NULL
UNION ALL SELECT 'unfinished_rounds_idle_7d',count(*) FROM field_profiles p,json_each(p.body,'$.runs') r WHERE p.touched<(unixepoch()-604800)*1000 AND json_extract(r.value,'$.success')>0 AND NOT json_extract(r.value,'$.completed')
UNION ALL SELECT 'campaign_'||e.key,sum(e.value) FROM field_profiles p,json_each(p.body,'$.events') e GROUP BY e.key
UNION ALL SELECT 'billing_'||category,count(*) FROM field_events GROUP BY category;

SELECT game,count(*) demo_saves,
 sum(json_array_length(state,'$.done')) demo_passes,
 sum(CASE WHEN json_array_length(state,'$.done')=15 THEN 1 ELSE 0 END) demo_finishes
 FROM journeys WHERE json_valid(state) GROUP BY game;
