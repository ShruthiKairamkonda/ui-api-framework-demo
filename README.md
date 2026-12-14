# UI + API Framework Demo
Generic hybrid framework design by Shruthi Kairamkonda — clean-room, public demo targets only, no employer/proprietary code.
## Design principles
- API layer seeds/verifies data; UI layer tests user journeys (fast + stable)
- Shared config, environments, and reporting across layers
- Contract checks at API layer; critical-path E2E at UI layer
- CI gates: smoke on PR, full regression nightly
