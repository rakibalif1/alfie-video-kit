# Fact-check: earned settlement (10-year rule) and Student / Graduate time. Checked 12 Dec 2026

Method: GOV.UK content API + the PDFs it links (curl, pdftotext); Hansard API. No law-firm pages used (not checked; add only as secondary).
Key sources (S#):
- S1 Govt response "A Fairer Pathway to Settlement" (2 Nov 2026, updated 12 Nov): https://www.gov.uk/government/consultations/earned-settlement/outcome/a-fairer-pathway-to-settlement-government-response-to-the-consultation
- S2 Home Secretary statement 2 Nov 2026: https://www.gov.uk/government/speeches/home-secretary-earned-settlement-statement
- S3 Press release 2 Nov 2026: https://www.gov.uk/government/news/home-secretary-unveils-new-rules-for-migrants-settling-in-the-uk
- S4 Statement of changes HC 791 (10 Dec 2026) + Explanatory Memorandum (EM): https://www.gov.uk/government/publications/statement-of-changes-to-the-immigration-rules-hc-791-10-december-2026
- S5 First-phase Impact Assessment (10 Dec 2026): https://www.gov.uk/government/publications/first-phase-of-the-earned-settlement-framework-impact-assessment
- S6 Hansard, Commons, "Immigration: Earned Settlement", 2 Nov 2026: https://hansard.parliament.uk/commons/2026-11-02/debates/09F388D2-539E-4B0A-ABE2-D3195B14AF0E/ImmigrationEarnedSettlement (read via hansard-api.parliament.uk; text has NO mention of students)
- S7 Graduate visa page: https://www.gov.uk/graduate-visa

## HEADLINE (for the script)
Announced policy: Student and Graduate time will NOT count towards the new settlement clock, and the Long Residence (10-year) route will close. BUT only the Skilled Worker first phase is written into the Immigration Rules (in force 27 Jan 2027). The Student / Graduate / Long Residence part is ANNOUNCED, not yet in rules, no start date (final model "2028" per S5). Do not say "already law".

## 1. Standard qualifying period 5 -> 10 years
- Status: ANNOUNCED 2 Nov 2026; first phase (Skilled Worker only) in HC 791, IN FORCE 27 Jan 2027 (not yet in force today); full framework phased in 2027, "final Earned Settlement model in 2028".
- S1: "the starting point for settlement will move to 10 years, with faster and slower paths available depending on four key principles".
- S4 EM 5.2/5.3/5.14: "the standard qualifying period for settlement will increase from five to ten years" ; "Skilled Workers will normally be on a ten-year pathway to settlement." ; "The Earned Settlement framework will be phased in from 2027 through subsequent changes to the Immigration Rules. These first changes will come into effect on 27 January 2027."
- S5 para 3: "This first phase will increase the standard qualifying period for Skilled Workers from five to ten years ... pending implementation of the final Earned Settlement model in 2028."
- S6 Home Sec (Hansard): "The changes that have been announced will begin to be laid from the December immigration rules. They will be implemented over the course of 2027."
- Applies to: everyone applying for settlement on core routes. NOT general transitional protection: S1 ch.8: "the rules around settlement are determined when a settlement decision is made" ("applications are ordinarily considered under the Immigration Rules in force at the date of settlement decision. Being in the UK does not give someone an automatic right to settle under the rules that existed when they first arrived.")
- Transitional (narrow): care workers and specified health/education workers below RQF6 who entered/switched BEFORE the May 2025 White Paper keep 5 years (care: needs £25,000 earnings from sponsor in preceding 12 months) (S1 ch.8; EM 5.7-5.8). Not for students arriving later. Groups outside the framework keep own paths: BN(O), armed forces, Windrush, British connection (S2, S3).
- One-off 5-year chance for existing Skilled Workers earning at least £50,271 (EM 5.11-5.13): apply within 28 days of completing the 5-year period; or "at any time before that existing permission expires" if permission already runs past 5 years; "refused after 27 January 2027 ... will not be able to apply again".

## 2. Do Student and Graduate time count? Long Residence?
- Status: ANNOUNCED in S1 (final government response, 2 Nov 2026). NOT yet in the Immigration Rules (HC 791 text has no Long Residence or Student/Graduate settlement changes; grep of HC 791 and EM found none). Start date NOT published.
- S1 ch.4: "Under Earned Settlement, the Long Residence route will close. Time spent on temporary routes will no longer build towards settlement simply because an individual subsequently reaches 10 years of lawful residence. Only time spent on specified routes intended to support long-term residence will count towards settlement."
- S1 ch.4 list of routes that will NOT count: "Visit; Student; Global Business Mobility; Temporary Worker Routes; Youth Mobility; Seasonal Worker; Overseas Domestic Worker; Graduate and High Potential Individual; Ukraine Scheme routes...; Leave Outside the Rules".
- S1: "People coming to the UK for study, post-study work or another time-limited purpose should not build up qualifying residence towards permanent settlement simply by spending time on a temporary route."
- Routes that count: core permission (Skilled Worker, Global Talent, Scale Up, Innovator Founder, family partner/parent etc.), high-talent group, Family and Private Life, protection routes (S1 ch.4).
- Today (current rules, S1): Student/Graduate "do not themselves lead directly to settlement. However, lawful time spent on these routes can count towards settlement through the separate 10-year Long Residence route." So: currently they count ONLY via Long Residence, never via the 5-year Skilled Worker route.
- S5 para 271 (10 Dec 2026): "Time spent on Student and Graduate visas does not count towards qualifying time for settlement under the continuous residence route. However, it would count towards qualification under the long residence route. As set out in the government's consultation response, the long residence route will be closed as part of the wider Earned Settlement framework. The impacts of Earned Settlement on Study route arrivals will be captured in future Impact Assessments which consider the implementation of the wider Earned Settlement framework."
- Practical meaning: clock starts on the day you get a core route (e.g. Skilled Worker), not before. S1 on switching between route types: "the qualifying period for the new settlement pathway will start when they move onto it" (said for protection/work-family; same logic for temporary routes).
- UNCONFIRMED: what happens to people mid-way through Long Residence now (e.g. 7 years on Student+Graduate), and the closure date. No transitional wording found. S1 ch.4 fn 12 and refugees section say further detail "in due course"/"before implementation". Say "not yet published".
- Hansard 2 Nov: students/Long Residence not mentioned.

## 3. Faster routes / reductions / extra years
Status: ANNOUNCED (S1 ch.2, 2 Nov 2026); Skilled Worker £50,271 five-year route in HC 791 from 27 Jan 2027.
- S1 ch.2: "three years for the highest economic contributors (earning at least £125,141, in line with the additional rate of income tax); five years for higher earners (earning at least £50,271, in line with higher rate of income tax); and ten years as the default for those making a sustained contribution of £12,571." Thresholds "will move in line with any future changes to those thresholds". (Consultation had £50,270 / £125,140; final uses 71 / 141.)
- "Best years" test: 3-year path = £125,141 in 3 of the last 4 years; 5-year path = £50,271 in 3 of the last 5 years; 10-year path = £12,571 in 5 of the last 7 years.
- Also 5 years: eligible public service occupations (doctors, nurses, teachers; RQF 6+ in HC 791) (S2, S3, EM 5.5). 3 years also for "highest talent schemes" (S2). Press release uses "more than £50,271".
- Volunteering will NOT shorten the period (S1: "The Government will therefore not use volunteering to reduce settlement periods").
- Extra years: immigration breach -> longer (S2: "settlement pushed back to 20 years"; S3 "at least 20 years"). Public funds: S1 ch.2 "expected not to have accessed specified public funds during the five years immediately before applying... if they continue to access public funds, they will have to complete 20 years". Refugees: 20 yrs, +10 for small boat (not student-relevant).
- CONFLICT: S2 (statement) says benefits claimants "must have had 5 continuous years without falling on the state before they make their application"; S1 says no public funds in the last 5 years OR 20 years. Final detail of which benefits count "will be set out before implementation". Consultation (Nov 2025) idea of +5/+10 years was replaced by 20.

## 4. Other conditions (all pathways, cannot be offset)
Status: ANNOUNCED (S1); only Skilled Worker pieces in force 27 Jan 2027.
- S1 summary: "good character and suitability"; "must not have any outstanding Government debt"; "strong English language ability"; "passed the Life in the UK test"; "sustained contribution".
- English: "B2 will be the standard English-language requirement for settlement" (currently B1); exemptions: under-18s, 65+, medical. C1 gives no reduction. S3: "equivalent to A-Level English as a foreign language".
- Contribution: "£12,571 a year for at least three years" (S1) = personal-allowance level; students working part time can reach it later. CONFLICT/WORDING: S2 says "failure to have made 3 years of national insurance contributions"; S3 "a record of sustained National Insurance contributions"; S1 uses EARNINGS of £12,571 (5 of the 7 years before applying on the 10-year path). Use wording "sustained earnings / NI record" until detailed rules published. Exemptions for under-18, 65+, disability.
- Criminality: S3 "a spotless criminal record (up from the current threshold of a 12-month suspended sentence)".
- Life in the UK test: confirm still required (S1 lists it; test being reviewed).

## 5. Graduate visa 18 months from 1 Jan 2027
Status: IN FORCE rule/announced and already on GOV.UK page (S7, updated page): "A Graduate visa lasts for: 2 years if you apply on or before 31 December 2026; 18 months if you apply on or after 1 January 2027. If you have a PhD or other doctoral qualification, it will last for 3 years." Cannot extend; "you may be able to switch to a different visa, for example a Skilled Worker visa." HC 791 (10 Dec) is about Skilled Worker changes; 1 Jan 2027 date there relates to CoS changes, not Graduate (not checked in detail). Graduate time does not count towards settlement (S1).

## 6. What a student should do now (legal options only, plain language)
- Do NOT plan on Student + Graduate years counting; plan from the day you move onto a route that counts.
- Realistic route: switch from Graduate/Student to a work route (Skilled Worker etc.) as early as possible; the 10-year (or 5 if earning £50,271+ / public service) clock starts at that grant. Check sponsor, SOC code and current salary threshold on GOV.UK (not verified here).
- Build the file now: English at B2 (SELT or degree route check), pass Life in the UK test later, keep earnings above £12,571, keep tax/NI records, avoid public funds, never overstay or breach conditions, pay NHS/immigration debts.
- Do not rely on "I will get 10 years Long Residence"; closure announced, details/transition not published.
- Check GOV.UK for the dated rules; get regulated advice (OISC adviser / solicitor / university international advice team). Not legal advice.
- Existing Skilled Workers: note 28-day / 27 Jan 2027 one-off rules (section 1).

## Flags
- Unconfirmed: Long Residence closure date; transition for students already partway; exact NI test wording; which benefits count; Life in the UK test details; Student/Graduate impact assessment (promised "future").
- HC 791 is a first phase only; do not describe the whole policy as "in force".
- Law-firm secondary check not done.
