# Charity Ball page: content provenance

Researched 8 September 2026. Route: `/charity-ball`.

## 2026 event

The organiser's poster and Facebook screenshot supplied by Christian confirm 28 November 2026, doors at 18:00, black tie, £115 per person, cabaret, dinner, raffle, live music, platinum sponsor warm, and beneficiaries Les Amis, Jersey Stroke Support and Sanctuary Trust (poster updated October 2026).

The screenshot's interest form is https://forms.cloud.microsoft/e/Zavp72UYnP. Its destination could not be inspected through the research browser. Links retain the exact supplied URL and are explicitly described as enquiries, with availability/payment to be confirmed by the team. No form is embedded, no personal details are collected by the new page, and no existing security policy is relaxed.

The poster and existing website use charityball@jerseyroundtable.com. The Facebook caption appears to use a different domain, jerseytable.com; the existing website/poster address is retained.

The club's indexed 2026 save-the-date announcement confirms the Royal Jersey Showground venue:
https://www.facebook.com/jerseyroundtable/posts/-save-the-date-the-countdown-begins-for-an-unforgettable-evening-of-elegance-ent/1465807212253997/
Facebook direct retrieval was throttled; venue evidence came from the indexed announcement. The supplied current poster does not specify a venue.

## History and impact

- Bailiwick Express, 17 October 2024: https://www.bailiwickexpress.com/news/why-islanders-should-do-more-joining-jersey-round-table/ — member-written show, local humour, past Top Gun/Shrek/Wizard of Oz/Eurovision themes, dinner, music, and support for smaller local charities. The 2024 caterer, band, guest forecast and table capacity are not presented as 2026 promises.
- Club fundraising update indexed in its own Facebook mentions feed, dated March 2025: https://www.facebook.com/jerseyroundtable/mentions/ — £17,000 donated to four local causes from its November Ball. The page clearly labels this as a previous result, not a 2026 total or lifetime total. A stable direct permalink to the individual donation update was not available; no allocation amounts are inferred.
- Brightly's 2018 announcement: https://brightly.je/rotary-jersey-annual-charity-ball/ — names Brightly, Downs Syndrome Jersey, Autism Jersey and Jersey Women's Refuge as beneficiaries. Its title/body identify Round Table despite the legacy URL containing `rotary`. The past date and beneficiary names are explicitly historic.

No reliable additional Gallery article or cumulative fundraising total was found. No fabricated reviews, sell-out claims, remaining-ticket counts, charity allocations, programme timings or new checkout functionality are included.

## 2026 charity descriptions

- Les Amis: https://www.lesamis.org.je/ — learning disabilities, residential/domiciliary/respite support.
- Jersey Stroke Support: https://www.jerseystroke.org.je/ and https://jerseygiving.je/donate/jersey-stroke-support — survivors/families, post-stroke reviews and awareness.
- Sanctuary Trust: https://www.sanctuarytrust.org.je/ — accommodation and tailored support for men experiencing or at risk of homelessness.

## Photography and implementation

Existing club-owned repository assets are reused: `new-20.jpg` (dance floor/live band) and `ball-showgirls.png` (historic Ball group). Both were visually inspected and are labelled as previous events. Next Image reserves layout dimensions; the hero is prioritised and the secondary image loads lazily. No external image requests, tracking, additional dependencies, authentication changes or database mutations were introduced.

Page-specific styles provide the event's dark/gold treatment. The shared site keeps its existing brand; homepage promotion and navigation, impact and events links expose the new route. The supplied screenshot's art is used as factual input, not republished with phone/Facebook interface chrome.

## December 2026: thank-you page

After the Ball (28 November 2026) the page became a thank-you page. Photos and the highlights reel were supplied by the club (uploaded to the repository as CB26 media) and are served as web-sized copies from `public/assets/photos/cb26/`. The 2026 Ball Show was *Willy Wonka and the Chocolate Factory*, as shown on the show's title screen in those photos. The total raised is not yet published, so the page says it is still being counted.

The 2027 expression-of-interest form stores submissions in the site's database (`ball_interest` table). Only club administrators can see them, in Members' area → Charity Ball interest, where they can mark people as contacted, delete entries and download a spreadsheet. Entries are deleted automatically after two years.

People are named by first name only, at the club's request. The names on the thank-you page (sponsors warm and BWCI, partners and suppliers, raffle prize donors, the Ball Committee, choreographers, 41 Club and Jersey RFC Women) come from the club's 2026 Ball brochure, supplied by the club. The charity descriptions also follow the brochure. The band, Inside Job, was named by the club. The brochure calls the show *Charlie and the Chocolate Factory: Election Special*; the club asked for the title shown on the night, *Willy Wonka and the Chocolate Factory*, to be used.
