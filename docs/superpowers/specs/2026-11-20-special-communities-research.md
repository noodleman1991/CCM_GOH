# Special community pages: research brief (Indigenous communities, Youth, Small farmers & fisher peoples)

Date: 2026-11-20 · Status: research only, no code changed · For: the three pages planned at `/communities/indigenous`, `/communities/youth`, `/communities/smallholder-farmers`

The question: when someone from a smallholder farming or fishing community, an Indigenous community or a youth group lands on "their" page, what should they find and be able to do there? And what should make each page feel like it belongs to that community rather than a re-skinned regional template?

---

## 1. What the hub holds today (evidence)

### 1.1 CCM's own work on these groups

CCM wrote **one research and action agenda for each of these three groups**. They sit alongside the 7 regional agendas and feed the Global Research and Action Agenda (a synthesis of 10 agendas: 7 regions plus these 3 "lived-experience communities"). The hub's agenda page already introduces them as *"Research and Action Agendas created through dialogues with youth, small farmers and fisher people and Indigenous communities [that] aim to target efforts to understand and respond to the unique insights, vulnerabilities and sources of resilience these groups are experiencing in the climate crisis"* (`scripts/migrate-three-pages.mjs`, under the heading "Agendas for populations facing amplified climate mental health impacts").

| Group | CCM agenda (title as published) | How it was made | What it says matters (summarised from the source) |
|---|---|---|---|
| **Small farmers & fisher peoples** | *Research and Action Agenda on Climate Change and Mental Health for Small Farmers and Fisher Peoples* (Zeitz, Lawrance, Newberry Le Vay, Thompson, Newman; Mar 2024) | One 90-minute virtual dialogue, 28 participants (Bangladesh 7, Nigeria 6, USA 5, Canada 3, India 2, plus Afghanistan, Italy, Kenya, Nepal, Philippines); 59% women; co-facilitated with the Conscious Food Systems Alliance (CoFSA); participants paid an honorarium | Distress from livelihood loss, crop/livestock loss, compounding disasters ("worn down by repeatedly having to recover"), food/water insecurity, heat at work, debt; anxiety, depression and suicidality named. Interventions participants raised: **helplines/hotlines, crop insurance, access to mental healthcare, community gardens, rural health workers/para-therapists, peer support, psychoeducation, adaptive/regenerative farming**. Farmers wanted research on **what already works**. 20 research priorities in 3 groups; action asks for NGOs, funders, researchers, policymakers include *"support peer connection amongst small farmers and fisher peoples in different places"*, *"establish networks … to share experiences"* and *"uplift stories"*. Stated limitation: **digital divide** (most small farmers and fishers have limited connectivity; Zoom excluded many). |
| **Youth** | *Youth Research and Action Agenda: Vulnerability and Resilience in the Generation Inheriting the Climate Crisis* (Wright/Force of Nature; Lekwa, Uchendu, Ogbodum/SustyVibes; Onye-Sanya, Olude/The Eco-anxiety Africa Project) plus the **Youth Declaration** | A global virtual dialogue *facilitated by young people* plus two in-person pop-ups in **Port Harcourt, Nigeria and Bangalore, India**; a pre-dialogue survey with 162 responses from 47 countries (median age 23.5) | 63 research themes (top 30 in the summary) across impacts, pathways, benefits of climate action, interventions. Youth-specific: developmental stages, intersectional factors, **taboo and stigma**, climate-aware care (clinical and community), **the role of climate action in youth mental health**. Barriers named: **under-representation, tokenism, power dynamics, clinical language that stigmatises**, lack of intersectionality. Enablers: **co-production, treating young people as lived-experience experts, using existing groups (faith, sport, school, culture) as legitimate psychosocial support**, plain language. Partners include *"those with Indigenous and traditional views of understanding health, healing and trauma"*. |
| **Indigenous communities** | *Our lands, our minds: research and action agenda on Indigenous mental health in a changing climate* (Hill, Yellow Cloud, Faciolince, Zeitz, Upward, Kelliher, Warne, Anchang, Ridzuan, Duncan, Newberry Le Vay, Lawrance; peer-reviewed in *Frontiers in Climate*, 28 Sep 2026) | Oct–Nov 2023: a two-day in-person gathering with ~150 Kichwa community members (Alto Huaja, San Martín, Peruvian Amazon, in Spanish with Kichwa terms); a two-hour online gathering with 25 Kom and Anam community members (Cameroon, Nigeria, Kenya); a 90-minute global virtual dialogue with 36 Indigenous collaborators. An **Indigenous Advisory Group** of six paid advisors co-designed methods and analysis; partners include Center Waman Wasi (Peru) and the Ibanikom climate mental health literacy project (Cameroon). **Collective consent from traditional authorities first**, then individual consent (read aloud; signature or fingerprint). | Climate change, **extractivism, colonial violence and land dispossession** are intertwined; **land, culture, spirituality and mental health are inseparable**; the words "mental health" were rarely used in the Peru dialogue and "anxiety" was questioned as a Western construct. Protective: **cultural continuity, Elder–youth knowledge transfer, community-led adaptation**. Higher-risk: Elders, children, coastal and displaced communities, **land defenders**, widows; youth migration. Action priorities: protect traditional healing and traditional ecological knowledge (TEK) as heritage with **community-controlled archives**; **Elder–youth knowledge exchange and "living repositories" with storytellers**; simpler, multi-year, community-directed funding with Indigenous liaisons; intercultural mental health services, researchers fluent in community languages; culturally responsive policy and an Indigenous health workforce; **land sovereignty and protection of sacred sites**. Guided by Indigenous Data Sovereignty and OCAP (Ownership, Control, Access, Protection); "pace of trust". The authors state the agenda *"does not claim to speak for all Indigenous groups."* |

### 1.2 What is in the CMS (local dev DB, a pulled copy, read-only queries, 2026-11-20)

Production may differ slightly; re-run the counts on prod before planning editorial work.

**Audience tags** (`tags.category = 'audience'`, all published, 9 in total): `elders`, `farmers`, `fisher-people`, `indigenous-communities`, `rural-communities`, `urban-communities`, `vulnerable-populations`, `women`, `youth`.

**Items carrying each audience tag** (published / total):

| Collection (total published) | youth | indigenous-communities | farmers | fisher-people |
|---|---|---|---|---|
| Case studies (26 of 27) | **2** / 2 | **1** / 2 | **3** / 3 | 0 |
| Lived experiences (35) | 0 | 0 | 0 | 0 |
| Research outputs (29 approved) | 0 | 0 | 0 | 0 |
| News posts (4) | 0 | 0 | 0 | 0 |
| Agendas (29) | 0 | 0 | 0 | 0 |
| Events (0 in dev) | — | — | — | — |

- Tagged case studies: *PERSIST: Climate School Educational Intervention on Youth Climate Emotions* and *Climate change and the mental health and wellbeing of children and young people in Western…* (youth); *The Impacts of Climate Change on Mental Health of Tribal Communities in Jharkhand* (indigenous); *Enhancing Access to Community Mental Health Services for Women Smallholder Farmers…*, *Meet Mr. Kolangi Cruz! The Farmer on a Mission…*, *Sustainable Agriculture and Mental Health Resilience: The Moroccan Green Plan…* (farmers).
- There is a **second, overlapping vocabulary**: a `populations` select field on case studies (in use: youth 3, farmers 3, indigenous 2, women 2, displaced 3) that also exists on lived experiences, research outputs and news but is empty there. It adds *"Let us Thrive": Protecting our shared future through youth-led climate action…* (youth) and *Stories of Neighbours and Navigators…* (indigenous).
- **Relevant but untagged** (title or excerpt mentions the group): youth: the solar-powered lighting case study and the Eswatini case study. Farming: *Building Future Resilience… Phoenix* (bushfire), *Mental Health Effects due to the Double burden of COVID-19 and Extreme Heat and Drought…*, and Eswatini.
- **Lived experiences have no tags of any kind.** Each description is boilerplate ("A lived experience video: [Name]'s Lived Experience story – Mental health impacts of climate change – [Country]"). An audience-filtered feed of lived experiences returns nothing until editors watch and tag the 35 videos. Do not guess anyone's identity from their name or country; the storyteller has to be asked.
- **The three agendas are in the hub as 7 agenda records with files attached**: the Youth agenda and its summary, the Youth Declaration, the Indigenous agenda and its summary (**English and Spanish files**), and the Small Farmers & Fisher Peoples agenda and its summary. The same documents are mirrored as research outputs. None carries an audience tag, so the page has to hand-pick them (content-feed "Only the items I pick" or grid-agenda).
- **Members** (dev members DB, 68 users): the `Community` table has only the 7 regional rows (csa 10, oce 11, esea 9, ssa 7, lac 5, nawa 5, enam 3 members). The schema already has `SpecialCommunityName { YOUTH, INDIGENOUS, FARMER_AND_FISHER }`, but **no special-community rows exist**. Profile text mentions: youth 8, Indigenous 0, farming or fishing 0. The `people-widget` block can only filter by region.
- **Naming is inconsistent.** CCM's agenda says "Small Farmers **and Fisher Peoples**". The tags split this into `farmers` and `fisher-people`; `messages/en.json` has both `specialGroups.smallholderFarmers` ("Smallholder Farmers") and `specialCommunities.farmerAndFisher` ("Farmers & Fishers"); Prisma has `FARMER_AND_FISHER`. **Recommendation:** title the page "Small farmers & fisher peoples" (you can keep the `/communities/smallholder-farmers` URL), and have its feeds use both tags.
- **Housekeeping findings:**
  - The original agenda PDFs were hosted on a Supabase storage host that no longer resolves (DNS failure from here, 2026-11-20). These links are still in `scripts/migrate-three-pages.mjs` and appear in search results. Check that no live page links to them; the Payload `agendas_files` copies should be the canonical ones.
  - The full Youth agenda PDF (Spiral copy, about p.38, "The scope of this research agenda, and the need for further research") contains **leftover "Lorem Ipsum" placeholder text**. Check whether the hub's copy has it before featuring the full PDF.

---

## 2. Good practice from outside the hub

**Indigenous**
- **CARE Principles for Indigenous Data Governance** (Collective benefit, Authority to control, Responsibility, Ethics), from the Global Indigenous Data Alliance. These include collective and individual rights to free, prior and informed consent over data collection and use.
- **Local Contexts Traditional Knowledge (TK) and Biocultural (BC) Labels**: 20 TK and 10 BC labels that let communities attach their own access and use protocols to material circulating outside the community. Communities own and govern their labels, and non-Indigenous institutions should apply them only together with the community. Mukurtu CMS (a community-run archive platform) is the reference for culturally governed access.
- CCM's own Indigenous agenda adds OCAP, collective consent before individual consent, paying collaborators, the "pace of trust", and researchers who speak community languages.
- Comparable hubs: **Indigenous Climate Action** (Indigenous-led, guided by knowledge keepers, water protectors and land defenders); **Rising Voices** (NCAR/UCAR, Indigenous and Earth sciences partnership); the **Indigenous Climate Hub** (Canada; tools, resources and a story podcast); CSIRO's **Digital Climate Stories Platform** (Indigenous knowledge). The shared pattern: Indigenous people named as leaders and governors, stories in the community's own voice and format, and resources framed as tools for self-determination, not as outsiders' research.

**Youth**
- **Hickman et al. 2021, *Lancet Planetary Health***: 10,000 people aged 16–25 in 10 countries. About 60% very or extremely worried, about 45% said it affects daily functioning, and distress correlated with feeling betrayed by inadequate government response (a correlation, not proven cause). Takeaway for the page: distress is common and rational, and it is tied to agency and trust, not only to individual pathology.
- **Lundy model of participation** (space, voice, audience, influence): having a voice is not enough; the page must show **who listened and what changed**.
- Comparable: **Force of Nature** (youth-run; "anxiety to agency" workshops, climate cafés; co-author of CCM's youth agenda), **SustyVibes** and **The Eco-anxiety Africa Project** (co-authors; Nigeria-based). The pattern: peer-led spaces, an "emotion → agency" path, and young people as facilitators, not audience.

**Small farmers & fisher peoples**
- **Carleton 2017, PNAS**: growing-season heat above 20 °C is associated with higher suicide rates in India, and crop damage is the suggested pathway. It has been disputed (Das 2017, with Carleton's reply).
- Systematic reviews of farmer mental health: risk factors include financial difficulty, climate variability and drought, pesticide exposure and physical ill-health. There is excess suicide risk among farmers. Intervention evidence is mostly mental-health literacy and peer or paraprofessional support, mostly from the US and Australia. Evidence for low- and middle-income-country smallholders and for crop insurance is thin. This matches CCM's agenda, which asks for research on what already works.
- Comparable: **National Centre for Farmer Health** (Australia; practical wellbeing resources written for farmers, farmer-trained psychologists); **Farm Aid** (US; a farmer hotline with emotional support, referrals, a Spanish line, and a directory of more than 750 farmer-serving organisations). The pattern: lead with **practical, livelihood-first help** (money, disaster recovery, a person to call) and put mental health inside that, not on a separate "therapy" shelf.
- **Safe messaging**: the farmers' page will discuss suicide. Follow the WHO/IASP *Preventing suicide: a resource for media professionals* (2023): no method detail, no "epidemic" sensationalism, foreground recovery and help-seeking, and always show where to get help.

---

## 3. Shared design principles for all three pages

1. **Lead with the community's voice, then the evidence, then the institutions.** Regional pages lead with geography; these pages lead with people.
2. **Every page needs a "here's what you can do here" row above the fold** (support, share, connect, act), not only "read".
3. **Show influence, not just voice**: link to the CCM agenda each community shaped and say what it led to.
4. **Low bandwidth and translation are scope, not polish.** Small farmers and fishers named the digital divide; the Indigenous agenda has a Spanish edition and called for multilingual work. Keep the hero image light, put text before video, and give transcripts for oral stories.
5. **Never fabricate support.** "Find support" content (helplines, services) must come from named partners by country and be reviewed. Until then, link to the hub's existing crisis/support guidance (if any) plus a generic "if you are in immediate danger, contact local emergency services" line.
6. **No hardcoded vocabularies** (standing user rule): feeds filter by CMS audience tags; labels in plain words.

---

## 4. Small farmers & fisher peoples (`/communities/smallholder-farmers`)

**(a) Who lands here and why.** Small farmers, fishers, farmworkers (including migrant and seasonal workers), and their family members, often after a flood, cyclone, drought, freeze or crop loss. Also their organisations (cooperatives, farmworker associations, fisher collectives, CoFSA-type networks), rural and community health workers, extension officers, NGOs, and researchers and funders working at the agriculture–mental health boundary. Many arrive on a phone with patchy data, some in es/fr/ar.

**(b) Top 3 jobs.**
1. **Recognise and support.** Say plainly that stress from losing a harvest, a catch, income or land is real and shared, and point to help, with a person or service to contact where one exists.
2. **Show what works on the ground**: helplines, peer groups, community gardens, trained rural health workers, insurance and recovery support, agroecological practice. These are the solutions participants themselves named.
3. **Connect and be counted**: share an experience, find peers and organisations in other places (an explicit agenda action), and give researchers and funders the priorities farmers and fishers set.

**(c) Section order (existing blocks).**

| # | Block | Content / settings |
|---|---|---|
| 1 | `hero2` | Image-led (fields and shoreline together, not only crops). Headline and intro below. Buttons: "Get support" (anchor to #6) and "Share your experience" (#11). |
| 2 | `split-row` | **"What we heard from farmers and fishers"**: 3–4 plain-language findings from the CCM agenda, with short quotes reproduced **verbatim from the published agenda** and credited "participant, CCM small farmers and fisher peoples dialogue". Link to the agenda. |
| 3 | `timeline-row` (**signature**) | **"The recovery cycle"**: hazard → loss → debt and worry → recovery → the next hazard arrives. Each step shows where support can help (warning and alerts → hotline → insurance and finance advice → peer group → adaptive practice). It turns the agenda's central finding, *being worn down by repeated recovery*, into the page's spine. |
| 4 | `content-feed` | "What's working on the ground": kinds = case studies; audiences = `farmers` + `fisher-people`; fill = automatic with picks (pin Kolangi Cruz and the women smallholder farmers case study); grid. |
| 5 | `community-carousel` (lived experiences) | Farmer and fisher stories, hand-picked **after** editors tag them. Hide until there are at least 3. |
| 6 | `faqs` | **"Getting support"**: what a farmer helpline is; what to do if someone you know is struggling; where to start if you have no mental health service nearby. Safe-messaging compliant. Country-specific services only from verified partners. |
| 7 | `grid-agenda` | The Small Farmers & Fisher Peoples agenda + summary. |
| 8 | `section-header` + `split-row` | "For researchers, funders and organisations": the agenda's research themes condensed (impacts; pathways such as flooding, displacement, livelihood loss, heat, debt, food and water insecurity; interventions such as crop insurance, food sovereignty, rural health workers, hotlines, peer support, regenerative farming, suicide early detection) and the action asks by actor. |
| 9 | `community-members` | Members of the Farmers & Fishers community. Needs the special Community row (see gaps). |
| 10 | `events-calendar` | Field days, dialogues, webinars (needs audience filtering). |
| 11 | `submit-story-banner` | "Tell us what's changing where you farm or fish", with voice note or WhatsApp as an option where possible. |
| 12 | `logo-cloud` | Partner organisations, **only confirmed partners**. |

**(d) Character.**
- *Tone:* practical, plain, dignified and unsentimental. It talks about seasons, harvests, catches, prices and debt before it uses clinical words. It never calls people "victims"; it treats them as skilled producers dealing with a changing climate.
- *Signature gesture:* the **Recovery cycle** (section 3), the page explained in one image.
- *Visual motif:* a seasonal-calendar ring or tide-and-season band; hands, soil, nets and boats; weather glyphs. Earthy palette inside the existing CCM tokens. Show farmers and fishers, men and women (59% of dialogue participants were women).
- *Sensitivities:* WHO/IASP suicide safe-messaging; avoid "farmer suicide crisis" headlines; signpost help every time suicide is mentioned. Include **fishers** explicitly, not as a footnote. Include farmworkers and migrant labourers (named as high-risk). Keep it light enough for low data. Do not suggest the hub provides crisis care.

**(e) Content gaps.** Fisher-people content: **0 tagged items** of any kind. Farmer lived experiences: 0 tagged (35 videos need review). A verified, per-country list of support services. Untagged relevant case studies (Phoenix, COVID/heat/drought, Eswatini) need tagging. No members are assigned to the community. No events. No partner list. Translations of the agenda summary (only English files exist in the hub).

**(f) Draft hero (English).**
> **When the season fails, you shouldn't face it alone**
> Floods, droughts, storms and heat are hitting the people who grow and catch the world's food, and the strain shows up in minds as well as in harvests. Small farmers and fisher peoples from many countries told Connecting Climate Minds what they're living through and what helps. Here you'll find what they said, what's working on the ground, and ways to connect with others who understand.

---

## 5. Youth (`/communities/youth`)

**(a) Who lands here and why.** Young people (CCM's youth survey median age was 23.5; include teenagers and young adults) who feel climate worry, grief or anger and want somewhere to take it. Also young organisers and activists who are burnt out or looking for collaborators, students and early-career researchers, and youth workers, educators and youth-organisation leaders. Many are in Africa and South Asia (the dialogues were in Port Harcourt and Bangalore), not only the Global North.

**(b) Top 3 jobs.**
1. **"Your feelings make sense, here's where to take them"**: validate without pathologising; peer spaces, ways of coping, and when and how to get more help.
2. **Turn feeling into agency**: youth-led projects to join or copy, collaborators, events, and the Youth Declaration as a statement to act on.
3. **Show youth influence**: young people as co-creators of research, with clear routes into research and policy (and evidence that it changed something, per the Lundy model).

**(c) Section order (existing blocks).**

| # | Block | Content / settings |
|---|---|---|
| 1 | `hero1` | Bold type-led hero; headline and intro below. Buttons: "Find your people" (#6) and "Read the Youth Declaration" (#3). |
| 2 | `split-row` ×3, or one `cta-1` group (**signature**) | **"Three doors"**: *I'm feeling it* (coping and peer spaces → #7), *I want to act* (projects and events → #4/#8), *I research or teach this* (agenda and opportunities → #9). The page meets you where you are, from feeling to agency. |
| 3 | `split-content` / `split-row` | **The Youth Declaration**, with a `timeline-row` underneath: **"What happened next"** (where the declaration and the youth agenda were presented or used). This is the *influence* half of voice. Only real, sourced milestones. |
| 4 | `content-feed` | "Youth-led and youth-focused work": case studies, audience = `youth`, automatic with picks (PERSIST, *Let us Thrive*); carousel. |
| 5 | `community-carousel` | Young storytellers' lived-experience videos, picked after tagging. |
| 6 | `people-widget` / `community-members` | Youth community members open to collaboration. |
| 7 | `faqs` | "Is it normal to feel this way?", "Climate anxiety vs. anxiety disorder", "How do I talk about it with family?", "When should I get help?" Plain language, no clinical framing (agenda explicitly asks for this), always with help signposting. |
| 8 | `events-calendar` | Climate cafés, youth dialogues, webinars. |
| 9 | `grid-agenda` | Youth agenda + summary + Youth Declaration. |
| 10 | `submit-story-banner` | "Share what climate change feels like where you are." |

**(d) Character.**
- *Tone:* peer-to-peer, direct, warm, a bit energetic. No "future leaders" clichés, no doom, no talking down. The agenda's barriers become rules: **avoid tokenism, avoid clinical jargon, reflect intersectional and Global South experiences**.
- *Signature gesture:* the **Three doors** entry plus **Declaration → what happened next**.
- *Visual motif:* hand-drawn and collage textures in the existing illustration style; a path or relay motif (the agenda's vision includes young people learning from older generations and being heard by leaders). Use the hub's character illustration slots.
- *Sensitivities:* safeguarding for under-18s (profile visibility, contact protection already in place: keep it). Do not present climate anxiety as illness, but give a clear route to help when distress is high. Represent young people beyond the Global North. Credit youth organisations (Force of Nature, SustyVibes, The Eco-anxiety Africa Project co-wrote the agenda) for their work, not as decoration.

**(e) Content gaps.** Only 2–3 tagged case studies. No tagged lived experiences, news or events. No sourced "what happened next" milestones for the Declaration. No special-community membership (8 dev profiles mention youth). The full Youth agenda PDF has the Lorem Ipsum leftover. No youth-written FAQ copy. Consider a youth editorial or advisory group to own the page; the agenda names tokenism as a barrier, so the page itself should be co-produced.

**(f) Draft hero (English).**
> **It's not "just anxiety". It's a reasonable response, and it can become action**
> Young people around the world helped write Connecting Climate Minds' youth research and action agenda and the Youth Declaration. This is their space: find others who feel what you feel, see what young people are already doing, and help shape the research and decisions that affect your future.

---

## 6. Indigenous communities (`/communities/indigenous`)

**(a) Who lands here and why.** Indigenous community members, leaders, healers, land and water defenders, and Indigenous researchers, health workers and organisations, looking for whether CCM's work reflects them, for allies and funding routes, and for a place to share knowledge on their own terms. Second audience: non-Indigenous researchers, funders, practitioners and policymakers who need to learn **how** to work with Indigenous communities respectfully before they act.

**(b) Top 3 jobs.**
1. **Indigenous voices lead, on their terms**: stories and knowledge shared with consent, attributed to people and communities as they choose, in their own words and formats.
2. **Make the protocols visible**: how CCM handles Indigenous knowledge (consent, governance, CARE, labels), and what anyone must do before reusing it.
3. **Practical routes in both directions**: for Indigenous communities, partnership, funding and connection; for outsiders, the agenda's priorities and "how to work with us" principles (pace of trust, compensation, language, collective consent, land sovereignty).

**(c) Section order (existing blocks).**

| # | Block | Content / settings |
|---|---|---|
| 1 | `hero2` | Image chosen with, and credited to, a community (never stock). Headline and intro below. Buttons: "Hear from communities" (#3) and "How we work" (#2). |
| 2 | `split-row` (**signature, part 1**) | **"Whose voice is this?"**: who governs this page (an Indigenous advisory or editorial group, *if* one exists), how consent works (collective, then individual), and that no single page speaks for all Indigenous Peoples (echoing the agenda's own statement). |
| 3 | `community-carousel` (lived experiences) | Stories **attributed to person and community as they chose**, with a visible consent or provenance line on each (**signature, part 2**). Hand-picked only. |
| 4 | `split-row` | **"Land, culture and mind are one"**: plain-language synthesis of the agenda's findings: land loss, extractivism, cultural continuity as protection, Elder–youth knowledge transfer. Use the communities' framing, not "mental illness". |
| 5 | `content-feed` | Case studies, audience = `indigenous-communities`, picks only (Jharkhand, *Stories of Neighbours and Navigators*) until more consented content exists. |
| 6 | `grid-agenda` | *Our lands, our minds*: full + summary, **English and Spanish** (the Spanish files already exist), plus a link to the peer-reviewed Frontiers article. |
| 7 | `section-header` + `faqs` | **"Working with Indigenous communities"** for researchers, funders and practitioners: CARE principles, free, prior and informed consent, collective consent, paying collaborators, community-language researchers, multi-year community-directed funding, not mapping or sharing sacred or sensitive places, TK/BC labels. |
| 8 | `events-calendar` | Gatherings, dialogues (with community permission to list). |
| 9 | `community-members` | Indigenous community members who choose to be listed (opt-in only). |
| 10 | `logo-cloud` | Partner organisations (e.g. those named in the agenda, **only with their agreement**). |
| 11 | `submit-story-banner` | **"Share on your terms"**: explains consent, attribution choices and the right to withdraw *before* the button. |

*Deliberately left out:* `region-map` and `atlas-embed`. Pin-dropping Indigenous stories risks exposing land, sacred sites and defenders (named as a high-risk group). If a map is ever used, keep it coarse (country or region) and only with the community's agreement.

**(d) Character.**
- *Tone:* relational, respectful, plural and specific: "Indigenous Peoples", named nations and communities where they consent, never "the Indigenous". Strengths and self-determination first, not deficit or "vulnerable" framing. It acknowledges colonial and extractive harm plainly.
- *Signature gesture:* **"Whose voice is this?"** Provenance and consent are visible on the page itself: every story shows who is speaking, for which community, and on what terms. It is the page's opposite of extraction.
- *Visual motif:* land, water and seed; circles and gathering; community-made art with the artist named. **No pan-Indigenous stereotypes** (feathers, dreamcatchers, generic "tribal" patterns) and no unconsented photos.
- *Sensitivities:* free, prior and informed consent and collective consent; attribution as the person chooses (named, community-only, or anonymous); the right to withdraw; TK labels on shared knowledge; protection of land defenders' identities and locations; language (Spanish now; community languages in future; transcripts for oral stories); paying contributors; the page must not position CCM as speaking for Indigenous Peoples.

**(e) Content gaps.** 1 published tagged case study (2 total). **0 tagged lived experiences.** No governance or advisory group named for the page (it should not launch without one, or at least without review by the agenda's Indigenous co-authors or advisory group). No consent or attribution fields on stories (the "provenance line" needs a CMS field). No TK/BC label support. 0 members whose profiles mention Indigenous work. No partner permissions. es/fr/ar copy beyond the Spanish agenda files.

**(f) Draft hero (English).**
> **Our lands, our minds**
> For many Indigenous Peoples, the health of the land, culture, spirit and mind cannot be separated, and climate change, extraction and dispossession affect them all at once. Through dialogues with Indigenous communities and collaborators, Connecting Climate Minds helped shape a research and action agenda grounded in that understanding. This page shares what communities chose to share, and how to work alongside them on their terms.

(The title reuses the agenda's own name, *Our lands, our minds*; confirm with the co-authors that they're happy for it to be used as a page headline.)

---

## 7. Cross-cutting gaps (platform)

1. **Tagging backlog**: tag the 35 lived experiences (with the storyteller's consent for community identity), the 7 agenda records, and the relevant research outputs and news with audience tags. Tag the untagged relevant case studies. Settle on **one** vocabulary (audience tags vs. the `populations` select) so feeds don't miss items.
2. **Filters missing on blocks**: `people-widget` filters only by region; `events-calendar` has no audience filter; `community-members` needs the special `Community` rows (`YOUTH`, `INDIGENOUS`, `FARMER_AND_FISHER` exist in the Prisma enum, 0 rows in dev).
3. **Consent and provenance fields** for Indigenous stories (attribution choice, community or nation, consent date, label), useful hub-wide.
4. **Verified support directory** (per country, partner-sourced) for the farmers' and youth "Get support" sections.
5. **One name**: "Small farmers & fisher peoples" across sidebar, page title, messages and tags.
6. **Housekeeping**: check for dead Supabase PDF links; check the Youth agenda PDF for Lorem Ipsum.

---

## 8. Sources

CCM / hub
- Hub content: `scripts/migrate-three-pages.mjs`, `scripts/translate-agendas.mjs`, `messages/en.json`, `payload/blocks/*.ts`, `prisma/schema.prisma`; local dev DBs `payload_cms` and `ccm_members` (read-only SELECTs, 2026-11-20).
- Small farmers & fisher peoples agenda (Spiral, Imperial): https://spiral.imperial.ac.uk/entities/publication/379ba064-6950-474c-9494-9a2d4b8d114a · PreventionWeb listing: https://www.preventionweb.net/quick/84397
- Youth agenda (Spiral, Imperial): https://spiral.imperial.ac.uk/entities/publication/5a03c7b7-3db0-4b68-8697-3dad2b70f2f7 (handle http://hdl.handle.net/10044/1/115891)
- *Our lands, our minds*, Frontiers in Climate 2026: https://www.frontiersin.org/journals/climate/articles/10.3389/fclim.2026.1724441/full · PreventionWeb: https://www.preventionweb.net/publication/our-lands-our-minds-research-and-action-agenda-indigenous-mental-health-changing
- Global Research and Action Agenda (preprint): https://www.researchsquare.com/article/rs-9003383/v1
- Imperial news on CCM agendas: https://www.imperial.ac.uk/news/254993/climate-change-disproportionately-affects-mental-health/

Indigenous good practice
- CARE Principles: https://en.wikipedia.org/wiki/CARE_Principles_for_Indigenous_Data_Governance · one-pagers: https://www.nnigovernance.arizona.edu/sites/default/files/resources/CARE%2520Principles_One%2520Pagers%2520FINAL_Oct_17_2019.pdf · https://ukdataservice.ac.uk/learning-hub/research-data-management/plan-to-share/care-data-principles/
- Local Contexts labels: https://localcontexts.org/labels/about-the-labels/ · https://localcontexts.org/wp-content/uploads/2023/04/Local-Contexts-Labels.pdf
- Indigenous Climate Action: https://www.indigenousclimateaction.com/about-us · Rising Voices: https://risingvoices.ucar.edu/about · Indigenous Climate Hub podcast: https://nationtalk.ca/story/the-indigenous-climate-hub-launches-new-podcast-series-amplifying-indigenous-voices-on-climate-action · CSIRO Digital Climate Stories: https://www.csiro.au/en/research/indigenous-science/Indigenous-knowledge/Digital-Climate-Stories-Platform

Youth
- Hickman et al. 2021, Lancet Planetary Health: https://pubmed.ncbi.nlm.nih.gov/34895496/
- Lundy model: https://commission.europa.eu/system/files/2022-12/lundy_model_of_participation.pdf · https://eu-for-children.europa.eu/about/lundy-model
- Force of Nature: https://climatepsychologyalliance.org/library/force-of-nature · https://force-of-nature.squarespace.com/educators

Small farmers & fisher peoples
- Carleton 2017, PNAS: https://pmc.ncbi.nlm.nih.gov/articles/PMC5565417 · Berkeley release: https://news.berkeley.edu/2017/07/31/study-climate-change-already-causing-suicides-in-india-as-crops-fail/
- Key risk factors for farmers' mental health (systematic review): https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6926562/
- Suicidal behaviour in farmers (systematic review): https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8296393/
- Farmer mental health interventions (systematic review): https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8751007/
- National Centre for Farmer Health: https://deakin.edu.au/faculty-of-health/research/national-centre-for-farmer-health
- Farm Aid resources and hotline: https://www.farmaid.org/our-work/resources-for-farmers/ · Farmer Resource Network: https://farmaid.org/our-work/farmer-resource-network
- WHO/IASP suicide reporting guidance 2023: https://who.int/publications/i/item/9789240076846
