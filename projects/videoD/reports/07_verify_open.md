# 07_verify_open (checked 12 Dec 2026 via GOV.UK content API / pages)
Note: quotes come from a fetch tool that summarises pages, so treat them as near-verbatim; recheck on the live page before burning into on-screen text. The skilled-worker-visa pages are ~111k chars; only the first 100k were read.

## 1. Skilled Worker English level - VERIFIED
Plain: B2 is the standard now. B1 only for people who already held the visa before 8 Jan 2026 and are extending/updating.
- "You must prove you can read, write, speak and understand English to at least level B2"
- "If you had this visa before 8 January 2026 and you're applying to extend or update it, you need level B1 English."
- "If you're applying to switch from a different visa, you need level B2."
URL: https://www.gov.uk/skilled-worker-visa/knowledge-of-english (API: /api/content/skilled-worker-visa/knowledge-of-english)

## 2. Outside the UK: eVisa only or vignette too? - PARTLY VERIFIED
Plain: GOV.UK says successful Student applicants "get an eVisa". No GOV.UK line found saying a new sticker is issued to outside-UK applicants. Do not claim "no sticker"; say "you get an eVisa" only.
- Student visa: "You'll get an eVisa (a digital record of your identity and immigration status)." https://www.gov.uk/student-visa
- evisa page: "eVisas have replaced physical immigration documents." and "If you have a visa vignette (sticker), it will remain valid until it expires." https://www.gov.uk/evisa
- evisa page has no lines on applying from outside the UK or entry clearance.
- skilled-worker-visa/your-partner-and-children: no vignette mention. Skilled Worker apply page: decision email "will explain what proof of immigration status you'll receive and what to do next" (paraphrase of fetch result). NOT FOUND: a statement that no vignette is issued.

## 3. ID Check app vs appointment - VERIFIED (narrow)
Plain: the app is NOT for everyone. It works with specific chip passports; otherwise you go to a visa application centre. Do not say "anyone can use the app".
- Passport types listed: "your biometric passport from an EU country, Iceland, Liechtenstein, Norway or Switzerland"; BNO visa: biometric BNO / HKSAR (and EEA) passport.
- "You cannot use this app if you are applying to the EU Settlement Scheme." Ukraine scheme: "You can no longer use the 'UK Immigration: ID Check' app". App is only in English.
- Fallback: "book an appointment at a Visa Application Centre (VAC)" or UKVCAS service point.
- Student/Skilled Worker apply pages: ID via the app, or "fingerprints and photo (biometric information) taken at a visa application centre" (outside UK).
URL: https://www.gov.uk/guidance/using-the-uk-immigration-id-check-app
UNVERIFIED: whether Student/Skilled Worker applicants of other nationalities can use the app (the page excerpt lists only the groups above; apply pages say the app is used for the identity document scan). Page may have more text than the tool returned. A web search summary suggested non-EU applicants generally attend an appointment, but that is third-party and unconfirmed.

## 4. Upload documents wording - NOT FOUND as "upload documents"
Plain: GOV.UK does not use that phrase for the main applicant. Safe wording: "prove your identity and provide your documents; you'll be told how."
- Skilled Worker apply: "you'll need to prove your identity and provide your documents." Partner/children page: "You'll also be told how to provide your supporting documents if you need to."
- Student apply: only dependants: "upload them into the online service".
- "main applicant" does not appear on the Student page; it says "you" and "dependants".
URLs: https://www.gov.uk/student-visa/apply , https://www.gov.uk/skilled-worker-visa/apply-from-outside-the-uk

## 5. Working/studying while an in-UK application is pending
- Student visa: NOT FOUND. Page says only "You can stay in the UK until you get your decision." and "You must not travel outside of the UK, Ireland, the Channel Islands or the Isle of Man until you get a decision." (https://www.gov.uk/student-visa). Work/study rules text: "You may be able to work - how much depends on what you're studying and whether you're working in or out of term-time." Nothing on the pending period specifically.
- Skilled Worker (changing job/employer): VERIFIED. "You can continue working in your current job while your new application is being considered" (as long as you apply before your current visa expires); "You should not start your new job until you've got confirmation of your new permission."; "Your application will be withdrawn if you do [travel]." https://www.gov.uk/skilled-worker-visa (switch/update section)
- Section 3C: VERIFIED on GOV.UK guidance (caseworker-facing, not applicant page): "section 3C extends the person's existing leave until the application is decided (or withdrawn)"; "to prevent a person who makes an in-time application to extend their leave from becoming an overstayer"; "A person who has section 3C leave remains subject to the conditions attached to their extant leave"; "a person subject to a condition allowing employment may continue to work as before". Study conditions not explicitly addressed. https://www.gov.uk/government/publications/3c-and-3d-leave/3c-and-3d-leave-accessible
- Plain: do not say "3C" on screen; say "if you apply before your permission ends, you can usually stay while it is decided" and keep to the quoted lines.

## 6. Fraud/scams page - PARTLY FOUND
Plain: only the landing description was readable; no visa-fee or "never ask for money" wording retrieved.
- Description: "What to do if you get an email, telephone call or letter from someone pretending to be the Home Office." Documents cover "the tricks we know about and how you can protect yourself."
- NOT FOUND: any exact line on visa fees/payment/never asking for bank details. The linked guidance doc was not reachable (guessed URLs 404).
URL: https://www.gov.uk/government/publications/frauds-tricks-and-scams
Script-safe line: "Be careful of emails, calls or letters from people pretending to be the Home Office."

## 7. "You will be contacted ..." - VERIFIED
Plain: GOV.UK says you will be contacted within processing times if it will take longer; if past the time and not contacted, contact UKVI.
- "You will be contacted within the current processing times if your application will take longer." (both pages)
- Reasons: "you need to provide further evidence, for example evidence of funds"; "your supporting documents need to be verified"; "you need to attend an interview"; (inside UK page also) "the information in your application is not accurate or requires further consideration".
- "You do not need to contact UKVI to track your application" while within times; UKVI "will not be able to provide information on the status of your application"; past the times with no contact: "you should contact UKVI."
URLs: https://www.gov.uk/guidance/visa-processing-times-applications-outside-the-uk , https://www.gov.uk/guidance/visa-processing-times-applications-inside-the-uk
