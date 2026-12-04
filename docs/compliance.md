# Compliance notes

> These are working notes, **not legal advice**. They have to be reviewed by counsel who know children's privacy law in each launch market.

## Why compliance is a launch blocker

The app collects **video and audio of children's faces and voices**, and that is personal data. Children's data is among the most tightly regulated in software, and Apple's Kids Category has rules of its own on top.

## United States: COPPA

- Applies to users under 13.
- **Verifiable Parental Consent (VPC) MUST be obtained before any personal data is collected from a child**, including practice videos.
- The parent MUST be able to review and delete the child's data.
- The VPC method is **[gap]**. Options include a card check, an ID check, a video call or a signed form. A vendor (for example a kids' consent service) or an in-house build has to be chosen. COPPA rule changes since 2025 need checking by counsel.

## European Union: GDPR (children's data, "GDPR-K")

- "GDPR-K" isn't a separate law. It refers to the GDPR's rules for children, in particular Article 8, which requires parental consent for information-society services below the age of digital consent. That age is set by each member state, between 13 and 16.
- A Data Protection Impact Assessment (DPIA) is likely required, because the app processes children's video at scale.
- The planned EU-first trademark filing (see [brand-and-naming.md](brand-and-naming.md)) suggests an EU entity. Its data-protection responsibilities need confirming.

## Apple App Store

Checked against Apple's App Store Review Guidelines on 2026-12-04 (page dated "Last Updated: October 16, 2026"):

- **The source cites "Rule 24.3". No guideline with that number exists.** The relevant guidelines are:
  - **1.3 Kids Category.** Kids Category apps "must not include links out of the app, purchasing opportunities, or other distractions to kids unless reserved for a designated area behind a parental gate." No third-party analytics or advertising, except in narrow cases where no identifying data or IDFA is collected or sent. No personal or device data sent to third parties.
  - **5.1.4 Kids.** Apps must comply with COPPA, the GDPR and similar laws. They must have a privacy policy if they collect photos, videos or other personal information from minors. Apple states that **"the parental gate requirement for the Kid's Category is generally not the same as securing parental consent to collect personal data."** So a math-question gate does **not** satisfy VPC. The app needs both.
  - **2.3.8.** Words like "For Kids" or "For Children" in app metadata are reserved for the Kids Category. The suggested App Store name "Balletopia: Kids Ballet Class" therefore assumes a Kids Category listing.
- **Open question L7:** guideline 1.3 bars sending children's personal data to third parties. Whether contracted ballerinas reviewing child videos count as third parties is for counsel to answer.
- **Parental gate:** it guards the whole of Backstage, all purchases and any external link. The source suggests a randomly generated arithmetic question.
- **Third-party SDKs to review against 1.3:** RevenueCat (subscriptions), the compositing SDK (Banuba or DeepAR), crash reporting and analytics. Each one MUST be checked for what it sends off the device. **[gap]**

## Google Play

**[gap]** The source doesn't mention it. Google Play's Families Policy and Teacher Approved programme have their own rules and need the same review.

## Asia-Pacific

**[gap]** The source names APAC as the fastest-growing market (Japan, South Korea, China, India) but covers only US and EU law. Children's-data rules in each target country have to be mapped before launching there. Examples: China's PIPL and its rules for minors' personal information, Korea's PIPA and India's DPDP Act. Hong Kong also has the naming conflict.

## Data handling (from the source)

- All communication between families and ballerinas stays in a **walled garden**: no external channels and no exchange of contact details.
- Child videos are **encrypted in transit and at rest**.
- The Q&A and annotation workflow is **monitored**. The moderation model is **[gap]**.
- To decide **[gap]**: how long child videos are kept, where they are stored (data residency), reviewer access controls, and background checks on reviewers who see children's videos.

## Checklist before launch

- [ ] Choose a VPC method and implement it
- [ ] Privacy policy that covers children's video
- [ ] DPIA
- [ ] Review every SDK against App Store 1.3 and 5.1.4
- [ ] Parental gate on Backstage, purchases and external links
- [ ] Parent tools for data review and deletion
- [ ] Reviewer vetting and safeguarding policy
- [ ] Data map for each launch market (US, EU, then APAC)
