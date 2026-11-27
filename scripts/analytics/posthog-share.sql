-- PostHog data warehouse share — applied to the PRODUCTION members database
-- (Neon, database `goh`) on 2026-11-27.
--
-- PostHog connects as `posthog_reader`, which can read ONLY the views in
-- schema `posthog_share`: never the real tables, never contact details.
-- Views run with their owner's rights, so the reader needs no grant on public.*.
-- `user_id` is the Clerk id = PostHog's distinct_id
-- (components/analytics/posthog-provider.tsx calls identify(userId)), so the
-- warehouse table joins to persons.
--
-- ⚠ A Prisma migration that drops, renames or retypes a User / UserCommunity
-- column used below will FAIL ("cannot drop column … other objects depend on
-- it"). Drop or update this view in the same migration.
--
-- The role and its password were created separately (password never stored
-- in the repo). To recreate:
--   CREATE ROLE posthog_reader WITH LOGIN PASSWORD '<generated>';

CREATE SCHEMA IF NOT EXISTS posthog_share;

-- EXCLUDED on purpose: email, phone, names, username, image, bio, city,
-- organisation, position, links, lived experience, age group, pronouns.
CREATE OR REPLACE VIEW posthog_share.members AS
SELECT
  u.id                          AS user_id,
  u.role::text                  AS role,
  u."createdAt"                 AS signed_up_at,
  u."lastLoginAt"               AS last_login_at,
  u."onboardingCompleted"       AS onboarding_completed,
  u."onboardingStep"            AS onboarding_step,
  u."profileCompleteness"       AS profile_completeness,
  u."preferredLanguage"::text   AS language,
  u.country                     AS country,
  u."openToCollaboration"       AS open_to_collaboration,
  u."profileVisibility"::text   AS profile_visibility,
  (SELECT count(*) FROM public."UserCommunity" c WHERE c."userId" = u.id)::int AS communities_joined
FROM public."User" u;

GRANT CONNECT ON DATABASE goh TO posthog_reader;
GRANT USAGE ON SCHEMA posthog_share TO posthog_reader;
GRANT SELECT ON ALL TABLES IN SCHEMA posthog_share TO posthog_reader;
