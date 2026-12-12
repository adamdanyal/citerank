-- The free report's form asks for a website and an e-mail only. The request
-- table was made for the long form, which also took a name, a job title, a
-- LinkedIn link and a company size, and had the person confirm the website
-- was their employer's. Those are now left empty, and any address may ask
-- about any website, so that confirmation is no longer a rule.
--
-- Safe to run more than once.

alter table public.report_card_requests
  alter column first_name drop not null,
  alter column last_name drop not null,
  alter column title drop not null,
  alter column linkedin_url drop not null,
  alter column company_size drop not null;

alter table public.report_card_requests
  drop constraint if exists report_card_requests_consent_own_site_check;
