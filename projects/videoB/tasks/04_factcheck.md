# Task 04_factcheck (no browser; use curl). Verify the facts in Video B against live GOV.UK pages as of today.
Use `curl -s https://www.gov.uk/api/content/<path>` (JSON; text in details.body or details.parts[].body) - strip HTML with python.
Facts (script lines in shared/lines.txt):
1. Student visa term-time work: up to 20 h/week degree level, 10 h below degree level; full-time in official vacations; banned: self-employment, professional sportsperson, entertainer, permanent full-time vacancy. Pages: guidance/immigration-rules/immigration-rules-appendix-student (search "20 hours"), student-visa (parts "work").
2. National Minimum Wage from 1 April 2026: 21+ £12.71, 18-20 £10.85, under 18 £8.00, apprentice £8.00. Page: national-minimum-wage-rates.
3. Share code for right to work starts with W, valid 90 days; employer checks before work starts. Pages: prove-right-to-work, view-prove-immigration-status.
4. You can start work before you have an NI number if you can prove right to work. Page: apply-national-insurance-number.
5. Payslip must show gross pay, deductions, net pay (tax code). Pages: payslips, guidance/starter-checklist-for-paye.
6. Graduate visa: 2 years if applied on/before 31 Dec 2026, 18 months from 1 Jan 2027, PhD 3 years, cannot be extended, apply from inside UK. Page: graduate-visa.
7. Basic DBS check costs £21.50. Page: request-copy-criminal-record.
8. Report phishing: emails report@phishing.gov.uk, texts 7726. Page: report-suspicious-emails-websites-phishing.
9. CV: National Careers Service advice to leave out age/date of birth/marital status/nationality (nationalcareers.service.gov.uk/careers-advice/cv-sections - plain curl the HTML).
Output $V/reports/facts_check.md: one row per fact: CONFIRMED / CHANGED (give new wording + quote) / UNVERIFIED, the URL, and a short quote. Reply in 3 lines.
