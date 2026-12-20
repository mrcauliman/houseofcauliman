# Swedish in-house review — 20 December 2026

This is an in-house technical/linguistic review of the 243 Swedish packet rows. It is not native-speaker approval. `sv` remains `unapproved`. The original pending package `sv.csv` was left unchanged, with blank native-review decisions.

## Counts

- IN_HOUSE_OK: 216
- IN_HOUSE_REVISED: 17
- FLAGGED_VERIFY: 10
- Total: 243

## IN_HOUSE_REVISED

### `are-read-only-learning-material-with.acd12af2`

- Page/context: Builders hub | /xrpl/builders/ | Three environments that must not be confused | Wallet recovery and seed
- English: {s1} are read-only learning material with fictional examples and local quiz feedback. {s2} is a separate ledger for later implementation rehearsal; its test assets do not pay Mainnet bills. {s3} carries real assets and consequences. Devnet can include experimental changes; success there does not establish Mainnet availability. Do not reuse real secrets in experiments. Check {s4} and the actual target amendment status before implementation.
- Before: {s1} är läsbart läromaterial med fiktiva exempel och lokal quizåterkoppling. {s2} är en separat ledger för senare implementationsövning; dess testtillgångar betalar inte Mainnet-räkningar. {s3} bär verkliga tillgångar och konsekvenser. Devnet kan innehålla experimentella ändringar; framgång där bevisar inte tillgänglighet på Mainnet. Återanvänd inte verkliga hemligheter i experiment. Kontrollera {s4} och den faktiska amendment-statusen i målnätverket före implementation.
- After: {s1} är skrivskyddat läromaterial med fiktiva exempel och lokal quizåterkoppling. {s2} är en separat ledger för senare implementationsövning; dess testtillgångar betalar inte Mainnet-räkningar. {s3} bär verkliga tillgångar och konsekvenser. Devnet kan innehålla experimentella ändringar; framgång där bevisar inte tillgänglighet på Mainnet. Återanvänd inte verkliga hemligheter i experiment. Kontrollera {s4} och den faktiska amendment-statusen i målnätverket före implementation.
- Notes: “Read-only” was rendered as “läsbart” (readable). Corrected to “skrivskyddat”.

### `create-a-failure-table-with-input-ex.2a93267d`

- Page/context: Project launch | /xrpl/builders/project-launch-basics.html | Hold a tabletop launch review | Wallet recovery and seed
- English: Create a failure table with input, expected user message, stored state and recovery. Include rejection, wrong signer/network/asset/recipient, insufficient delivery, request expiry, network outage, duplicate callback, restart and stale data. For each, state what must never happen: no false receipt, duplicate entitlement or silent second payment.
- Before: Skapa en feltabell med indata, förväntat användarmeddelande, lagrat tillstånd och återställning. Ta med avvisning, fel signerare/nätverk/tillgång/mottagare, otillräcklig leverans, utgången begäran, nätverksavbrott, duplicerad callback, omstart och inaktuell data. För varje, ange vad som aldrig får hända: inget falskt kvitto, ingen dubbel rättighet och ingen tyst andra betalning.
- After: Skapa en feltabell med indata, förväntat användarmeddelande, lagrat tillstånd och återställning. Ta med avvisning, fel signerare/nätverk/tillgång/mottagare, otillräcklig leverans, utgången begäran, nätverksavbrott, duplicerad callback, omstart och inaktuell data. Ange för varje fall vad som aldrig får hända: inget falskt kvitto, ingen dubbel rättighet och ingen tyst andra betalning.
- Notes: Awkward calque “För varje, ange”. Rewritten as “Ange för varje fall”.

### `draw-a-box-for-each-account-from-les.ad557ea8`

- Page/context: Issuer control | /xrpl/builders/issuer-control.html | Map who can act for the club | Wallet recovery and seed
- English: Draw a box for each account from lesson 1. Under each, list enabled master signing, regular key and signer-list route separately. Add unknown if the public record does not answer a question; do not request anyone secret to complete the map.
- Before: Rita en ruta för varje konto från lektion 1. Under varje, lista aktiverad mastersignering, regular key och signer-list-väg separat. Lägg till okänt om den publika posten inte besvarar en fråga; be inte om någons hemlighet för att slutföra kartan.
- After: Rita en ruta för varje konto från lektion 1. Under var och en, lista aktiverad mastersignering, regular key och signer-list-väg separat. Lägg till okänt om den publika posten inte besvarar en fråga; be inte om någons hemlighet för att slutföra kartan.
- Notes: Awkward “Under varje, lista”. Rewritten as “Under var och en, lista”.

### `prove-mismatched-payments-cannot-unl.c94250d1`

- Page/context: Project launch | /xrpl/builders/project-launch-basics.html | Work through this example | Wallet recovery and seed
- English: Prove mismatched payments cannot unlock access, duplicates cannot double-credit, expiry and network outages recover, and records survive restart. Review the exact release diff, account authority and fee disclosures; rehearse backup/restore and rollback; assign support and monitoring. One happy-path payment is not full acceptance.
- Before: Bevisa att felmatchade betalningar inte kan låsa upp åtkomst, att dubbletter inte kan kreditera två gånger, att utgång och nätverksavbrott återhämtar sig, och att poster överlever omstart. Granska den exakta release-diffen, kontobehörighet och avgiftsredovisning; öva säkerhetskopiering/återställning och rollback; tilldela support och övervakning. En betalning på den lyckliga vägen är inte full acceptans.
- After: Bevisa att felmatchade betalningar inte kan låsa upp åtkomst, att dubbletter inte kan kreditera två gånger, att utgång och nätverksavbrott återhämtar sig, och att poster överlever omstart. Granska den exakta release-diffen, kontobehörighet och avgiftsredovisning; öva säkerhetskopiering/återställning och rollback; tilldela support och övervakning. En betalning på den lyckade huvudvägen är inte full acceptans.
- Notes: “happy-path” calque “lyckliga vägen” rewritten as “lyckade huvudvägen”.

### `start-here-be-able-to-distinguish-a.8a3a6b4c`

- Page/context: Create a token | /xrpl/builders/create-token.html | Before you start | Wallet recovery and seed
- English: Start here. Be able to distinguish a public account address from a private signing secret. If that is unfamiliar, read Wallet Basics first. You need only a notebook; no account, funds or coding tools.
- Before: Börja här. Kunna skilja en publik kontoadress från en privat signeringshemlighet. Om det är obekant, läs Wallet Basics först. Du behöver bara ett anteckningsblock; inget konto, inga medel och inga kodverktyg.
- After: Börja här. Du ska kunna skilja en publik kontoadress från en privat signeringshemlighet. Om det är obekant, läs Wallet Basics först. Du behöver bara ett anteckningsblock; inget konto, inga medel och inga kodverktyg.
- Notes: Sentence fragment “Kunna skilja” completed as “Du ska kunna skilja”.

### `your-seed-isn-t-a-password-there-s-n.3a1be27d`

- Page/context: Wallets | /xrpl/wallet-basics.html | Seeds, keys, and signatures | Wallet recovery and seed
- English: Your seed isn’t a password. There’s no reset desk behind the ledger.
- Before: Din seed är inte ett lösenord. Det finns ingen återställningsdisk bakom ledger.
- After: Din seed är inte ett lösenord. Det finns ingen återställningstjänst bakom ledger.
- Notes: “reset desk” calque “återställningsdisk” rewritten as “återställningstjänst”.

### `bind-the-request-identifier-to-o-17.c97a7290`

- Page/context: Xaman flows | /xrpl/builders/xaman-flows.html | Walk a pretend booking through every state | Signing
- English: Bind the request identifier to O-17 on the backend. On notification, fetch the payload result and compare it with that record. Confirm the expected signer and network. For SignIn verify the bound proof and session; there is no payment transaction to pretend was received.
- Before: Bind begärans identifierare till O-17 i backend. Vid avisering, hämta payload-resultatet och jämför det med den posten. Bekräfta den förväntade signeraren och nätverket. För SignIn, verifiera det bundna beviset och sessionen; det finns ingen betalningstransaktion att låtsas ha tagits emot.
- After: Bind begärans identifierare till O-17 i backend. Vid avisering, hämta payload-resultatet och jämför det med den posten. Bekräfta den förväntade signeraren och nätverket. För SignIn, verifiera det bundna beviset och sessionen; det finns ingen betalningstransaktion som man kan låtsas ha mottagit.
- Notes: Awkward “att låtsas ha tagits emot” rewritten as “som man kan låtsas ha mottagit”.

### `for-the-signer-list-route-calculate.3ed3575f`

- Page/context: Issuer control | /xrpl/builders/issuer-control.html | Map who can act for the club | Signing
- English: For the signer-list route, calculate that any two weight-one signers reach quorum two, while one does not. Now circle the regular-key route: it is an alternative signing route. A two-person signer list does not force two-person control over every transaction while a separate single-key route remains.
- Before: För signer-list-vägen, räkna ut att vilka två signerare med vikt ett som helst når quorum två, medan en inte gör det. Ringa nu in regular-key-vägen: den är en alternativ signeringsväg. En signer list med två personer tvingar inte fram tvåpersonerskontroll över varje transaktion medan en separat envägsnyckel finns kvar.
- After: För signer-list-vägen, räkna ut att vilka två signerare med vikt ett som helst når quorum två, medan en inte gör det. Ring nu in regular-key-vägen: den är en alternativ signeringsväg. En signer list med två personer tvingar inte fram tvåpersonerskontroll över varje transaktion medan en separat väg med en enda nyckel finns kvar.
- Notes: Imperative error “Ringa nu in” corrected to “Ring nu in”. “envägsnyckel” clarified as “väg med en enda nyckel”.

### `a-trustline-tells-xrpl-that-your-acc.0ac7c82b`

- Page/context: Definitions | /xrpl/definitions.html | What’s a trustline? | Trust lines
- English: A trustline tells XRPL that your account is willing to hold an issued asset connected to a specific issuer. It can include a limit and other settings. $XRP doesn’t use trustlines because it’s native to the ledger.
- Before: En trustline talar om för XRPL att ditt konto är villigt att hålla en emitterad tillgång kopplad till en specifik emittent. Den kan innehålla en limit och andra inställningar. $XRP använder inte trustlines eftersom det är native till ledger.
- After: En trustline talar om för XRPL att ditt konto är villigt att hålla en emitterad tillgång kopplad till en specifik emittent. Den kan innehålla en limit och andra inställningar. $XRP använder inte trustlines eftersom det är ledgerns native-tillgång.
- Notes: Awkward “native till ledger” rewritten as “ledgerns native-tillgång”.

### `issuers-of-trust-line-tokens-and-mpt.791ea505`

- Page/context: Lending Protocol | /xrpl/lending-protocol.html | Default cover calculator | Trust lines
- English: Issuers of trust line tokens and MPTs can claw back first-loss capital, but only down to the minimum the broker must keep. They can also freeze accounts. A frozen borrower can’t make payments but still owes them.
- Before: Emittenter av trust line-tokens och MPT:er kan clawbacka first-loss-kapital, men bara ned till det minimum som brokern måste behålla. De kan också frysa konton. En fryst låntagare kan inte göra betalningar men är fortfarande skyldig dem.
- After: Emittenter av trust line-tokens och MPT:er kan återta first-loss-kapital genom clawback, men bara ned till det minimum som brokern måste behålla. De kan också frysa konton. En fryst låntagare kan inte göra betalningar men är fortfarande skyldig dem.
- Notes: Invented verb “clawbacka” replaced with “återta … genom clawback”. Remaining native-nuance note: Loan-default wording “fryst låntagare” / payment obligation is technically aligned with English, but native finance phrasing for a frozen borrower who still owes payments should be confirmed.

### `a-sale-normally-uses-an-nft-offer-an.ae15a8df`

- Page/context: NFT basics | /xrpl/builders/nft-basics.html | Follow the offer lifecycle | Reserves and fees
- English: A sale normally uses an NFT offer and its acceptance. Creating an offer is not completed payment or delivery. Before acceptance, review the exact NFT, payment asset, amount, destination restriction, expiration and issuer transfer fee. NFT transfer fees use units of 0.001%; for example 1,000 represents 1%, not 1,000 XRP. Applicability depends on the transfer. Confirm the validated outcome and ownership afterward.
- Before: En försäljning använder normalt ett NFT-erbjudande och dess accept. Att skapa ett erbjudande är inte slutförd betalning eller leverans. Innan accept, granska den exakta NFT:n, betalningstillgången, beloppet, destinationsbegränsningen, utgången och emittentens överföringsavgift. NFT-överföringsavgifter använder enheter om 0,001 %; till exempel står 1 000 för 1 %, inte 1 000 XRP. Om de gäller beror på överföringen. Bekräfta därefter det validerade utfallet och ägandet.
- After: En försäljning använder normalt ett NFT-erbjudande och dess godkännande. Att skapa ett erbjudande är inte en slutförd betalning eller leverans. Innan godkännande, granska den exakta NFT:n, betalningstillgången, beloppet, destinationsbegränsningen, utgången och emittentens överföringsavgift. NFT-överföringsavgifter använder enheter om 0,001 %; till exempel står 1 000 för 1 %, inte 1 000 XRP. Om de gäller beror på överföringen. Bekräfta därefter det validerade utfallet och ägandet.
- Notes: “accept” as a Swedish noun and missing article before “slutförd betalning” corrected.

### `our-fictional-neighborhood-club-want.30fb4b14`

- Page/context: Create a token | /xrpl/builders/create-token.html | Build the club-credit specification | Reserves and fees
- English: Our fictional neighborhood club wants members to reserve workshop seats with credits. Carry this same project through the course. Labels such as Issuer A are paper labels, not usable addresses. The point is to find missing decisions before anyone creates an asset.
- Before: Vår fiktiva grannskapsklubb vill att medlemmar reserverar verkstadsplatser med krediter. För det här samma projektet genom kursen. Etiketter som Issuer A är pappersetiketter, inte användbara adresser. Poängen är att hitta saknade beslut innan någon skapar en tillgång.
- After: Vår fiktiva grannskapsklubb vill att medlemmar reserverar verkstadsplatser med krediter. Ta med samma projekt genom kursen. Etiketter som Issuer A är pappersetiketter, inte användbara adresser. Poängen är att hitta saknade beslut innan någon skapar en tillgång.
- Notes: Ungrammatical “För det här samma projektet”. Corrected to “Ta med samma projekt genom kursen.”

### `plan-reserve-inspection-separately-f.62e08c92`

- Page/context: Trust lines lesson | /xrpl/builders/trust-lines.html | Read a member account before changing anything | Reserves and fees
- English: Plan reserve inspection separately from the token quantity. Obtain the network current base/incremental reserves and the account relevant owner objects when implementing a real tool. Do not multiply every visible token balance by one fixed XRP charge: trust-line and other object rules have exceptions.
- Before: Planera reservgranskning separat från tokenmängden. Hämta nätverkets aktuella bas-/stegvisa reserver och kontots relevanta ägarobjekt när du implementerar ett verkligt verktyg. Multiplicera inte varje synligt tokensaldo med en fast XRP-avgift: regler för trust lines och andra objekt har undantag.
- After: Planera reservgranskning separat från tokenmängden. Hämta nätverkets aktuella bas-/stegvisa reserver och kontots relevanta ägarobjekt när du implementerar ett verkligt verktyg. Multiplicera inte varje synligt tokensaldo med ett fast XRP-belopp: regler för trust lines och andra objekt har undantag.
- Notes: English “fixed XRP charge” is a reserve charge, not a fee. “XRP-avgift” corrected to “XRP-belopp”.

### `creation-does-not-create-buyers-a-ma.30fb7d14`

- Page/context: Create a token | /xrpl/builders/create-token.html | A token exists but nobody can sell it | Other security and finance
- English: Creation does not create buyers, a market price or redemption funds. Inspect actual market depth and published redemption terms; never describe an unsupported price as guaranteed value.
- Before: Skapande skapar inte köpare, ett marknadspris eller inlösenmedel. Granska faktiskt marknadsdjup och publicerade inlösenvillkor; beskriv aldrig ett ostött pris som garanterat värde.
- After: Skapande skapar inte köpare, ett marknadspris eller inlösenmedel. Granska faktiskt marknadsdjup och publicerade inlösenvillkor; beskriv aldrig ett pris utan stöd som garanterat värde.
- Notes: “ostött pris” is unclear. Rewritten as “ett pris utan stöd”.

### `in-a-read-only-explorer-account-view.b057c38f`

- Page/context: Trust lines lesson | /xrpl/builders/trust-lines.html | Optional: connect the worksheet to a public record | Other security and finance
- English: In a read-only explorer account view, open the issued balances or trust-line section. Locate the precise currency and peer issuer, then compare balance, limit and any shown freeze/authorization/ripple fields. Identify whose perspective is displayed. If a field is missing from the interface, write not shown rather than assuming disabled. Your learning worksheet can stay fictional if no suitable record is available.
- Before: I en skrivskyddad explorer-kontovy, öppna avsnittet för emitterade saldon eller trust lines. Hitta den exakta valutan och motparts-emittenten, jämför sedan saldo, limit och eventuella visade freeze-/auktoriserings-/ripple-fält. Identifiera vems perspektiv som visas. Om ett fält saknas i gränssnittet, skriv inte visat i stället för att anta att det är avstängt. Ditt lärarbetsblad kan förbli fiktivt om ingen lämplig post finns.
- After: I en skrivskyddad explorer-kontovy, öppna avsnittet för emitterade saldon eller trust lines. Hitta den exakta valutan och motparts-emittenten, jämför sedan saldo, limit och eventuella visade freeze-/auktoriserings-/ripple-fält. Identifiera vems perspektiv som visas. Om ett fält saknas i gränssnittet, skriv inte visat i stället för att anta att det är avstängt. Ditt övningsarbetsblad kan förbli fiktivt om ingen lämplig post finns.
- Notes: “lärarbetsblad” means teacher worksheet. Corrected to “övningsarbetsblad” for learning worksheet.

### `write-a-departure-plan-resolve-the-h.e40c2a02`

- Page/context: Trust lines lesson | /xrpl/builders/trust-lines.html | Read a member account before changing anything | Other security and finance
- English: Write a departure plan: resolve the held balance through a deliberate redemption or transfer decision, then inspect non-default line settings on both sides. Setting the limit to zero alone is not proof the line disappeared. There can still be a balance or other state keeping it present.
- Before: Skriv en avvecklingsplan: lös det hållna saldot genom ett medvetet inlösen- eller överföringsbeslut, granska sedan icke-standardinställningar på linjen på båda sidor. Att sätta limiten till noll ensamt är inget bevis för att linjen försvann. Det kan fortfarande finnas ett saldo eller annat tillstånd som håller den kvar.
- After: Skriv en avvecklingsplan: hantera det innehavda saldot genom ett medvetet inlösen- eller överföringsbeslut, granska sedan icke-standardinställningar på linjen på båda sidor. Att sätta limiten till noll ensamt är inget bevis för att linjen försvann. Det kan fortfarande finnas ett saldo eller annat tillstånd som håller den kvar.
- Notes: “lös det hållna saldot” can mean dissolve. Rewritten as “hantera det innehavda saldot”.

### `xaman-credential-boundaries.55db3d97`

- Page/context: Xaman flows | /xrpl/builders/xaman-flows.html | Go deeper with official sources | Other security and finance
- English: Xaman credential boundaries
- Before: Xaman-gränser för uppgifter
- After: Xaman-gränser för inloggningsuppgifter
- Notes: “credential” was rendered as “uppgifter” (tasks/information). Corrected to “inloggningsuppgifter”.

## FLAGGED_VERIFY

| Key | Page | English source | Current Swedish | Reason |
| --- | --- | --- | --- | --- |
| `learn-custody-seeds-signing-funding.0a144ab8` | Definitions \| /xrpl/definitions.html \| Keep moving \| Wallet recovery and seed | Learn custody, seeds, signing, funding, account control, and recovery limits. | Lär dig förvaring, seeds, signering, finansiering, kontokontroll och återställningsgränser. | Same custody-term uncertainty as meta.wallet.description: “förvaring” versus keeping “custody”. Candidate wording: Lär dig custody, seeds, signering, finansiering, kontokontroll och återställningsgränser. |
| `mark-irreversible-or-order-sensitive.88613afa` | Issuer control \| /xrpl/builders/issuer-control.html \| Map who can act for the club \| Wallet recovery and seed | Mark irreversible or order-sensitive choices. No Freeze cannot be undone. Trust-line clawback must be deliberately enabled under its account requirements before the issuer has populated its owner directory; it is not a recovery button an issuer can freely add later. Check the exact current AccountSet rules before implementation. | Markera oåterkalleliga eller ordningskänsliga val. No Freeze kan inte göras ogjort. Trust-line-clawback måste aktiveras medvetet enligt dess kontokrav innan emittenten har fyllt sin ägarkatalog; det är inte en återställningsknapp som en emittent fritt kan lägga till senare. Kontrollera de exakta aktuella AccountSet-reglerna före implementation. | “Owner directory” as “ägarkatalog” is a literal rendering of an XRPL account concept. A native reviewer should confirm whether to keep the English term or use another Swedish phrase. Candidate wording: owner directory; ägarkatalog; ägarförteckning |
| `meta.wallet.description` | Wallets \| /xrpl/wallet-basics.html \| Wallets \| Wallet recovery and seed | Control, custody, seeds, signing, funding, recovery, and the mistakes that cost people everything. | Kontroll, förvaring, seeds, signering, finansiering, återställning och de misstag som kostar människor allt. | “Custody” as “förvaring” is a common Swedish rendering, but XRPL teaching copy sometimes keeps “custody”. Native preference is not confirmed in-house. Candidate wording: custody; förvaring; egen förvaring |
| `no-freeze-permanently-gives-up-indiv.bc752856` | Issuer control \| /xrpl/builders/issuer-control.html \| Treat irreversible choices as irreversible \| Signing | No Freeze permanently gives up individual and deep-freeze authority and the ability to clear a global freeze; it is not a general promise that no restriction can ever exist. Blackholing aims to remove usable signing authority. Neither label proves fair distribution, liquidity, backing or safe application code. Inspect actual account settings and every signing route rather than relying on a badge. | No Freeze ger permanent upp individuell och deep-freeze-behörighet och förmågan att rensa en global freeze; det är inte ett allmänt löfte att ingen begränsning någonsin kan finnas. Blackholing syftar till att ta bort användbar signeringsbehörighet. Ingen av etiketterna bevisar rättvis fördelning, likviditet, täckning eller säker applikationskod. Granska faktiska kontoinställningar och varje signeringsväg i stället för att lita på ett märke. | Hybrid phrasing “deep-freeze-behörighet” mixes the English control name with Swedish. Meaning matches English, but native readers may prefer a fully glossed form. Candidate wording: behörighet till deep freeze; deep-freeze-behörighet |
| `save-the-authority-map-and-plain-eng.f68c90c5` | Issuer control \| /xrpl/builders/issuer-control.html \| What to keep before moving on \| Signing | Save the authority map and plain-English control disclosure. Have another person explain how the regular key changes the two-of-three example. If they cannot, improve the explanation before proceeding to the signing-flow lesson. | Spara behörighetskartan och kontrollredovisningen på enkel svenska. Låt en annan person förklara hur regular key ändrar två-av-tre-exemplet. Om de inte kan, förbättra förklaringen innan du går vidare till lektionen om signeringsflöde. | English “plain-English” was localized to “enkel svenska”. That is a reasonable localization, but a native reviewer should confirm the phrase used for layman disclosure. Candidate wording: på enkel svenska; på lätt svenska; med enkel svenska |
| `this-is-an-inspection-exercise-not-a.3723d0c3` | Issuer control \| /xrpl/builders/issuer-control.html \| Work through this example \| Signing | This is an inspection exercise, not a blackholing recipe. Do not disable keys, set irreversible flags or remove signers while following this lesson. | Detta är en granskningsövning, inte ett blackholing-recept. Inaktivera inte nycklar, sätt inte oåterkalleliga flaggor och ta inte bort signerare medan du följer den här lektionen. | “Blackholing” is kept as an XRPL term. The surrounding Swedish is clear, but native preference for keeping or glossing “blackholing” is not confirmed in-house. Candidate wording: blackholing; blackholing (permanent borttagning av signeringsbehörighet) |
| `a-late-payment-must-cover-one-full-p.9878f9b5` | Lending Protocol \| /xrpl/lending-protocol.html \| Fees \| Reserves and fees | A late payment must cover one full payment period plus fees and late interest. Until every overdue period is paid, the borrower can’t make on-time payments or repay early. | En sen betalning måste täcka en hel betalningsperiod plus avgifter och dröjsmålsränta. Tills varje förfallen period är betald kan låntagaren varken göra betalningar i tid eller återbetala i förtid. | “Late interest” as “dröjsmålsränta” is standard Swedish finance language, but the lending lesson’s combination with “fallera” elsewhere is not native-confirmed. Candidate wording: dröjsmålsränta; sen ränta |
| `broker-fees-can-include-an-originati.773654b8` | Lending Protocol \| /xrpl/lending-protocol.html \| Fees \| Reserves and fees | Broker fees can include an origination fee taken from the principal when the loan is made, a service fee on each payment, late and early payment fees, and a management fee, which is a percentage of the interest. A broker whose first-loss capital is below the minimum can’t receive fees. They’re added to its cover instead. | Brokeravgifter kan omfatta en uppläggningsavgift som tas från kapitalbeloppet när lånet ges, en serviceavgift på varje betalning, avgifter för sen och tidig betalning, och en förvaltningsavgift som är en procentandel av räntan. En broker vars first-loss-kapital ligger under minimum kan inte ta emot avgifter. De läggs i stället till dess täckning. | “First-loss capital” is kept in English inside Swedish sentences, matching other XRPL labels. Native preference for a Swedish gloss is not confirmed. Candidate wording: first-loss-kapital; kapital för första förlust |
| `each-loan-sets-its-principal-interes.f5bf8de0` | Lending Protocol \| /xrpl/lending-protocol.html \| Fixed terms \| Reserves and fees | Each loan sets its principal, interest rate, payment schedule, fees and grace period up front. | Varje lån sätter kapitalbelopp, ränta, betalningsplan, avgifter och respitperiod i förväg. | Grace-period terminology is not settled in Swedish XRPL teaching copy. Current “respitperiod” is understandable, but a native reviewer may prefer “anståndsperiod”, “grace period”, or another finance term. Candidate wording: anståndsperiod; grace period; respitperiod |
| `adds-something-new-example-the-amm-a.39d37cbc` | Amendments & Governance \| /xrpl/amendments-governance.html \| Feature \| DEX and AMM | Adds something new. Example: the AMM amendment added automated market makers to the XRPL. It was enabled on 2024-03-22. | Lägger till något nytt. Exempel: AMM-amendmentet lade till automatiska marknadsgaranter på XRPL. Det aktiverades 2024-03-22. | “Automated market makers” as “automatiska marknadsgaranter” is a plausible Swedish finance phrase, but Swedish XRPL material often leaves AMM untranslated. Native preference is not confirmed. Candidate wording: AMM; automatiserade marknadsgaranter; automatiska marknadsgaranter |

## Boundary

No row is marked native-approved. No reviewer name or date was written. `release.json` still lists `sv` as `unapproved`.
