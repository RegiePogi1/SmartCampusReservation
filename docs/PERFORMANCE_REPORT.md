# Performance report

No performance dataset or benchmark was run because PostgreSQL was unavailable. `npm run seed:performance -w server` can populate 500 resources and 10,000 reservations, but only when `PERFORMANCE_SEED=true` and `DATABASE_URL` exactly matches `DATABASE_TEST_URL`. The PDF targets search and availability under 2 seconds; reservation creation under 3 seconds. No median, p95, or maximum values are claimed. Indexes exist on resource filters, reservation lookups, and occupancy; benchmark them before demonstration.
