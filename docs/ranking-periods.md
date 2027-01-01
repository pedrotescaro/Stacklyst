# Ranking by period

The daily, weekly (Monday to Sunday) and monthly periods use the America/Sao_Paulo calendar. The API keeps the all-time query when `period` is omitted.

Gains and reversals are written in the same transaction as the XP, in daily buckets `server-xp:YYYY-MM-DD:GLOBAL` and, when applicable, per language in MobileState. Exercises first completed with recorded XP before 2026-10-28 15:42 UTC are recovered from the submissions. Other earlier activities have no complete history over time. Accumulated totals are neither redistributed nor migrated. Reversals affect the day on which they happened; negative balances do not appear as awarded participants.

The buckets belong exclusively to the server: the state API allows only preference and draft keys; the table has RLS with no client write policy. New sources of XP must use recordPeriodXp inside the reward's transaction.
