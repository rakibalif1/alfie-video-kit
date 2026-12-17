# 01_facts: GOV.UK facts for Video D
Checked 2026-12-12 via GOV.UK content API / pages. CAVEAT: WebFetch returns quotes through a summariser, so quotes are as relayed, not byte-checked. Amounts change; say "as of December 2026" or avoid numbers in speech. Not checked: Skilled Worker page last 11k characters; Section 3C; TB country list; Graduate page beyond one quote.

## TOP 12 SAFEST LINES (plain spoken English)
1. You need your sponsor paperwork first: a CAS for study, a certificate of sponsorship for work.
2. Student visa: you can apply up to six months before your course if you are outside the UK, and up to three months before if you are already inside.
3. Skilled Worker and Health and Care Worker: you can apply up to three months before your start date.
4. You apply online, and you prove who you are with the ID Check app or by giving fingerprints and a photo at an appointment.
5. Students need money in the bank for at least twenty-eight days in a row.
6. Most applicants also pay an application fee and a health surcharge. Health and Care Worker applicants do not pay the surcharge.
7. Usually a decision comes in about three weeks from outside the UK, and about eight weeks from inside the UK.
8. It can take longer: extra evidence, document checks, an interview, or checks on personal circumstances. You will be contacted if so.
9. Inside the UK, do not travel outside the UK, Ireland, the Channel Islands or the Isle of Man until you get a decision, or your application is withdrawn.
10. Today your permission is an eVisa in your UKVI account. Check the details are correct.
11. Paying for a faster decision may be possible; you are told when you apply.
12. Nobody can promise your visa. Check GOV.UK or a registered adviser.

## 1. BEFORE
**CAS (student)** https://www.gov.uk/student-visa/course : "You need a CAS before you can apply for your visa." Apply "within 6 months of receiving your CAS."
**Certificate of sponsorship** https://www.gov.uk/skilled-worker-visa : "The certificate of sponsorship is an electronic record, not a physical document." "You must apply for your visa within 3 months of getting your certificate of sponsorship." Same wording on https://www.gov.uk/health-care-worker-visa
**Sponsor licence** (Skilled Worker page): employer "can apply for a sponsor licence if they're eligible"; "It usually takes around 8 weeks to process a licence application." (Employer must be approved; fee £611 small / £1,682 medium-large, not needed for script.)
**Student money** https://www.gov.uk/student-visa/money : London "£1,570 per month (for up to 9 months)"; outside London "£1,203 per month (for up to 9 months)"; "You must have this money for at least 28 days in a row."; "The end date of the 28-day period must be within 31 days of the date you apply for your visa."
**Skilled Worker money** (https://www.gov.uk/skilled-worker-visa): "You must have at least £1,270 in your bank account..."; "...money available for at least 28 days in a row." Often waived if sponsor certifies maintenance: UNVERIFIED (not seen in fetched text).
**English** https://www.gov.uk/student-visa/knowledge-of-english : "You'll usually need to prove your knowledge of the English language when you apply." Student B2 degree level and above, B1 below degree (as relayed). Skilled Worker: "at least level B2" (as relayed; check, rules have changed recently, UNVERIFIED current level). HCW: "You usually need to prove your knowledge of the English language when you apply."
**TB test** https://www.gov.uk/tb-test-visa : "You'll need to have a tuberculosis (TB) test if all of the following are true:" coming for 6 months or more, lived in a listed country 6+ months, within the last 6 months. "You must be tested at a clinic that has been approved by the Home Office." Certificate valid 6 months from the chest x-ray. One line: "Some countries need a TB test; check the GOV.UK list."
**Documents** https://www.gov.uk/student-visa/documents-you-must-provide : "a current passport or other valid travel documentation", CAS; maybe proof of funds, ATAS, TB results, parental consent under 18. Work: "a valid passport or other document that shows your identity and nationality"; "your certificate of sponsorship reference number".
**Fees (as of 12 Dec 2026 per GOV.UK pages; amounts as relayed)**: Student £558 outside or inside UK (https://www.gov.uk/student-visa). Skilled Worker outside UK up to 3 yrs £819, over 3 yrs £1,618; inside UK £943 / £1,865 (https://www.gov.uk/skilled-worker-visa). HCW up to 3 yrs £324, over 3 yrs £628, same inside/outside.
**Immigration Health Surcharge** https://www.gov.uk/student-visa : "How much you pay depends on how long your visa lasts." Amounts page (reached via API path healthcare-immigration-application/how-much-pay): "£776 per year for students, their dependants, and those on a Youth Mobility Scheme visa"; "£1,035 per year for all other visa and immigration applications." No effective date shown on the page. Skilled Worker: "usually £1,035 per year". HCW: "You - and your partner or children - will not have to pay the healthcare surcharge."

## 2. WHEN
Student https://www.gov.uk/student-visa : outside UK "The earliest you can apply for a visa is 6 months before you start your course."; inside UK "The earliest you can apply is 3 months before your course starts."
Skilled Worker and HCW: "You can apply for a visa up to 3 months before the day you are due to start work in the UK."

## 3. HOW
https://www.gov.uk/student-visa/apply : "You must apply online for a Student visa." "As part of your application, you'll need to prove your identity." Outside UK: "use the 'UK Immigration: ID Check' app to scan your identity document" or "have your fingerprints and photo (biometric information) taken at a visa application centre." Inside UK: biometrics at a "UK Visa and Citizenship Application Services (UKVCAS) service point". "Most visa application centres offer free appointments within 5 working days." Skilled Worker apply-from-outside page uses the same ID wording. Upload documents: GOV.UK text seen only says dependants inside UK can "upload them into the online service" or have them scanned at UKVCAS; main-applicant wording UNVERIFIED. Which route (app vs appointment) depends on the applicant: UNVERIFIED how app eligibility works.
Tech help: ApplyOnlineE-Support@homeoffice.gov.uk (https://www.gov.uk/contact-ukvi-inside-outside-uk).

## 4. AFTER (decision times)
Student, Skilled Worker, HCW pages: "usually get a decision on your visa within" 3 weeks outside UK, 8 weeks inside UK (Student/Skilled Worker); HCW usually 3 weeks (https://www.gov.uk/health-care-worker-visa : "you'll usually get a decision on your visa within 3 weeks. You'll be contacted if your application will take longer"; dependants 8 weeks, per videoC facts_check).
Processing pages: https://www.gov.uk/guidance/visa-processing-times-applications-outside-the-uk (study, work, visit usually 3 weeks) and https://www.gov.uk/guidance/visa-processing-times-applications-inside-the-uk (most 8 weeks; HCW and Start-up 3 weeks): "All UK processing times are measured against agreed customer service standards." Old URLs /visa-processing-times redirect.
**Priority / super priority** https://www.gov.uk/faster-decision-visa-settlement : priority "£500 in addition to the application fee", most visa decisions within 5 working days; super priority "£1,000 in addition", usually "by the end of the next working day". Inside UK it depends on visa and ID method; Graduate has limited options; "there is a limit on how many people can use it". Student/work pages: "You may be able to pay to get a faster decision - you'll be told if you can when you apply." Prices as relayed; safest to not speak prices.

## 5. LONG WAIT
Outside UK page: "Your visa application may take longer to process if, for example:" the information is inaccurate or needs further consideration; more evidence needed such as proof of funds; supporting documents need verification; an interview is required; further checks on personal circumstances, such as a criminal conviction; high visa demand; technical outage. Inside-UK page lists similar reasons (accuracy, further evidence, interview, personal circumstances, demand, outages). Contact: "You will be contacted within the current processing times if your application will take longer." If past the times and not contacted, contact UKVI.
"A delay is not a refusal": NO official sentence saying this found. Safe paraphrase only: "GOV.UK lists reasons for longer waits, and says you will be contacted." Do not say "not refused" as a GOV.UK quote. videoC facts_check: the phrase "exceptionally complex" is not on GOV.UK.

## 6. WHILE WAITING (inside UK)
https://www.gov.uk/student-visa/apply (and Skilled Worker extend pages): "You must not travel outside of the UK, Ireland, the Channel Islands or the Isle of Man until you get a decision." "Your application will be withdrawn if you do."
Working: https://www.gov.uk/skilled-worker-visa/update-your-visa-if-you-change-job-or-employer : "You can continue working in your current job while your new application is being considered" (as relayed; condition: apply before current visa expires per search summary); do not start the new job until confirmed. Section 3C leave: GOV.UK page not found at my guessed path; NOT verified. Do not say "3C" on screen unless checked. Student working-hours while waiting: UNVERIFIED.
Graduate: https://www.gov.uk/graduate-visa : "You cannot extend your Graduate visa. However, you may be able to switch to a different visa" (Skilled Worker given as example). Care worker switch needs 3 months working for sponsor (videoC facts_check, https://www.gov.uk/health-care-worker-visa).

## 7. DECISION: eVisa
https://www.gov.uk/evisa : "eVisas have replaced physical immigration documents."; "You need a UK Visas and Immigration (UKVI) account to access your eVisa." (free); "If you have a biometric residence card (BRC) you may still be able to use it in some situations."; "If you have a visa vignette (sticker), it will remain valid until it expires."; "You must check that your UK Visas and Immigration (UKVI) account and eVisa details are correct"; "You must travel with a valid passport or travel document that you've added to your UKVI account." Whether people applying from outside UK still get a sticker/vignette today: UNVERIFIED (not stated in relayed text); advise "check your decision email".

## 8. REFUSED / SCAMS
https://www.gov.uk/ask-for-a-visa-administrative-review : in UK "You must apply for an administrative review within 14 days of getting the decision."; outside UK "within 28 days"; "You may be able to appeal against the immigration decision if you're not eligible for an administrative review." (In-UK wording; outside-UK appeal not mentioned.)
Scams https://www.gov.uk/government/publications/frauds-tricks-and-scams/fraud-tricks-and-scams : via search summary only (exact quote not fetched, UNVERIFIED wording): fraudsters posing as agents may offer to speed up a visa and ask for payment to a personal bank account; book appointments only through GOV.UK; visa officers never ask for money in person, by email or phone. Adviser: https://www.gov.uk/find-an-immigration-adviser : "All immigration advisers must be registered with IAA or be a member of an approved professional body." (Immigration Advice Authority, replaces OISC wording.)

## 9. CONTACT https://www.gov.uk/contact-ukvi-inside-outside-uk
Online form, reply by email; email query "£2.74" (follow-ups free); replies usually within 5 days excluding Fri, Sat, Sun and UK bank holidays. Phone +44 (0)300 790 6268, "69 pence per minute plus your standard network charges". "Contact centre staff cannot tell you when you will get your visa decision." Amounts as relayed, as of 12 Dec 2026.
