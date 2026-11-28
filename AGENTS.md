# Project decisions

- Build Booking.com search links in `src/lib/booking.ts` so availability and reservation entry points share the property's listing and search parameters.
- Keep Portuguese URLs stable and map English pages to `/en/...` paths through one shared route helper, so language switching preserves the current page.