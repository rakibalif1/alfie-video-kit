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

## House of Lords (researched 12 Dec 2026; Hansard API via curl)
Status: NO Lords debate, regret motion or SLSC report on HC 791 (10 Dec 2026) exists yet (no Hansard hits for it; SLSC reports on earlier Statements HC 259 and HC 584 only cover asylum/other changes). Lords Library and committees.parliament.uk returned 403 to curl (Cloudflare): not checked, so Lords Library briefings and the text of committee letters are UNVERIFIED. But earned settlement itself HAS been discussed in the Lords: 1 statement (2 Nov) and 3 oral Questions (19 Oct, 2 Dec, 9 Dec) plus 10 Dec Question on vets. Mark HC 791 as "not yet scrutinised by the Lords" in any script. Nobody in these debates used the term "Long Residence" (0 hits); the Graduate/Student point was raised only on 9 Dec.
Debate URL form: https://hansard.parliament.uk/lords/<date>/debates/<id>/ (ids below).

### A. 9 Dec 2026, "Students: Right to Remain in the UK" (oral Question on Buckinghamshire New University licence revocation) - id 5DCADAF1-3E69-4C3D-A930-BE93F738A8E9
- KEY QUOTE, Baroness Royall of Blaisdon (Lab): "will the Government further consider the inclusion in earned settlement calculations of transitional arrangements and time spent on student and graduate visas?"
- Reply, Lord Collins of Highbury (Lab, Deputy Leader of the Lords, Home Office minister): "settlement is a privilege, not an automatic right. It should be earned through contribution, integration and compliance rather than simply time spent in the United Kingdom. The student route is designed for study, while the graduate route provides a temporary opportunity to gain work experience. Neither route is intended to provide a direct pathway to permanent settlement." (= official Lords-confirmed line: student/Graduate time will not count.)
- Lord Mohammed of Tinsley (LD): 800 students at the university "will not now be able to progress on to the graduate route"; asked "Does the Minister think it is fair that these students, through no fault of their own ... will now be denied that route?" Collins did not offer transitional arrangements (taskforce, "happy to meet").
- Lord Smith of Ranmoor (Lab): HEPI estimates international students generate "£40.4 billion in net benefit to the UK economy"; asked that immigration policy safeguard universities' ability to compete. Collins: "we are absolutely committed to ensuring that this country welcomes international students."
- Lord Harper (Con): "we welcome genuine international students" but universities should sell quality of education, not "an opportunity for people to come to Britain to work inappropriately". Lord Cameron of Lochiel (Con) backed stripping licences; asked for course-completion data by university (Collins would not commit).
- Baroness Kitching (LD): affected students include nursing placements "At a time of significant nursing shortages". Lord Sahota (Lab) asked the financial impact on universities (answer: Post-16 White Paper, no assessment given).

### B. 2 Nov 2026, "Immigration: Earned Settlement" (Lords repeat of Home Secretary Statement = the government response day) - id 5D3D04DB-0971-4B22-B841-6414AAFAA8C9
- Lord Collins reading Statement: "Settlement confers some of the most valuable rights that this country can offer" and "Until now, settlement rights have come at five years, almost exclusively as a result of time spent in this country."
- Lord Foster of Bath (LD, chairs the Lords Justice and Home Affairs Committee): "one of the greatest concerns about the original proposals ... was around plans to retrospectively change the rules for those already in the country"; asked the Minister to confirm "around half a million people will get settled later than planned"; "Is extending their time retrospectively not a huge broken promise"; on income thresholds: "somebody in London and somebody in Gateshead can be doing exactly the same job, but one can be on a five-year route and one on a 10-year route? Does the Minister really think that is fair?" Also criticised the Life in the UK Test ("what is the height of the London Eye?") and the lack of English teaching; asked government to "go away and think again before the final details are published next month".
- Lord Davies of Gower (Con, front bench): attacked the care-worker concession as "a double standard" ("If the Government believe it is only fair to require settlement to be earned, it should be earned by everyone"); "Being granted indefinite leave to remain is a privilege, not a right." Said only "18%" of consultation respondents were British citizens and "73% of respondents were current visa holders". Wants tougher, not looser, rules.
- Baroness Lister of Burtersett (Lab): welcomed compromises but migrant workers wrote "expressing anxiety, anguish and bitter disappointment at the retrospective measures they consider unfair, having come to this country in good faith only for the goalposts to be moved"; asked why impact assessments will not be published until implementation.
- Lord Bishop of Leicester: "some 500,000 people will take longer to get indefinite leave to remain ... living with uncertainty, in many cases for a very long period: up to 30 years"; asked that the impact assessment cover social cohesion and integration.
- Baroness Bennett (Green): 30-year route for irregular-route refugees; Law Society says it "contravenes the 1951 refugee convention". Baroness Fox of Buckley (non-aff.) asked why the Home Secretary "has backed down".
- Collins on retrospection: "a determination was made that this will come into effect when people apply; that has always been the case, so there is no retrospection."

### C. 2 Dec 2026, "Earned Settlement: Impact on Integration" (oral Question, Lord Rees of Easton) - id 65A9CA24-5B81-4080-A4FA-EB50AEDD5750
- Collins: "We will implement these reforms in phases during 2027 ... further technical detail and a full impact assessment will be published before implementation." (answer to when the impact assessment appears: before implementation, not before the rules are laid.)
- Lord Rees of Easton (Lab): Migration Observatory and IPPR "have raised concerns that the Government's earned settlement policies could undermine some of our efforts at social and economic integration".
- Lord German (LD): families "with children at school, homes and mortgages ... whose lives have been turned upside-down, with the goalposts moved against them once the game has started."
- Collins: "this earned settlement process ... does not backdate. If people want to apply for permanent settlement, the new rules will apply" (Govt line: rules apply at date of application).
- Baroness Hayman (CB): skilled workers (not care workers) in the NHS "cannot understand the differentiation". Lord Anderson of Ipswich (CB): fines/absolute discharge permanently barring settlement "fair?" (Collins: will write). Baroness Lister: refugees lost promised transitional protection "a footnote ... says the opposite".

### D. 10 Dec 2026, "Earned Settlement Route: Veterinary Professionals" - id 345CBF5D-2279-4C56-AA3C-79321E34932F
- Collins: five-year public-service pathway is "specifically designed for health and education roles subject to national pay scales"; vets median ~£51,100 vs £50,271 threshold; others "subject to the standard 10-year pathway". Lord Trees (CB), Lord Smith of Ranmoor, Baroness Finlay (CB: earnings threshold discriminates against part-time women). Shows the Lords are now probing the 10-year default, day of HC 791.

### E. 19 Oct 2026, "Settled Migrants: Economic Contribution to UK" - id F668AA47-C1D1-40B7-A981-8D7A8041259B
- Collins: MAC lifetime fiscal impact "positive £689,000" skilled worker vs "negative £36,000" care. Consultation: "over 200,000 responses". Lord Moraes: Home Office officials confirmed net fiscal benefit of ILR recipients up to year 25.

### F. Committees (found via committees-api.parliament.uk; documents themselves 403, summaries only)
- Lords Justice and Home Affairs Committee, 1st Report "Settlement, Citizenship and Integration", published 23 Jun 2026 (publication 53743). Govt reply from Minister Jo White dated 2 Nov 2026 (pub. 55923); earlier reply from Mike Tapp 17 Jul 2026 (pub. 54395); JHAC letter to the Home Secretary on the consultation response, 3 Dec 2026 (pub. 56178). Content known only from Lord Foster's speech above (retrospection, income-tax-threshold-based reductions, family income, MAC advice ignored).
- Commons Home Affairs Committee 6th Report "Earned Settlement: Examining the Government's proposed reforms" (13 Mar 2026), Government Response 3rd Special Report (4 Dec 2026). Commons, not Lords.
- Lords SLSC: 15th Report (29 Oct 2026) on HC 584; 10th Report (23 Jul 2026) on HC 259 (asylum "single protection interview"; German called it "an excoriating report"). Neither is about settlement. No SLSC report on HC 791 yet (made 10 Dec; expect one in January or later: UNVERIFIED).
- Closest earlier context: no 2025 white-paper Lords debate was retrieved (search covered from 1 May 2025 only for the titles above; not exhaustively checked).

### Use in video (suggested)
- Safe on-screen quotes: Collins 9 Dec ("Neither route is intended to provide a direct pathway to permanent settlement"), Royall question, Foster "huge broken promise", Lister "moved the goalposts", Davies "privilege, not a right". Label each as Hansard, speaker, date. Remind viewers that Lords speeches are NOT law; the Lords normally cannot block immigration rules, they can only note, regret or ask.
