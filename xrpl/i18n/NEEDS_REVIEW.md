# Needs human review

These strings are security or finance teaching copy. The translations stay close to the English and do not add ledger behavior that the English page does not state. They are not a certified XRPL translation.

Preserved on purpose: `$XRP`, addresses, `NFTokenID`, `NFTokenPage`, `TakerGets`, `TakerPays`, and the reserve example numbers `1` and `0.2`.

## `1-xrp-base-reserve.824f6b20`

- en: 1 $XRP base reserve
- pt-BR: 1 $XRP de reserva base
- es: 1 $XRP de reserva base
- fr: 1 $XRP de réserve de base
- de: 1 $XRP Basisreserve
- ja: 基本リザーブ（reserve）1 $XRP
- ko: 기본 준비금 1 $XRP
- zh-CN: 1 $XRP 基础准备金（base reserve）
- hi: 1 $XRP आधार रिज़र्व (base reserve)
- ar: احتياطي أساسي (reserve) قدره 1 $XRP
- sv: 1 $XRP basreserv

## `2-which-asset-doesn-t-need-a-trustli.9a866002`

- en: 2. Which asset doesn’t need a trustline?
- pt-BR: 2. Qual ativo não precisa de trustline?
- es: 2. ¿Qué activo no necesita una línea de confianza?
- fr: 2. Quel actif n’a pas besoin d’une trustline ?
- de: 2. Welches Asset braucht keine Trustline?
- ja: 2. トラストライン（trust line）が不要な資産はどれですか？
- ko: 2. 트러스트 라인(trust line)이 필요 없는 자산은 무엇인가요?
- zh-CN: 2. 哪种资产不需要信任线（trust line）？
- hi: 2. किस परिसंपत्ति को ट्रस्टलाइन (trustline) की ज़रूरत नहीं?
- ar: 2. أي أصل لا يحتاج إلى خط ثقة (trust line)؟
- sv: 2. Vilket tillgångsslag behöver ingen trustline?

## `a-callback-is-a-reason-for-the-backe.50625123`

- en: A callback is a reason for the backend to fetch the payload result, not proof to trust blindly. Check the resolved/signed state, expected account and intended network. For a ledger transaction, look up its transaction hash and verify validation, result and the exact intended operation. A signed request can still fail or remain unresolved on ledger.
- pt-BR: Um callback é um motivo para o backend buscar o resultado do payload, não uma prova para confiar às cegas. Confira o estado resolvido/assinado, a conta esperada e a rede pretendida. Para uma transação no ledger, busque o hash da transação e verifique a validação, o resultado e a operação exata pretendida. Um pedido assinado ainda pode falhar ou continuar sem resolução no ledger.
- es: Un callback es un motivo para que el backend obtenga el resultado del payload, no una prueba para confiar a ciegas. Comprueba el estado resuelto o firmado, la cuenta esperada y la red prevista. Para una transacción del ledger, busca su hash de transacción y verifica la validación, el resultado y la operación exacta prevista. Una solicitud firmada aún puede fallar o quedar sin resolver en el ledger.
- fr: Un callback est une raison pour le backend d’aller chercher le résultat du payload, pas une preuve à croire aveuglément. Vérifiez l’état résolu ou signé, le compte attendu et le réseau prévu. Pour une transaction de registre, recherchez son hash de transaction et vérifiez la validation, le résultat et l’opération exacte prévue. Une demande signée peut encore échouer ou rester non résolue sur le registre.
- de: Ein Callback ist ein Anlass für das Backend, das Payload-Ergebnis abzurufen, und kein Beweis für blindes Vertrauen. Prüfe den Zustand resolved/signed, das erwartete Konto und das beabsichtigte Netzwerk. Bei einer Ledger-Transaktion schlage ihren Transaktions-Hash nach und prüfe Validierung, Ergebnis und den genau beabsichtigten Vorgang. Eine signierte Anfrage kann im Ledger trotzdem fehlschlagen oder unaufgelöst bleiben.
- ja: コールバックは、バックエンドがペイロードの結果を取得する理由であり、盲目的に信頼してよい証明ではありません。解決済みか署名済みか、想定したアカウント、意図したネットワークを確認してください。レジャーのトランザクションなら、そのトランザクションハッシュを調べ、検証、結果、意図した操作そのものを確かめてください。署名されたリクエストでも、失敗したり、レジャー上で未解決のまま残ったりすることがあります。
- ko: 콜백(callback)은 백엔드가 페이로드 결과를 가져올 이유이지, 그대로 믿어도 된다는 증거가 아닙니다. resolved/signed 상태, 예상 계정, 의도한 네트워크를 확인하세요. 원장 트랜잭션이라면 트랜잭션 해시를 조회하고 검증, 결과, 의도한 작업을 그대로 확인하세요. 서명된 요청도 원장에서 실패하거나 미해결로 남을 수 있습니다.
- zh-CN: 回调（callback）是让后端去获取载荷（payload）结果的理由，不是可以盲目信任的证明。请检查已解析/已签名状态、预期账户和目标网络。对于账本交易，查它的交易哈希，并核对验证、结果以及确切的预期操作。已签名的请求仍可能失败，或在账本上仍无定论。
- hi: कॉलबैक (callback) बैकएंड के लिए पेलोड (payload) परिणाम लाने का कारण है, आँख मूँदकर भरोसा करने का प्रमाण नहीं। हल हुई/साइन हुई अवस्था, अपेक्षित खाता और इच्छित नेटवर्क जाँचें। लेजर लेनदेन के लिए उसका ट्रांज़ैक्शन हैश देखें और वैलिडेशन (validation), परिणाम तथा ठीक वही इच्छित कार्रवाई सत्यापित करें। साइन किया अनुरोध फिर भी विफल हो सकता है या लेजर पर अनसुलझा रह सकता है।
- ar: الإشعار الراجع (callback) سبب يدعو النظام الخلفي (backend) إلى جلب نتيجة الحمولة (payload)، وليس دليلاً يُوثق به دون تحقق. تحقق من حالة حسم الطلب وتوقيعه، ومن الحساب المتوقع والشبكة المقصودة. وبالنسبة إلى معاملة على السجل، ابحث عنها باستخدام تجزئتها وتحقق من اعتمادها في السجل، ومن نتيجتها، ومن مطابقتها للعملية المقصودة بالضبط. فالطلب الموقَّع قد يفشل أو يبقى غير محسوم على السجل.
- sv: En callback är en anledning för backend att hämta payload-resultatet, inte ett bevis att lita blint på. Kontrollera tillståndet resolved/signed, det förväntade kontot och det avsedda nätverket. För en ledger-transaktion, slå upp dess transaktionshash och verifiera validering, resultat och den exakt avsedda åtgärden. En signerad begäran kan ändå misslyckas eller förbli olöst i ledger.

## `a-fictional-club-proposes-1-000-club.bd5125de`

- en: A fictional club proposes 1,000 CLUB credits. Its launch sheet lists a logo and ticker, but no issuer address, redemption policy or signing authority. What must be added before a member could identify the asset or judge the promise?
- pt-BR: Um clube fictício propõe 1.000 créditos CLUB. A ficha de lançamento lista um logo e um ticker, mas não tem endereço do emissor, política de resgate nem autoridade de assinatura. O que precisa ser acrescentado antes de um membro identificar o ativo ou julgar a promessa?
- es: Un club ficticio propone 1000 créditos CLUB. Su ficha de lanzamiento lista un logo y un ticker, pero no la dirección del emisor, la política de canje ni la autoridad de firma. ¿Qué hay que agregar antes de que un miembro pueda identificar el activo o juzgar la promesa?
- fr: Un club fictif propose 1 000 crédits CLUB. Sa fiche de lancement indique un logo et un ticker, mais pas d’adresse d’émetteur, de politique de rachat ni d’autorité de signature. Que faut-il ajouter avant qu’un membre puisse identifier l’actif ou juger la promesse ?
- de: Ein fiktiver Club schlägt 1.000 CLUB-Credits vor. Sein Startblatt nennt ein Logo und einen Ticker, aber keine Emittentenadresse, keine Einlösepolitik und keine Signierbefugnis. Was muss ergänzt werden, bevor ein Mitglied das Asset identifizieren oder das Versprechen beurteilen könnte?
- ja: 架空のクラブが、1,000 CLUBクレジットを提案しています。公開シートにはロゴとティッカーがありますが、発行者アドレス、償還方針、署名権限はありません。メンバーが資産を識別したり、約束を判断したりする前に、何を追加する必要がありますか？
- ko: 가상의 클럽이 CLUB 크레딧 1,000개를 제안합니다. 출시 안내에는 로고와 티커만 있고 발행자 주소, 상환 정책, 서명 권한은 없습니다. 회원이 자산을 식별하거나 약속을 판단하려면 무엇을 더해야 하나요?
- zh-CN: 一家虚构俱乐部提议 1,000 CLUB 积分。它的发布页列出了 Logo 和代码，但没有发行方地址、赎回政策或签名权限。在成员能够识别该资产或判断这一承诺之前，必须补上什么？
- hi: एक काल्पनिक क्लब 1,000 CLUB क्रेडिट प्रस्तावित करता है। उसकी लॉन्च शीट में लोगो और टिकर हैं, पर जारीकर्ता पता, रिडेम्पशन (redemption) नीति या साइनिंग अथॉरिटी (signing authority) नहीं। सदस्य परिसंपत्ति पहचान सके या वादे का आकलन कर सके, इसके पहले क्या जोड़ना ज़रूरी है?
- ar: يقترح نادٍ خيالي 1,000 رصيداً من CLUB. تذكر ورقة الإطلاق شعاراً ورمزاً مختصراً (ticker)، لكن من غير عنوان مُصدِر (issuer) أو سياسة استرداد (redemption) أو سلطة توقيع (signing). ما الذي يجب إضافته قبل أن يستطيع عضو تحديد الأصل أو الحكم على الوعد؟
- sv: En fiktiv klubb föreslår 1 000 CLUB-krediter. Dess startblad listar en logotyp och en ticker, men ingen emittentadress, ingen inlösenpolicy och ingen signeringsbehörighet. Vad måste läggas till innan en medlem kan identifiera tillgången eller bedöma löftet?

## `a-holds-one-asset-xrp-a-trust-line-t.39df26c1`

- en: A {s1} holds one asset: $XRP, a trust line token or an MPT. Depositors put that asset in and receive {s2}, which record their part of the vault. The shares are MPTs issued by the vault.
- pt-BR: Um {s1} guarda um único ativo: $XRP, um token de trust line ou um MPT. Os depositantes colocam esse ativo e recebem {s2}, que registram a parte deles no cofre. As cotas são MPTs emitidos pelo cofre.
- es: Una {s1} guarda un solo activo: $XRP, un token de línea de confianza o un MPT. Los depositantes ponen ese activo y reciben {s2}, que registran su parte de la bóveda. Las participaciones son MPTs emitidos por la bóveda.
- fr: Un {s1} détient un seul actif : du $XRP, un token de trust line ou un MPT. Les déposants y placent cet actif et reçoivent {s2}, qui enregistrent leur part du coffre. Ces parts sont des MPT émis par le coffre.
- de: Ein {s1} hält ein einziges Asset: $XRP, einen Trust-Line-Token oder einen MPT. Einzahler legen dieses Asset ein und erhalten {s2}, die ihren Teil des Vaults festhalten. Die Anteile sind MPTs, die der Vault ausgibt.
- ja: {s1}は1種類の資産だけを保有します：$XRP、トラストライン（trust line）トークン、またはMPTです。預け入れ者はその資産を入れて{s2}を受け取り、それがボールト内の持ち分を記録します。シェアはボールトが発行するMPTです。
- ko: {s1}는 한 가지 자산만 보관합니다: $XRP, 트러스트 라인(trust line) 토큰 또는 MPT. 예치자는 그 자산을 넣고 {s2}을 받으며, 이것이 볼트에서 자신의 몫을 기록합니다. 지분은 볼트가 발행하는 MPT입니다.
- zh-CN: {s1} 只持有一种资产：$XRP、信任线（trust line）代币或 MPT。存款人存入这种资产并获得{s2}，用来记录他们在金库中的份额。份额本身是金库发行的 MPT。
- hi: एक {s1} सिर्फ़ एक एसेट रखता है: $XRP, ट्रस्ट लाइन (trust line) टोकन या MPT। जमाकर्ता वह एसेट डालते हैं और {s2} पाते हैं, जो वॉल्ट में उनका हिस्सा दर्ज करते हैं। ये शेयर वॉल्ट द्वारा जारी MPT होते हैं।
- ar: تحتفظ {s1} بأصل واحد فقط: $XRP، أو توكن خط ثقة (trust line)، أو MPT. يضع المودعون هذا الأصل ويحصلون على {s2} تسجّل نصيبهم من الخزنة. والحصص نفسها رموز MPT تصدرها الخزنة.
- sv: En {s1} håller ett tillgångsslag: $XRP, en trust line-token eller en MPT. Insättare lägger in det tillgångsslaget och får {s2}, som bokför deras del av vaulten. Andelarna är MPT:er som vaulten emitterar.

## `a-human-manageable-secret-that-can-d.8636fdfc`

- en: A human-manageable secret that can derive the keys. It’s not a password you can reset.
- pt-BR: Um segredo que uma pessoa consegue guardar e que pode derivar as chaves. Não é uma senha que você possa redefinir.
- es: Un secreto que una persona puede manejar y que puede derivar las claves. No es una contraseña que puedas restablecer.
- fr: Un secret qu’une personne peut gérer et à partir duquel les clés peuvent être dérivées. Ce n’est pas un mot de passe que l’on peut réinitialiser.
- de: Ein von Menschen handhabbares Geheimnis, aus dem sich die Schlüssel ableiten lassen. Es ist kein Passwort, das du zurücksetzen kannst.
- ja: 鍵を導出できる、人が管理できる秘密情報（seed）です。リセットできるパスワードではありません。
- ko: 키를 유도할 수 있는, 사람이 관리하는 비밀입니다. 재설정할 수 있는 비밀번호가 아닙니다.
- zh-CN: 一种人可以自行保管、并能推导出密钥的秘密。它不是可以重置的密码。
- hi: ऐसा सीक्रेट (secret) जिसे व्यक्ति संभाल सके और जिससे क्रिप्टोग्राफ़िक कुंजियाँ (keys) निकाली जा सकें। यह ऐसा पासवर्ड नहीं है जिसे आप रीसेट कर सकें।
- ar: سر يستطيع الإنسان التعامل معه ويمكن اشتقاق المفاتيح منه. وليس كلمة مرور يمكنك إعادة تعيينها (seed).
- sv: En hemlighet som en människa kan hantera och som kan härleda nycklarna. Det är inte ett lösenord du kan återställa.

## `a-late-payment-must-cover-one-full-p.9878f9b5`

- en: A late payment must cover one full payment period plus fees and late interest. Until every overdue period is paid, the borrower can’t make on-time payments or repay early.
- pt-BR: Um pagamento atrasado precisa cobrir um período de pagamento completo, mais tarifas e juros de atraso. Até que todos os períodos vencidos sejam pagos, o tomador não pode fazer pagamentos em dia nem quitar antecipadamente.
- es: Un pago tardío debe cubrir un periodo de pago completo más comisiones e intereses de demora. Hasta pagar todos los periodos vencidos, el prestatario no puede hacer pagos puntuales ni devolver por adelantado.
- fr: Un paiement en retard doit couvrir une période de paiement complète, plus les frais et les intérêts de retard. Tant que toutes les périodes échues ne sont pas payées, l’emprunteur ne peut ni payer à l’échéance ni rembourser par anticipation.
- de: Eine verspätete Zahlung muss einen vollen Zahlungszeitraum plus Gebühren und Verzugszinsen abdecken. Bis alle überfälligen Zeiträume bezahlt sind, kann der Kreditnehmer weder pünktliche Zahlungen leisten noch vorzeitig zurückzahlen.
- ja: 延滞時の返済は、1回分の返済期間全体に加えて手数料と延滞利息をカバーする必要があります。延滞しているすべての期間を支払うまで、借り手は期日どおりの返済も早期返済もできません。
- ko: 연체 상환은 한 번의 상환 기간 전체와 수수료, 연체 이자를 모두 내야 합니다. 밀린 기간을 모두 갚기 전까지 차입자는 정상 상환이나 조기 상환을 할 수 없습니다.
- zh-CN: 逾期还款必须覆盖一个完整的还款周期，外加费用和逾期利息。在付清所有逾期周期之前，借款人不能按期还款，也不能提前还款。
- hi: देर से किया गया भुगतान एक पूरी भुगतान अवधि के साथ फ़ीस और लेट ब्याज भी कवर करना चाहिए। जब तक हर बकाया अवधि का भुगतान नहीं हो जाता, उधारकर्ता समय पर भुगतान या जल्दी पूरा भुगतान नहीं कर सकता।
- ar: يجب أن تغطي الدفعة المتأخرة فترة سداد كاملة بالإضافة إلى الرسوم وفائدة التأخير. وإلى أن تُسدَّد كل الفترات المتأخرة، لا يستطيع المقترض الدفع في الموعد ولا السداد المبكر.
- sv: En sen betalning måste täcka en hel betalningsperiod plus avgifter och dröjsmålsränta. Tills varje förfallen period är betald kan låntagaren varken göra betalningar i tid eller återbetala i förtid.

## `a-listing-says-permanent-collectible.fc19f9eb`

- en: A listing says “permanent collectible.” The NFT is mutable, its image sits on an ordinary web server, and the seller shows a screenshot rather than the NFTokenID. Which claims remain unproven?
- pt-BR: Um anúncio diz “colecionável permanente.” O NFT é mutável, a imagem fica num servidor web comum e o vendedor mostra uma captura de tela em vez do NFTokenID. Quais afirmações continuam sem prova?
- es: Un anuncio dice «coleccionable permanente». El NFT es mutable, su imagen está en un servidor web común y el vendedor muestra una captura en lugar del NFTokenID. ¿Qué afirmaciones siguen sin probarse?
- fr: Une annonce dit « objet de collection permanent ». Le NFT est mutable, son image est sur un serveur web ordinaire, et le vendeur montre une capture d’écran plutôt que le NFTokenID. Quelles affirmations restent non prouvées ?
- de: Ein Inserat sagt „dauerhaftes Sammlerstück“. Das NFT ist veränderbar, sein Bild liegt auf einem gewöhnlichen Webserver, und die verkaufende Person zeigt einen Screenshot statt der NFTokenID. Welche Behauptungen bleiben unbelegt?
- ja: 出品文は「永久の収集品」と言っています。NFTは変更可能で、画像は普通のウェブサーバー上にあり、売り手はNFTokenIDではなくスクリーンショットを見せています。どの主張が、まだ証明されていませんか？
- ko: 판매 게시물에 “영구 수집품”이라고 되어 있습니다. NFT는 변경 가능하고, 이미지는 일반 웹 서버에 있으며, 판매자는 NFTokenID 대신 스크린샷을 보여 줍니다. 아직 증명되지 않은 주장은 무엇인가요?
- zh-CN: 一条上架信息写着“永久收藏品”。该 NFT 是可变的，图片放在普通网站服务器上，卖家出示的是截图而不是 NFTokenID。哪些说法仍然未经证实？
- hi: एक लिस्टिंग कहती है “स्थायी संग्रहणीय।” NFT म्यूटेबल (mutable) है, उसकी छवि एक साधारण वेब सर्वर पर है, और विक्रेता NFTokenID की जगह स्क्रीनशॉट दिखाता है। कौन से दावे अब भी अप्रमाणित हैं?
- ar: يقول إدراج «مقتنى دائم». NFT قابل للتغيير، وصورته على خادم ويب عادي، ويعرض البائع لقطة شاشة بدل NFTokenID. أي ادعاءات تبقى غير مثبتة؟
- sv: En annons säger “permanent samlarobjekt.” NFT:n är föränderlig, dess bild ligger på en vanlig webbserver, och säljaren visar en skärmdump i stället för NFTokenID. Vilka påståenden förblir obevisade?

## `a-loan-broker-creates-a-vault-for-on.b081e860`

- en: A loan broker creates a vault for one asset and sets up lending on it. The vault starts empty.
- pt-BR: Um loan broker cria um cofre para um ativo e configura empréstimos nele. O cofre começa vazio.
- es: Un loan broker crea una bóveda para un activo y configura préstamos en ella. La bóveda empieza vacía.
- fr: Un loan broker crée un coffre pour un actif et y met en place les prêts. Le coffre est vide au départ.
- de: Ein Loan Broker erstellt einen Vault für ein Asset und richtet darauf die Kreditvergabe ein. Der Vault ist anfangs leer.
- ja: ローンブローカーが1つの資産のボールトを作り、そこでレンディングを設定します。ボールトは最初は空です。
- ko: 대출 브로커가 한 자산의 볼트를 만들고 그 위에 대출을 설정합니다. 볼트는 처음에 비어 있습니다.
- zh-CN: 贷款经纪人为一种资产创建金库，并在上面设置借贷。金库一开始是空的。
- hi: लोन ब्रोकर एक एसेट के लिए वॉल्ट बनाता है और उस पर लेंडिंग सेट करता है। वॉल्ट शुरू में खाली होता है।
- ar: ينشئ وسيط القروض خزنة لأصل واحد ويُعدّ الإقراض عليها. تبدأ الخزنة فارغة.
- sv: En loan broker skapar en vault för ett tillgångsslag och sätter upp utlåning på den. Vaulten börjar tom.

## `a-member-sees-two-assets-with-the-sa.a08c1393`

- en: A member sees two assets with the same club logo. One is from Issuer A and one from Issuer C. The correct decision is to compare complete identities against the club specification, not select the nicer image. Even the matching asset still needs the separate redemption and authority review.
- pt-BR: Um membro vê dois ativos com o mesmo logo do clube. Um é do Issuer A e o outro do Issuer C. A decisão correta é comparar as identidades completas com a especificação do clube, não escolher a imagem mais bonita. Mesmo o ativo que corresponde ainda precisa da revisão separada de resgate e de autoridade.
- es: Un miembro ve dos activos con el mismo logo del club. Uno es de Issuer A y otro de Issuer C. La decisión correcta es comparar las identidades completas con la especificación del club, no elegir la imagen más bonita. Incluso el activo que coincide sigue necesitando la revisión aparte de canje y de autoridad.
- fr: Un membre voit deux actifs avec le même logo de club. L’un vient de Issuer A et l’autre de Issuer C. La bonne décision est de comparer les identités complètes à la spécification du club, pas de choisir la plus belle image. Même l’actif qui correspond demande encore l’examen séparé du rachat et de l’autorité.
- de: Ein Mitglied sieht zwei Assets mit demselben Club-Logo. Eines stammt von Issuer A und eines von Issuer C. Die richtige Entscheidung ist, die vollständigen Identitäten mit der Club-Spezifikation zu vergleichen, nicht das hübschere Bild zu wählen. Auch das passende Asset braucht noch die separate Prüfung von Einlösung und Befugnis.
- ja: メンバーが、同じクラブロゴの資産を2つ見ています。1つはIssuer Aから、もう1つはIssuer Cからです。正しい判断は、よりきれいな画像を選ぶことではなく、完全な識別情報をクラブの仕様と照合することです。一致した資産でも、償還と権限の確認は別に必要です。
- ko: 회원이 같은 클럽 로고의 자산 두 개를 봅니다. 하나는 Issuer A이고 하나는 Issuer C입니다. 올바른 결정은 더 예쁜 이미지를 고르는 것이 아니라, 완전한 정체성을 클럽 명세와 비교하는 것입니다. 일치하는 자산도 상환과 권한은 따로 검토해야 합니다.
- zh-CN: 一名成员看到两项带有相同俱乐部 Logo 的资产。一项来自 Issuer A，一项来自 Issuer C。正确决定是拿完整身份去对照俱乐部规格，而不是选更好看的图片。即便是对得上的那项资产，仍需要单独的赎回与权限审查。
- hi: एक सदस्य एक ही क्लब लोगो वाली दो परिसंपत्तियाँ देखता है। एक Issuer A से है और एक Issuer C से। सही निर्णय क्लब विनिर्देश से पूरी पहचान की तुलना करना है, सुंदर छवि चुनना नहीं। मेल खाती परिसंपत्ति को भी अलग रिडेम्पशन (redemption) और अथॉरिटी समीक्षा चाहिए।
- ar: يرى عضو أصلين بشعار النادي نفسه. أحدهما من Issuer A والآخر من Issuer C. القرار الصحيح هو مقارنة الهويات الكاملة بمواصفة النادي، لا اختيار الصورة الأجمل. وحتى الأصل المطابق ما زال يحتاج مراجعة الاسترداد (redemption) والسلطة بشكل منفصل.
- sv: En medlem ser två tillgångar med samma klubblogotyp. Den ena kommer från Issuer A och den andra från Issuer C. Det rätta beslutet är att jämföra fullständiga identiteter mot klubbens specifikation, inte att välja den snyggare bilden. Även den matchande tillgången behöver fortfarande den separata granskningen av inlösen och behörighet.

## `a-multisigning-setup-requiring-enoug.5a733927`

- en: A multisigning setup requiring enough signer weight.
- pt-BR: Uma configuração de multisigning que exige peso suficiente de signatários.
- es: Una configuración de multifirma que exige suficiente peso de firmantes.
- fr: Une configuration de multisignature qui exige un poids de signataires suffisant.
- de: Ein Multisigning-Aufbau, der genug Signer-Gewicht verlangt.
- ja: 十分な署名者の重みを必要とするマルチシグ（multisigning）の設定です。
- ko: 충분한 서명자 가중치가 필요한 다중 서명(multisigning) 구성입니다.
- zh-CN: 一种需要足够签名者权重的多重签名（multisigning）设置。
- hi: एक मल्टीसाइनिंग (multisigning) व्यवस्था जिसमें पर्याप्त साइनर वेट (signer weight) चाहिए।
- ar: إعداد توقيع متعدد (multisigning) يتطلب وزناً كافياً من الموقّعين.
- sv: En multisign-uppsättning som kräver tillräcklig signeringsvikt.

## `a-project-says-master-key-disabled-t.dc0aa5ea`

- en: A project says “master key disabled, therefore nobody can change anything.” Its account still has an enabled regular key. Is the conclusion supported?
- pt-BR: Um projeto diz “master key desativada, portanto ninguém pode mudar nada.” A conta ainda tem uma regular key ativada. A conclusão se sustenta?
- es: Un proyecto dice «clave maestra desactivada, por lo tanto nadie puede cambiar nada». Su cuenta todavía tiene una clave regular habilitada. ¿La conclusión se sostiene?
- fr: Un projet dit « master key désactivée, donc personne ne peut plus rien changer ». Son compte a encore une regular key activée. La conclusion est-elle fondée ?
- de: Ein Projekt sagt: „Master Key deaktiviert, also kann niemand etwas ändern.“ Sein Konto hat weiterhin einen aktivierten Regular Key. Ist die Schlussfolgerung belegt?
- ja: あるプロジェクトは「マスターキー（master key）を無効にしたので、誰も何も変更できない」と言います。そのアカウントには、有効なレギュラーキー（regular key）がまだあります。その結論は支えられていますか？
- ko: 프로젝트가 “마스터 키(master key)를 껐으니 아무도 아무것도 바꿀 수 없다”고 말합니다. 그 계정에는 켜진 레귤러 키(regular key)가 아직 있습니다. 그 결론은 근거가 있나요?
- zh-CN: 一个项目说“主密钥（master key）已禁用，因此没有人能更改任何东西。”它的账户仍有一把已启用的常规密钥（regular key）。这个结论有依据吗？
- hi: एक प्रोजेक्ट कहता है “मास्टर की (master key) बंद है, इसलिए कोई कुछ नहीं बदल सकता।” उसके खाते में अब भी एक चालू रेगुलर की (regular key) है। क्या यह निष्कर्ष समर्थित है?
- ar: يقول مشروع «المفتاح الرئيسي (master key) معطّل، إذن لا أحد يستطيع تغيير أي شيء». ما زال لحسابه مفتاح عادي (regular key) مفعّل. هل الاستنتاج مدعوم؟
- sv: Ett projekt säger “master key inaktiverad, därför kan ingen ändra något.” Dess konto har fortfarande en aktiverad regular key. Stöds slutsatsen?

## `a-promotional-page-asks-you-to-add-a.9a219adb`

- en: A promotional page asks you to add an unlimited trust line to a token with a familiar ticker. You only wanted to inspect the project. What should you do next?
- pt-BR: Uma página promocional pede que você adicione uma trust line ilimitada a um token com um ticker conhecido. Você só queria inspecionar o projeto. O que fazer em seguida?
- es: Una página promocional te pide agregar una línea de confianza ilimitada a un token con un ticker conocido. Solo querías inspeccionar el proyecto. ¿Qué debes hacer después?
- fr: Une page promotionnelle vous demande d’ajouter une trust line illimitée vers un jeton au ticker familier. Vous vouliez seulement examiner le projet. Que faire ensuite ?
- de: Eine Werbe-Seite fordert dich auf, eine unbegrenzte Trust Line zu einem Token mit vertrautem Ticker hinzuzufügen. Du wolltest das Projekt nur ansehen. Was solltest du als Nächstes tun?
- ja: 宣伝ページが、見慣れたティッカーのトークンへ、無制限のトラストライン（trust line）を追加するよう求めています。あなたはプロジェクトを調べたかっただけです。次に何をすべきですか？
- ko: 홍보 페이지가 익숙한 티커의 토큰에 무제한 트러스트 라인(trust line)을 추가하라고 합니다. 당신은 프로젝트를 살펴보기만 하려 했습니다. 다음에 무엇을 해야 하나요?
- zh-CN: 一个宣传页要你给一个代码眼熟的代币添加无限额的信任线（trust line）。你只是想查看这个项目。下一步应该做什么？
- hi: एक प्रचार पृष्ठ आपसे एक परिचित टिकर वाले टोकन पर असीमित ट्रस्ट लाइन (trust line) जोड़ने को कहता है। आप केवल प्रोजेक्ट देखना चाहते थे। आगे क्या करें?
- ar: تطلب صفحة ترويجية أن تضيف خط ثقة (trust line) غير محدود لرمز برمز مختصر (ticker) مألوف. أنت أردت فقط فحص المشروع. ماذا تفعل بعد ذلك؟
- sv: En reklamsida ber dig lägga till en obegränsad trust line till en token med en bekant ticker. Du ville bara granska projektet. Vad bör du göra härnäst?

## `a-regular-key-is-a-separate-signing.81ac6af9`

- en: A regular key is a separate signing route.
- pt-BR: Uma regular key é um caminho separado de assinatura.
- es: Una clave regular es una vía de firma aparte.
- fr: Une regular key est une voie de signature séparée.
- de: Ein Regular Key ist ein separater Signierweg.
- ja: レギュラーキー（regular key）は、別の署名経路です。
- ko: 레귤러 키(regular key)는 별도의 서명 경로입니다.
- zh-CN: 常规密钥（regular key）是一条单独的签名途径。
- hi: रेगुलर की (regular key) एक अलग साइनिंग (signing) मार्ग है।
- ar: المفتاح العادي (regular key) مسار توقيع (signing) منفصل.
- sv: En regular key är en separat signeringsväg.

## `a-sale-normally-uses-an-nft-offer-an.ae15a8df`

- en: A sale normally uses an NFT offer and its acceptance. Creating an offer is not completed payment or delivery. Before acceptance, review the exact NFT, payment asset, amount, destination restriction, expiration and issuer transfer fee. NFT transfer fees use units of 0.001%; for example 1,000 represents 1%, not 1,000 XRP. Applicability depends on the transfer. Confirm the validated outcome and ownership afterward.
- pt-BR: Uma venda normalmente usa uma oferta de NFT e a aceitação dela. Criar uma oferta não é pagamento nem entrega concluídos. Antes de aceitar, revise o NFT exato, o ativo do pagamento, a quantia, a restrição de destino, a expiração e a taxa de transferência do emissor. Taxas de transferência de NFT usam unidades de 0,001%; por exemplo, 1.000 representa 1%, não 1.000 XRP. A aplicabilidade depende da transferência. Confirme depois o resultado validado e a propriedade.
- es: Una venta normalmente usa una oferta de NFT y su aceptación. Crear una oferta no es un pago ni una entrega completados. Antes de aceptar, revisa el NFT exacto, el activo de pago, la cantidad, la restricción de destino, el vencimiento y la comisión de transferencia del emisor. Las comisiones de transferencia de NFT usan unidades de 0,001%; por ejemplo 1000 representa 1%, no 1000 XRP. La aplicación depende de la transferencia. Confirma después el resultado validado y la titularidad.
- fr: Une vente utilise en général une offre NFT et son acceptation. Créer une offre n’est pas un paiement ni une livraison terminés. Avant l’acceptation, vérifiez le NFT exact, l’actif de paiement, le montant, la restriction de destination, l’expiration et les frais de transfert de l’émetteur. Les frais de transfert NFT utilisent des unités de 0,001 % ; par exemple 1 000 représente 1 %, pas 1 000 XRP. L’application dépend du transfert. Confirmez ensuite le résultat validé et la propriété.
- de: Ein Verkauf nutzt normalerweise ein NFT-Offer und dessen Annahme. Ein Offer zu erstellen ist keine abgeschlossene Zahlung und keine Lieferung. Prüfe vor der Annahme das genaue NFT, das Zahlungs-Asset, den Betrag, die Zielbeschränkung, den Ablauf und die Transfergebühr des Emittenten. NFT-Transfergebühren nutzen Einheiten von 0,001 %; zum Beispiel steht 1.000 für 1%, nicht für 1.000 XRP. Ob sie greifen, hängt von der Übertragung ab. Bestätige danach das validierte Ergebnis und das Eigentum.
- ja: 売却は通常、NFTオファーとその承諾を使います。オファーを作ることは、完了した支払いでも引き渡しでもありません。承諾の前に、正確なNFT、支払い資産、金額、宛先の制限、期限、発行者の移転手数料を確認してください。NFTの移転手数料は0.001%単位です。たとえば1,000は1%を表し、1,000 XRPではありません。適用されるかは移転によります。その後、検証済みの結果と所有を確認してください。
- ko: 판매는 보통 NFT 오퍼와 그 수락을 사용합니다. 오퍼를 만드는 것은 완료된 지급이나 인도가 아닙니다. 수락 전에 정확한 NFT, 지급 자산, 금액, 목적지 제한, 만료, 발행자 전송 수수료를 검토하세요. NFT 전송 수수료 단위는 0.001%입니다. 예를 들어 1,000은 1%이지 1,000 XRP가 아닙니다. 적용 여부는 전송에 따라 다릅니다. 이후 검증된 결과와 소유권을 확인하세요.
- zh-CN: 出售通常使用 NFT 挂单（offer）及其接受。创建挂单并不是已完成的付款或交付。接受之前，请核对确切的 NFT、支付资产、金额、目的地限制、到期时间和发行方转让费。NFT 转让费的单位是 0.001%；例如 1,000 表示 1%，而不是 1,000 XRP。是否适用取决于该次转让。事后确认已验证的结果和所有权。
- hi: बिक्री आमतौर पर NFT ऑफ़र (offer) और उसकी स्वीकृति का उपयोग करती है। ऑफ़र बनाना पूरा भुगतान या डिलीवरी नहीं है। स्वीकृति से पहले सटीक NFT, भुगतान परिसंपत्ति, राशि, गंतव्य प्रतिबंध, समाप्ति और जारीकर्ता ट्रांसफ़र फ़ीस देखें। NFT ट्रांसफ़र फ़ीस 0.001% की इकाइयों में होती है; उदाहरण के लिए 1,000 का अर्थ 1% है, 1,000 XRP नहीं। लागू होना ट्रांसफ़र पर निर्भर करता है। बाद में वैलिडेटेड (validated) परिणाम और स्वामित्व की पुष्टि करें।
- ar: يستخدم البيع عادة عرض NFT (offer) وقبوله. إنشاء العرض ليس دفعة مكتملة ولا تسليماً. قبل القبول، راجع NFT المحدد وأصل الدفع والمبلغ وقيد الوجهة وانتهاء الصلاحية ورسم نقل المُصدِر (issuer). تستخدم رسوم نقل NFT وحدات 0.001%؛ فمثلاً 1,000 تمثل 1%، لا 1,000 XRP. الانطباق يعتمد على النقل. أكّد النتيجة المعتمدة في السجل (validated) والملكية بعد ذلك.
- sv: En försäljning använder normalt ett NFT-erbjudande och dess godkännande. Att skapa ett erbjudande är inte en slutförd betalning eller leverans. Innan godkännande, granska den exakta NFT:n, betalningstillgången, beloppet, destinationsbegränsningen, utgången och emittentens överföringsavgift. NFT-överföringsavgifter använder enheter om 0,001 %; till exempel står 1 000 för 1 %, inte 1 000 XRP. Om de gäller beror på överföringen. Bekräfta därefter det validerade utfallet och ägandet.

## `a-signer-list-assigns-weights-and-a.88fc3ebe`

- en: A signer list assigns weights and a quorum. For example, three independent signers of weight one with quorum two requires enough valid signatures to reach two. This only protects the intended signing route: review any enabled master or regular key as well. Test recovery on a non-production network before moving authority.
- pt-BR: Uma signer list atribui pesos e um quórum. Por exemplo, três signatários independentes de peso um com quórum dois exigem assinaturas válidas suficientes para chegar a dois. Isso só protege o caminho de assinatura pretendido: revise também qualquer master key ou regular key ativada. Teste a recuperação numa rede que não seja de produção antes de mover a autoridade.
- es: Una lista de firmantes asigna pesos y un quórum. Por ejemplo, tres firmantes independientes de peso uno con quórum dos exige suficientes firmas válidas para llegar a dos. Esto solo protege la vía de firma prevista: revisa también cualquier clave maestra o clave regular habilitada. Prueba la recuperación en una red que no sea de producción antes de mover la autoridad.
- fr: Une signer list attribue des poids et un quorum. Par exemple, trois signataires indépendants de poids un, avec un quorum de deux, exigent assez de signatures valides pour atteindre deux. Cela ne protège que la voie de signature prévue : examinez aussi toute master key ou regular key activée. Testez la récupération sur un réseau hors production avant de déplacer l’autorité.
- de: Eine Signer List vergibt Gewichte und ein Quorum. Zum Beispiel verlangen drei unabhängige Signer mit Gewicht eins und Quorum zwei genug gültige Signaturen, um ein Gesamtgewicht von zwei zu erreichen. Das schützt nur den beabsichtigten Signierweg: Prüfe auch jeden aktivierten Master Key oder Regular Key. Teste die Wiederherstellung in einem Netzwerk, das nicht der Produktion dient, bevor du Befugnis verschiebst.
- ja: 署名者リスト（signer list）は、重みとクォーラム（quorum）を割り当てます。たとえば、重み1の独立した署名者3人とクォーラム2なら、2に達するだけの有効な署名が必要です。これは意図した署名経路だけを守ります。有効なマスターキー（master key）やレギュラーキー（regular key）も確認してください。権限を移す前に、本番以外のネットワークで復旧を試してください。
- ko: 서명자 목록(signer list)은 가중치와 서명 가중치 충족 기준(quorum)을 지정합니다. 예를 들어 독립된 서명자 세 명의 가중치가 각각 1이고 충족 기준이 2라면, 유효한 서명들의 가중치 합이 2 이상이어야 합니다. 이는 의도한 서명 경로만 보호합니다. 활성화된 마스터 키(master key)나 레귤러 키(regular key)도 검토하세요. 권한을 옮기기 전에 비운영 네트워크에서 복구를 시험하세요.
- zh-CN: 签名者列表（signer list）设置各签名者的权重和签名权重门槛（quorum）。例如，三位独立签名者的权重各为 1，门槛为 2，就需要有效签名的权重合计达到 2。这只保护预期的那条签名途径：也要检查任何已启用的主密钥（master key）或常规密钥（regular key）。在转移权限之前，先在非生产网络上测试恢复。
- hi: साइनर लिस्ट (signer list) वेट और कोरम (quorum) तय करती है। उदाहरण के लिए, वेट एक वाले तीन स्वतंत्र साइनर (signer) और कोरम दो का अर्थ है कि दो तक पहुँचने के लिए पर्याप्त वैध सिग्नेचर (signature) चाहिए। यह केवल इच्छित साइनिंग (signing) मार्ग की रक्षा करता है: चालू मास्टर की (master key) या रेगुलर की (regular key) भी देखें। अथॉरिटी ले जाने से पहले गैर-उत्पादन नेटवर्क पर रिकवरी का परीक्षण करें।
- ar: تعيّن قائمة الموقّعين (signer list) أوزاناً ونصاباً (quorum). مثلاً، ثلاثة موقّعين مستقلين بوزن واحد ونصاب اثنين يتطلب تواقيع صالحة كافية لبلوغ اثنين. هذا يحمي مسار التوقيع (signing) المقصود فقط: راجع أيضاً أي مفتاح رئيسي (master key) أو مفتاح عادي (regular key) مفعّل. اختبر الاستعادة على شبكة غير إنتاجية قبل نقل السلطة.
- sv: En signer list tilldelar vikter och ett quorum. Till exempel kräver tre oberoende signerare med vikt ett och quorum två tillräckligt många giltiga signaturer för att nå två. Det skyddar bara den avsedda signeringsvägen: granska också varje aktiverad master key eller regular key. Testa återställning i ett nätverk som inte är produktion innan du flyttar behörighet.

## `a-support-message-says-your-25-credi.f5084773`

- en: A support message says your 25 credits are stuck because your limit is only 100 and asks you to sign an unlimited limit. That explanation does not follow from the sample. Inspect the exact failure, issuer/network, authorization, freezes, destination and intended operation first. Increasing a limit is not a general repair for token problems.
- pt-BR: Uma mensagem de suporte diz que seus 25 créditos estão presos porque seu limite é só 100 e pede que você assine um limite ilimitado. Essa explicação não decorre do exemplo. Inspecione primeiro a falha exata, o emissor/rede, a autorização, os freezes, o destino e a operação pretendida. Aumentar um limite não é um conserto geral para problemas de token.
- es: Un mensaje de soporte dice que tus 25 créditos están atascados porque tu límite es solo 100 y te pide firmar un límite ilimitado. Esa explicación no se sigue del ejemplo. Inspecciona primero el fallo exacto, el emisor y la red, la autorización, las congelaciones, el destino y la operación prevista. Subir un límite no es un arreglo general para problemas de tokens.
- fr: Un message d’assistance dit que vos 25 crédits sont bloqués parce que votre limite n’est que de 100, et vous demande de signer une limite illimitée. Cette explication ne découle pas de l’exemple. Examinez d’abord l’échec exact, l’émetteur et le réseau, l’autorisation, les freezes, la destination et l’opération prévue. Augmenter une limite n’est pas une réparation générale des problèmes de jetons.
- de: Eine Support-Nachricht sagt, deine 25 Credits steckten fest, weil dein Limit nur 100 sei, und fordert dich auf, ein unbegrenztes Limit zu signieren. Diese Erklärung folgt nicht aus dem Beispiel. Prüfe zuerst den genauen Fehler, Emittent und Netzwerk, die Autorisierung, Freezes, das Ziel und den beabsichtigten Vorgang. Ein Limit zu erhöhen ist keine allgemeine Reparatur für Token-Probleme.
- ja: サポートのメッセージは、上限が100しかないので25クレジットが止まっていると言い、無制限の上限へ署名するよう求めています。その説明は、この例からは導けません。まず、正確な失敗、発行者とネットワーク、認可、フリーズ（freeze）、宛先、意図した操作を調べてください。上限を上げることは、トークンの問題一般を直す方法ではありません。
- ko: 지원 메시지가 한도가 100뿐이라 크레딧 25가 막혔다며 무제한 한도에 서명하라고 합니다. 그 설명은 이 예시에서 나오지 않습니다. 먼저 정확한 실패, 발행자/네트워크, 승인, 동결(freeze), 목적지, 의도한 작업을 살펴보세요. 한도를 올리는 것은 토큰 문제의 일반 수리가 아닙니다.
- zh-CN: 一条客服消息说，你的 25 积分被卡住了，因为你的限额只有 100，并要你签署一个无限额。这个解释并不能从该示例中得出。请先检查确切的失败、发行方/网络、授权、冻结（freeze）、目的地和预期操作。提高限额并不是代币问题的通用修理。
- hi: एक सहायता संदेश कहता है कि आपके 25 क्रेडिट अटके हैं क्योंकि आपकी लिमिट (limit) केवल 100 है, और असीमित लिमिट साइन करने को कहता है। वह व्याख्या नमूने से नहीं निकलती। पहले सटीक विफलता, जारीकर्ता/नेटवर्क, ऑथराइज़ेशन (authorization), फ़्रीज़ (freeze), गंतव्य और इच्छित कार्रवाई देखें। लिमिट बढ़ाना टोकन समस्याओं की सामान्य मरम्मत नहीं है।
- ar: تقول رسالة دعم إن أرصدتك الـ25 عالقة لأن حدك 100 فقط، وتطلب أن توقّع (signing) حداً غير محدود. هذا التفسير لا يلزم من المثال. افحص الفشل بالضبط والمُصدِر (issuer) والشبكة والتفويض (authorization) والتجميد (freeze) والوجهة والعملية المقصودة أولاً. رفع الحد ليس إصلاحاً عاماً لمشكلات الرموز.
- sv: Ett supportmeddelande säger att dina 25 krediter sitter fast för att din limit bara är 100 och ber dig signera en obegränsad limit. Den förklaringen följer inte av exemplet. Granska först det exakta felet, emittent/nätverk, auktorisering, freezes, destination och avsedd åtgärd. Att höja en limit är ingen allmän reparation för tokenproblem.

## `a-trust-line-records-a-relationship.41fdf4ce`

- en: A trust line records a relationship between accounts for one currency. “Trust” here does not mean the issuer has been approved as safe.
- pt-BR: Uma trust line registra uma relação entre contas para uma moeda. “Trust” aqui não significa que o emissor foi aprovado como seguro.
- es: Una línea de confianza registra una relación entre cuentas para una moneda. «Confianza» aquí no significa que el emisor haya sido aprobado como seguro.
- fr: Une trust line enregistre une relation entre des comptes pour une devise. « Trust » ici ne signifie pas que l’émetteur a été approuvé comme sûr.
- de: Eine Trust Line zeichnet eine Beziehung zwischen Konten für eine Währung auf. „Trust“ bedeutet hier nicht, dass der Emittent als sicher freigegeben wurde.
- ja: トラストライン（trust line）は、1つの通貨についてアカウント間の関係を記録します。ここでの「トラスト」は、発行者が安全だと承認されたという意味ではありません。
- ko: 트러스트 라인(trust line)은 한 통화에 대해 계정 사이의 관계를 기록합니다. 여기서 “trust”는 발행자가 안전하다고 승인되었다는 뜻이 아닙니다.
- zh-CN: 信任线（trust line）记录的是账户之间针对一种货币的关系。这里的“信任”并不表示该发行方已被认可为安全。
- hi: ट्रस्ट लाइन (trust line) एक मुद्रा के लिए खातों के बीच संबंध दर्ज करती है। यहाँ “Trust” का अर्थ यह नहीं कि जारीकर्ता (issuer) को सुरक्षित मानकर मंज़ूरी मिली है।
- ar: يسجّل خط الثقة (trust line) علاقة بين حسابين لعملة واحدة. «الثقة» هنا لا تعني أن المُصدِر (issuer) قد اعتُمد آمناً.
- sv: En trust line registrerar en relation mellan konton för en valuta. “Trust” betyder här inte att emittenten har godkänts som säker.

## `a-trustline-is-an-on-ledger-relation.5f24b5a6`

- en: A trustline is an on-ledger relationship between two accounts for one specific currency code.
- pt-BR: Uma trustline é uma relação no ledger entre duas contas para um código de moeda específico.
- es: Una línea de confianza es una relación en el ledger entre dos cuentas para un código de moneda concreto.
- fr: Une trustline est une relation sur le registre entre deux comptes pour un code de devise précis.
- de: Eine Trustline ist eine On-Ledger-Beziehung zwischen zwei Konten für einen bestimmten Währungscode.
- ja: トラストライン（trust line）は、1つの特定の通貨コードについて、2つのアカウントの間にあるレジャー上の関係です。
- ko: 트러스트 라인(trust line)은 하나의 특정 통화 코드에 대해 두 계정 사이의 원장 관계입니다.
- zh-CN: 信任线（trust line）是两个账户之间、针对一个具体货币代码的账本上关系。
- hi: ट्रस्टलाइन (trustline) एक विशिष्ट मुद्रा कोड के लिए दो खातों के बीच लेजर पर संबंध है।
- ar: خط الثقة (trust line) علاقة على السجل بين حسابين لرمز عملة محدد واحد.
- sv: En trustline är en on-ledger-relation mellan två konton för en specifik valutakod.

## `a-trustline-proves-a-token-is-safe-i.70f360f9`

- en: {s1} A trustline proves a token is safe.{br2}{s3} It only creates the account relationship needed to hold it.
- pt-BR: {s1} Uma trustline prova que um token é seguro.{br2}{s3} Ela só cria a relação de conta necessária para guardá-lo.
- es: {s1} Una línea de confianza demuestra que un token es seguro.{br2}{s3} Solo crea la relación de cuenta necesaria para tenerlo.
- fr: {s1} Une trustline prouve qu’un jeton est sûr.{br2}{s3} Elle crée seulement la relation de compte nécessaire pour le détenir.
- de: {s1} Eine Trustline beweist, dass ein Token sicher ist.{br2}{s3} Sie stellt nur die Kontobeziehung her, die nötig ist, um ihn zu halten.
- ja: {s1} トラストライン（trust line）は、トークンが安全だと証明する。{br2}{s3} それは、そのトークンを保有するために必要なアカウントの関係を作るだけです。
- ko: {s1} 트러스트 라인은 토큰이 안전하다는 것을 증명합니다.{br2}{s3} 그것은 보유에 필요한 계정 관계를 만들 뿐입니다.
- zh-CN: {s1} 信任线（trust line）能证明代币是安全的。{br2}{s3}它只建立持有该代币所需的账户关系。
- hi: {s1} ट्रस्टलाइन (trustline) साबित करती है कि टोकन सुरक्षित है।{br2}{s3} यह केवल उसे रखने के लिए ज़रूरी खाता संबंध बनाती है।
- ar: {s1} خط الثقة (trust line) يثبت أن الرمز آمن.{br2}{s3} هو ينشئ فقط علاقة الحساب اللازمة لحيازته.
- sv: {s1} En trustline bevisar att en token är säker.{br2}{s3} Den skapar bara den kontorelation som behövs för att hålla den.

## `a-trustline-tells-xrpl-that-your-acc.0ac7c82b`

- en: A trustline tells XRPL that your account is willing to hold an issued asset connected to a specific issuer. It can include a limit and other settings. $XRP doesn’t use trustlines because it’s native to the ledger.
- pt-BR: Uma trustline diz ao XRPL que sua conta aceita guardar um ativo emitido ligado a um emissor específico. Ela pode incluir um limite e outras configurações. $XRP não usa trustlines porque é nativo do ledger.
- es: Una línea de confianza le dice a XRPL que tu cuenta está dispuesta a tener un activo emitido ligado a un emisor concreto. Puede incluir un límite y otros ajustes. $XRP no usa líneas de confianza porque es nativo del ledger.
- fr: Une trustline indique à XRPL que votre compte est prêt à détenir un actif émis lié à un émetteur précis. Elle peut inclure une limite et d’autres réglages. $XRP n’utilise pas de trustlines, parce qu’il est natif au registre.
- de: Eine Trustline sagt XRPL, dass dein Konto bereit ist, ein emittiertes Asset zu halten, das mit einem bestimmten Emittenten verbunden ist. Sie kann ein Limit und weitere Einstellungen enthalten. $XRP nutzt keine Trustlines, weil es nativ zum Ledger gehört.
- ja: トラストライン（trust line）は、特定の発行者につながる発行資産を、あなたのアカウントが保有してもよいとXRPLに伝えます。上限や他の設定を含められます。$XRPはレジャーのネイティブ資産なので、トラストラインを使いません。
- ko: 트러스트 라인(trust line)은 특정 발행자에 연결된 발행 자산을 계정이 보유할 의사가 있다고 XRPL에 알립니다. 한도와 다른 설정이 포함될 수 있습니다. $XRP는 원장 네이티브이므로 트러스트 라인을 쓰지 않습니다.
- zh-CN: 信任线（trust line）告诉 XRPL：你的账户愿意持有与某个特定发行方相连的发行资产。它可以包含限额和其他设置。$XRP 不使用信任线（trust line），因为它是这本账本原生的。
- hi: ट्रस्टलाइन (trustline) XRPL को बताती है कि आपका खाता किसी विशिष्ट जारीकर्ता (issuer) से जुड़ी जारी परिसंपत्ति रखने को तैयार है। इसमें लिमिट (limit) और अन्य सेटिंग हो सकती हैं। $XRP ट्रस्टलाइन का उपयोग नहीं करता क्योंकि वह लेजर का मूल है।
- ar: يخبر خط الثقة (trust line) شبكة XRPL أن حسابك مستعد لحيازة أصل مُصدَر مرتبط بمُصدِر (issuer) محدد. يمكن أن يتضمن حداً وإعدادات أخرى. لا يستخدم $XRP خطوط الثقة (trust line) لأنه أصلي في السجل.
- sv: En trustline talar om för XRPL att ditt konto är villigt att hålla en emitterad tillgång kopplad till en specifik emittent. Den kan innehålla en limit och andra inställningar. $XRP använder inte trustlines eftersom det är ledgerns native-tillgång.

## `a-xaman-payload-is-a-signing-request.d7a646f5`

- en: A Xaman payload is a signing request. Your product should first explain the action, network, signing account, exact asset, recipient and amount or permissions. A sign-in identifies an account; it is not a payment. Never ask users to paste a seed, secret numbers or a private key into your page.
- pt-BR: Um payload do Xaman é um pedido de assinatura. Seu produto deve primeiro explicar a ação, a rede, a conta que assina, o ativo exato, o destinatário e a quantia ou as permissões. Um sign-in identifica uma conta; não é um pagamento. Nunca peça que usuários colem uma seed, números secretos ou uma chave privada na sua página.
- es: Un payload de Xaman es una solicitud de firma. Tu producto debe explicar primero la acción, la red, la cuenta que firma, el activo exacto, el destinatario y la cantidad o los permisos. Un inicio de sesión identifica una cuenta; no es un pago. Nunca pidas a los usuarios que peguen una semilla, números secretos o una clave privada en tu página.
- fr: Un payload Xaman est une demande de signature. Votre produit doit d’abord expliquer l’action, le réseau, le compte signataire, l’actif exact, le destinataire et le montant ou les permissions. Un sign-in identifie un compte ; ce n’est pas un paiement. Ne demandez jamais aux utilisateurs de coller un seed, des nombres secrets ou une clé privée dans votre page.
- de: Ein Xaman-Payload ist eine Signieranfrage. Dein Produkt sollte zuerst die Aktion, das Netzwerk, das signierende Konto, das genaue Asset, den Empfänger und den Betrag oder die Berechtigungen erklären. Ein Sign-in identifiziert ein Konto; es ist keine Zahlung. Fordere Nutzer niemals auf, einen Seed, geheime Zahlen oder einen Private Key in deine Seite einzufügen.
- ja: Xamanのペイロードは、署名リクエスト（signing request）です。プロダクトはまず、操作、ネットワーク、署名するアカウント、正確な資産、受取人、金額または権限を説明すべきです。サインインはアカウントを識別します。支払いではありません。シード（seed）、秘密の番号、秘密鍵を、あなたのページへ貼り付けさせないでください。
- ko: Xaman 페이로드는 서명 요청입니다. 제품은 먼저 동작, 네트워크, 서명 계정, 정확한 자산, 받는 쪽, 금액 또는 권한을 설명해야 합니다. 로그인은 계정을 식별하는 것이지 지급이 아닙니다. 사용자에게 시드(seed), 복구용 비밀 숫자(secret numbers), 개인 키를 페이지에 붙여 넣으라고 요청하지 마세요.
- zh-CN: Xaman 载荷（payload）是一条签名请求。你的产品应当先说明这一动作、网络、签名账户、确切资产、接收方，以及金额或权限。SignIn 用来识别一个账户；它不是一笔支付。绝不要让用户把种子（seed）、秘密数字或私钥粘贴到你的页面上。
- hi: Xaman पेलोड (payload) एक साइनिंग (signing) अनुरोध है। आपके उत्पाद को पहले कार्रवाई, नेटवर्क, साइनिंग खाता, सटीक परिसंपत्ति, प्राप्तकर्ता और राशि या अनुमतियाँ समझानी चाहिए। साइन-इन खाते की पहचान करता है; वह भुगतान नहीं है। उपयोगकर्ताओं से कभी सीड (seed), गुप्त संख्याएँ या प्राइवेट की (private key) अपने पृष्ठ में चिपकाने को न कहें।
- ar: حمولة Xaman (payload) هي طلب توقيع (signing). ينبغي أن يشرح منتجك أولاً الإجراء والشبكة وحساب التوقيع والأصل بالضبط والمستلم والمبلغ أو الصلاحيات. تسجيل الدخول يحدّد حساباً؛ وليس دفعة. لا تطلب من المستخدمين أبداً لصق بذرة (seed) أو أرقام سرية أو مفتاح خاص (private key) في صفحتك.
- sv: En Xaman-payload är en signeringsbegäran. Din produkt bör först förklara åtgärden, nätverket, det signerande kontot, den exakta tillgången, mottagaren och beloppet eller behörigheterna. En inloggning identifierar ett konto; den är inte en betalning. Be aldrig användare att klistra in en seed, hemliga nummer eller en privat nyckel på din sida.

## `activate-the-trustline-and-watch-the.bfd64ab7`

- en: Activate the trustline and watch the relationship form.
- pt-BR: Ative a trustline e observe a relação se formar.
- es: Activa la línea de confianza y observa cómo se forma la relación.
- fr: Activez la trustline et regardez la relation se former.
- de: Aktiviere die Trustline und beobachte, wie die Beziehung entsteht.
- ja: トラストライン（trust line）を有効にし、関係ができる様子を見てください。
- ko: 트러스트 라인을 활성화하고 관계가 생기는 것을 보세요.
- zh-CN: 激活信任线（trust line），并看着这层关系形成。
- hi: ट्रस्टलाइन (trustline) सक्रिय करें और संबंध बनते देखें।
- ar: فعّل خط الثقة (trust line) وراقب تكوّن العلاقة.
- sv: Aktivera trustline och se relationen bildas.

## `add-a-control-column-note-whether-is.b0a44ba6`

- en: Add a control column. Note whether issuer authorization is required and granted, whether freeze restrictions exist, and what the relevant ripple settings are. Unknown is a valid result: it means you need evidence, not a guessed default.
- pt-BR: Acrescente uma coluna de controle. Anote se a autorização do emissor é exigida e se foi concedida, se existem restrições de freeze e quais são as configurações de ripple relevantes. Desconhecido é um resultado válido: significa que você precisa de evidência, não de um padrão adivinhado.
- es: Agrega una columna de controles. Anota si la autorización del emisor es obligatoria y si está concedida, si existen restricciones de congelación y cuáles son los ajustes de rippling relevantes. Desconocido es un resultado válido: significa que necesitas evidencia, no un valor supuesto.
- fr: Ajoutez une colonne de contrôle. Notez si l’autorisation de l’émetteur est exigée et accordée, si des restrictions de freeze existent, et quels sont les réglages ripple concernés. Inconnu est un résultat valide : cela veut dire qu’il vous faut une preuve, pas une valeur par défaut devinée.
- de: Ergänze eine Spalte für Kontrollen. Notiere, ob eine Emittenten-Autorisierung nötig und erteilt ist, ob Freeze-Beschränkungen bestehen und wie die betreffenden Ripple-Einstellungen lauten. Unbekannt ist ein gültiges Ergebnis: Es bedeutet, dass du Nachweise brauchst, keine geratene Vorgabe.
- ja: 管理の列を追加してください。発行者の認可が必要か、付与されているか、フリーズ（freeze）の制限があるか、関係するリップリング（rippling）の設定は何かをメモします。不明は有効な結果です。推測した既定値ではなく、証拠が必要だという意味です。
- ko: 제어 열을 추가하세요. 발행자 승인이 필요하고 부여되었는지, 동결(freeze) 제한이 있는지, 관련 리플링(rippling) 설정이 무엇인지 적으세요. 알 수 없음도 유효한 결과입니다. 추측한 기본값이 아니라 증거가 필요하다는 뜻입니다.
- zh-CN: 加一列控制项。记下发行方授权是否被要求、是否已授予，是否存在冻结（freeze）限制，以及相关的余额流转（rippling）设置是什么。未知是有效结果：它表示你需要证据，而不是一个猜出来的默认值。
- hi: एक नियंत्रण कॉलम जोड़ें। नोट करें कि जारीकर्ता ऑथराइज़ेशन (authorization) ज़रूरी है और दी गई है या नहीं, फ़्रीज़ (freeze) प्रतिबंध हैं या नहीं, और संबंधित रिपल सेटिंग क्या हैं। अज्ञात वैध परिणाम है: इसका अर्थ है साक्ष्य चाहिए, अनुमानित डिफ़ॉल्ट नहीं।
- ar: أضف عمود تحكم. دوّن ما إذا كان تفويض المُصدِر (authorization) مطلوباً وممنوحاً، وما إذا كانت قيود التجميد (freeze) موجودة، وما إعدادات التمرير (rippling) ذات الصلة. «غير معروف» نتيجة صالحة: تعني أنك تحتاج دليلاً، لا افتراضاً مخمَّناً.
- sv: Lägg till en kontrollkolumn. Notera om emittentauktorisering krävs och är beviljad, om freeze-begränsningar finns, och vilka relevanta ripple-inställningar som gäller. Okänt är ett giltigt resultat: det betyder att du behöver bevis, inte en gissad standard.

## `adds-something-new-example-the-amm-a.39d37cbc`

- en: Adds something new. Example: the AMM amendment added automated market makers to the XRPL. It was enabled on 2024-03-22.
- pt-BR: Acrescenta algo novo. Exemplo: o amendment AMM adicionou formadores de mercado automatizados ao XRPL. Ele foi ativado em 2024-03-22.
- es: Añade algo nuevo. Ejemplo: la enmienda AMM añadió creadores de mercado automatizados a XRPL. Se activó el 2024-03-22.
- fr: Ajoute quelque chose de nouveau. Exemple : l’amendment AMM a ajouté les teneurs de marché automatisés au XRPL. Il a été activé le 2024-03-22.
- de: Fügt etwas Neues hinzu. Beispiel: Das Amendment AMM fügte dem XRPL automatisierte Market Maker hinzu. Es wurde am 2024-03-22 aktiviert.
- ja: 新しいものを加えます。例：AMMというamendmentは、自動マーケットメーカーをXRPLに加えました。これは2024-03-22に有効になりました。
- ko: 새로운 것을 더합니다. 예: AMM 아멘드먼트는 XRPL에 자동화된 마켓 메이커를 추가했습니다. 이 아멘드먼트는 2024-03-22에 활성화되었습니다.
- zh-CN: 增加新东西。例如：AMM 修正案为 XRPL 增加了自动做市商。它于 2024-03-22 启用。
- hi: कुछ नया जोड़ती है। उदाहरण: AMM संशोधन ने XRPL में ऑटोमेटेड मार्केट मेकर जोड़े। यह 2024-03-22 को सक्षम हुआ।
- ar: تضيف شيئاً جديداً. مثال: أضاف تعديل AMM صانعي السوق الآليين إلى XRPL. وقد فُعِّل في 2024-03-22.
- sv: Lägger till något nytt. Exempel: AMM-amendmentet lade till automatiska marknadsgaranter på XRPL. Det aktiverades 2024-03-22.

## `amm-fee.8a9bd5c7`

- en: AMM fee %
- pt-BR: Taxa do AMM %
- es: Comisión del AMM %
- fr: Frais AMM %
- de: AMM-Gebühr %
- ja: AMM手数料 %
- ko: AMM 수수료 %
- zh-CN: AMM 费用 %
- hi: AMM फ़ीस %
- ar: رسم AMM %
- sv: AMM-avgift %

## `amms-and-slippage.da4418e3`

- en: AMMs and slippage
- pt-BR: AMMs e slippage
- es: AMM y deslizamiento
- fr: AMM et slippage
- de: AMMs und Slippage
- ja: AMMとスリッページ
- ko: AMM과 슬리피지
- zh-CN: AMM 与滑点
- hi: AMM और स्लिपेज (slippage)
- ar: AMM والانزلاق (slippage)
- sv: AMM:er och slippage

## `an-account-becomes-active-on-ledger.93d4ca9b`

- en: An account becomes active on-ledger when it receives enough $XRP to meet the current reserve.
- pt-BR: Uma conta fica ativa no ledger quando recebe $XRP suficiente para cobrir a reserva atual.
- es: Una cuenta se activa en el ledger cuando recibe suficiente $XRP para cubrir la reserva actual.
- fr: Un compte devient actif sur le registre lorsqu’il reçoit assez de $XRP pour couvrir la réserve actuelle.
- de: Ein Konto wird im Ledger aktiv, wenn es genug $XRP erhält, um die aktuelle Reserve zu erfüllen.
- ja: アカウントは、現在のリザーブ（reserve）を満たすだけの$XRPを受け取ると、レジャー上で有効になります。
- ko: 계정은 현재 준비금을 충족할 만큼 $XRP를 받으면 원장에서 활성화됩니다.
- zh-CN: 账户收到足够的 $XRP、达到当前准备金（reserve）时，才会在账本上变为活动状态。
- hi: खाता लेजर पर तब सक्रिय होता है जब उसे वर्तमान रिज़र्व (reserve) पूरा करने जितना $XRP मिलता है।
- ar: يصبح الحساب نشطاً على السجل عندما يتلقى ما يكفي من $XRP للوفاء بالاحتياطي (reserve) الحالي.
- sv: Ett konto blir aktivt on-ledger när det tar emot tillräckligt med $XRP för att möta den aktuella reserven.

## `an-amm-holds-two-assets-in-a-pool-an.45dadf03`

- en: An AMM holds two assets in a pool and prices swaps from pool balances.
- pt-BR: Um AMM guarda dois ativos num pool e define o preço dos swaps a partir dos saldos do pool.
- es: Un AMM tiene dos activos en un pool y pone precio a los intercambios a partir de los saldos del pool.
- fr: Un AMM détient deux actifs dans un pool et fixe le prix des swaps à partir des soldes du pool.
- de: Ein AMM hält zwei Assets in einem Pool und bepreist Swaps aus den Poolsalden.
- ja: AMMはプールに2つの資産を保有し、プールの残高からスワップの価格を決めます。
- ko: AMM은 풀에 자산 두 개를 보유하고, 풀 잔액으로 스왑 가격을 정합니다.
- zh-CN: AMM 在一个池中持有两种资产，并根据池内余额为兑换定价。
- hi: AMM पूल में दो परिसंपत्तियाँ रखता है और स्वैप की कीमत पूल बैलेंस से लगाता है।
- ar: يحتفظ AMM بأصلين في مجمع ويسعّر المبادلات من أرصدة المجمع.
- sv: En AMM håller två tillgångar i en pool och prissätter byten utifrån poolens saldon.

## `an-attempt-to-remove-usable-account.dbb3b496`

- en: An attempt to remove usable account signing authority. Treat it as a permanent loss-of-control decision, not a safety rating.
- pt-BR: Uma tentativa de remover a autoridade de assinatura utilizável da conta. Trate isso como uma decisão permanente de perda de controle, não como uma nota de segurança.
- es: Un intento de quitar la autoridad de firma utilizable de la cuenta. Trátalo como una decisión de pérdida permanente de control, no como una calificación de seguridad.
- fr: Une tentative de retirer l’autorité de signature utilisable du compte. Traitez-la comme une décision de perte de contrôle permanente, pas comme une note de sûreté.
- de: Ein Versuch, nutzbare Signierbefugnis eines Kontos zu entfernen. Behandle ihn als dauerhafte Entscheidung über den Verlust der Kontrolle, nicht als Sicherheitsbewertung.
- ja: 使えるアカウントの署名権限を取り除こうとする試みです。安全評価ではなく、制御を永久に失う判断として扱ってください。
- ko: 사용할 수 있는 계정 서명 권한을 제거하려는 시도입니다. 안전 등급이 아니라, 통제를 영구히 잃는 결정으로 다루세요.
- zh-CN: 试图移除账户可用的签名权限。把它当作永久失去控制权的决定，而不是安全评级。
- hi: खाते की उपयोगी साइनिंग अथॉरिटी (signing authority) हटाने का प्रयास। इसे नियंत्रण के स्थायी नुकसान का निर्णय मानें, सुरक्षा रेटिंग नहीं।
- ar: محاولة إزالة سلطة التوقيع (signing) القابلة للاستخدام في الحساب. عاملها كقرار بفقدان التحكم بشكل دائم، لا كتقييم أمان.
- sv: Ett försök att ta bort användbar signeringsbehörighet för kontot. Behandla det som ett permanent beslut om förlorad kontroll, inte som ett säkerhetsbetyg.

## `an-explorer-asks-for-a-signature-jus.626777f6`

- en: An explorer asks for a signature just to inspect a public trust line. Is that necessary for reading?
- pt-BR: Um explorer pede uma assinatura só para inspecionar uma trust line pública. Isso é necessário para ler?
- es: Un explorador pide una firma solo para inspeccionar una línea de confianza pública. ¿Eso es necesario para leer?
- fr: Un explorateur demande une signature seulement pour inspecter une trust line publique. Est-ce nécessaire pour lire ?
- de: Ein Explorer verlangt eine Signatur, nur um eine öffentliche Trust Line anzusehen. Ist das zum Lesen nötig?
- ja: エクスプローラーが、公開のトラストライン（trust line）を見るためだけに署名を求めています。読むために必要ですか？
- ko: 탐색기가 공개 트러스트 라인(trust line)을 보기만 하는데 서명을 요구합니다. 읽는 데 그것이 필요한가요?
- zh-CN: 一个账本浏览器（explorer）仅仅为了查看一条公开的信任线（trust line）就要求签名。阅读有必要这样吗？
- hi: एक एक्सप्लोरर सार्वजनिक ट्रस्ट लाइन (trust line) देखने भर के लिए सिग्नेचर (signature) माँगता है। क्या पढ़ने के लिए यह ज़रूरी है?
- ar: يطلب مستكشف توقيعاً (signing) لمجرد فحص خط ثقة (trust line) عام. هل ذلك ضروري للقراءة؟
- sv: En explorer ber om en signatur bara för att granska en publik trust line. Behövs det för att läsa?

## `an-nft-doesn-t-always-equal-one-owne.12e690f6`

- en: An NFT doesn’t always equal one owner-reserve item. XRPL stores NFTs in NFTokenPage objects, and each page can hold multiple NFTs. Don’t count individual NFTs as individual reserve objects.
- pt-BR: Um NFT nem sempre equivale a um item de reserva do dono. O XRPL guarda NFTs em objetos NFTokenPage, e cada página pode conter vários NFTs. Não conte NFTs individuais como objetos de reserva individuais.
- es: Un NFT no siempre equivale a un objeto de reserva de propietario. XRPL guarda los NFT en objetos NFTokenPage, y cada página puede contener varios NFT. No cuentes los NFT individuales como objetos de reserva individuales.
- fr: Un NFT ne correspond pas toujours à un seul objet de réserve du propriétaire. XRPL range les NFT dans des objets NFTokenPage, et chaque page peut contenir plusieurs NFT. Ne comptez pas les NFT un par un comme des objets de réserve séparés.
- de: Ein NFT ist nicht immer ein einzelnes Owner-Reserve-Objekt. XRPL speichert NFTs in NFTokenPage-Objekten, und jede Seite kann mehrere NFTs halten. Zähle einzelne NFTs nicht als einzelne Reserve-Objekte.
- ja: NFTが、常に所有者リザーブの項目1つに対応するわけではありません。XRPLはNFTをNFTokenPageオブジェクトに格納し、1ページに複数のNFTを入れられます。個々のNFTを、個々のリザーブオブジェクトとして数えないでください。
- ko: NFT 하나가 항상 소유 준비금 항목 하나는 아닙니다. XRPL은 NFT를 NFTokenPage 오브젝트에 저장하며, 한 페이지에 NFT가 여러 개 들어갈 수 있습니다. 개별 NFT를 개별 준비금 오브젝트로 세지 마세요.
- zh-CN: 一个 NFT 并不总是等于一项所有者准备金对象。XRPL 把 NFT 存放在 NFTokenPage 对象里，每一页可以容纳多个 NFT。不要把单个 NFT 当成单个准备金对象来计数。
- hi: NFT हमेशा एक मालिक-रिज़र्व (owner reserve) वस्तु के बराबर नहीं होता। XRPL NFT को NFTokenPage वस्तुओं में रखता है, और हर पेज कई NFT रख सकता है। अलग-अलग NFT को अलग रिज़र्व वस्तुएँ न गिनें।
- ar: لا يساوي NFT دائماً عنصر احتياطي مالك واحد. تخزّن XRPL رموز NFT في عناصر NFTokenPage، ويمكن لكل صفحة أن تحمل عدة NFT. لا تعد كل NFT عنصراً احتياطياً مستقلاً.
- sv: En NFT motsvarar inte alltid ett ägarreservobjekt. XRPL lagrar NFT:er i NFTokenPage-objekt, och varje sida kan hålla flera NFT:er. Räkna inte enskilda NFT:er som enskilda reservobjekt.

## `an-xrpl-nft-is-a-unique-on-ledger-to.e0bd5a2f`

- en: An XRPL NFT is a unique on-ledger token with its own identifier, flags, issuer, taxon, sequence, and optional transfer fee.
- pt-BR: Um NFT do XRPL é um token único no ledger, com o próprio identificador, flags, emissor, taxon, sequência e taxa de transferência opcional.
- es: Un NFT de XRPL es un token único en el ledger, con su propio identificador, flags, emisor, taxon, secuencia y comisión de transferencia opcional.
- fr: Un NFT XRPL est un jeton unique sur le registre, avec son propre identifiant, ses flags, son émetteur, son taxon, sa séquence et des frais de transfert facultatifs.
- de: Ein XRPL-NFT ist ein eindeutiges Token im Ledger mit eigener Kennung, eigenen Flags, Emittent, Taxon, Sequence und optionaler Transfergebühr.
- ja: XRPLのNFTは、独自の識別子、フラグ（flags）、発行者、taxon、シーケンス、任意の移転手数料を持つ、レジャー上の一意のトークンです。
- ko: XRPL NFT는 고유 식별자, 플래그(flags), 발행자, 택손(taxon), 시퀀스, 선택적 전송 수수료를 가진 원장 위의 고유 토큰입니다.
- zh-CN: XRPL NFT 是一枚独特的账本上代币，带有自己的标识、标志（flags）、发行方、分类码（taxon）、序列号（sequence），以及可选的转让费。
- hi: XRPL NFT एक अनोखा लेजर-पर टोकन है, जिसकी अपनी पहचान, फ़्लैग (flags), जारीकर्ता (issuer), टैक्सन (taxon), सीक्वेंस (sequence) और वैकल्पिक ट्रांसफ़र फ़ीस होती है।
- ar: NFT على XRPL رمز فريد على السجل له معرّفه وأعلامه (flags) ومُصدِره (issuer) وتصنيفه (taxon) وتسلسله (sequence) ورسم نقل اختياري.
- sv: En XRPL-NFT är en unik on-ledger-token med egen identifierare, flaggor, emittent, taxon, sekvens och valfri överföringsavgift.

## `are-read-only-learning-material-with.acd12af2`

- en: {s1} are read-only learning material with fictional examples and local quiz feedback. {s2} is a separate ledger for later implementation rehearsal; its test assets do not pay Mainnet bills. {s3} carries real assets and consequences. Devnet can include experimental changes; success there does not establish Mainnet availability. Do not reuse real secrets in experiments. Check {s4} and the actual target amendment status before implementation.
- pt-BR: {s1} são material de aprendizado somente leitura, com exemplos fictícios e retorno local de quiz. {s2} é um ledger separado para um ensaio posterior de implementação; os ativos de teste dele não pagam despesas da Mainnet. {s3} carrega ativos reais e consequências. Devnet pode incluir mudanças experimentais; sucesso ali não estabelece disponibilidade na Mainnet. Não reutilize segredos reais em experimentos. Confira {s4} e o status real do amendment alvo antes da implementação.
- es: {s1} son material de aprendizaje de solo lectura, con ejemplos ficticios y respuesta local del cuestionario. {s2} es un ledger aparte para ensayar la implementación más adelante; sus activos de prueba no pagan cuentas de Mainnet. {s3} lleva activos reales y consecuencias. Devnet puede incluir cambios experimentales; el éxito allí no establece disponibilidad en Mainnet. No reutilices secretos reales en experimentos. Revisa {s4} y el estado real de la enmienda objetivo antes de implementar.
- fr: {s1} sont du matériel d’apprentissage en lecture seule, avec des exemples fictifs et un retour de quiz local. {s2} est un registre séparé pour une répétition de mise en œuvre plus tard ; ses actifs de test ne règlent pas de factures Mainnet. {s3} porte de vrais actifs et de vraies conséquences. Devnet peut inclure des changements expérimentaux ; un succès là-bas n’établit pas la disponibilité sur Mainnet. Ne réutilisez pas de vrais secrets dans les expériences. Vérifiez {s4} et l’état réel de l’amendment visé avant la mise en œuvre.
- de: {s1} sind nur lesbares Lernmaterial mit fiktiven Beispielen und lokalem Quiz-Feedback. {s2} ist ein separates Ledger für spätere Umsetzungsproben; seine Test-Assets begleichen keine Mainnet-Rechnungen. Bei {s3} geht es um echte Assets und reale Folgen. Devnet kann experimentelle Änderungen enthalten; Erfolg dort begründet keine Verfügbarkeit auf Mainnet. Verwende echte Geheimnisse nicht erneut in Experimenten. Prüfe {s4} und den tatsächlichen Amendment-Status des Zielnetzwerks vor der Umsetzung.
- ja: {s1}は、架空の例と、この画面だけのクイズ結果を含む、読み取り専用の学習資料です。{s2}は、あとで実装をリハーサルするための別のレジャーです。そのテスト資産でMainnetの請求は支払えません。{s3}では実資産を扱い、実際の影響が生じます。Devnetには実験的な変更が含まれることがあり、そこでの成功はMainnetで使えることを示しません。実験で本物の秘密情報を使い回さないでください。実装の前に{s4}と、対象のamendmentの実際の状態を確認してください。
- ko: {s1} — 허구의 예시와 이 페이지 안 퀴즈 피드백만 있는 읽기 전용 학습 자료입니다. {s2} — 이후 구현을 연습하는 별도 원장입니다. 그 테스트 자산으로 Mainnet 청구를 결제하지 않습니다. {s3} — 실제 자산과 결과가 있습니다. Devnet에는 실험적 변경이 있을 수 있으며, 거기에서의 성공이 Mainnet에서 쓸 수 있음을 보장하지는 않습니다. 실험에 실제 비밀을 재사용하지 마세요. 구현 전에 {s4}와 실제 대상 아멘드먼트의 상태를 확인하세요.
- zh-CN: {s1}是只读学习材料，带有虚构示例和本页测验反馈。{s2}是供日后实现演练的另一条账本；其中的测试资产不能支付 Mainnet 的账单。{s3}承载真实资产和真实后果。Devnet 可以包含实验性变更；在那里成功并不说明 Mainnet 可用。不要在实验中复用真实秘密。实现之前，请查看{s4}以及目标修正案（amendment）的实际状态。
- hi: {s1} काल्पनिक उदाहरणों और स्थानीय क्विज़ फ़ीडबैक वाली केवल-पढ़ने की सीखने की सामग्री हैं। {s2} बाद के कार्यान्वयन अभ्यास के लिए एक अलग लेजर है; इसके परीक्षण एसेट Mainnet के बिल नहीं चुकाते। {s3} असली परिसंपत्तियाँ और परिणाम रखता है। Devnet में प्रयोगात्मक बदलाव हो सकते हैं; वहाँ की सफलता Mainnet पर उपलब्धता स्थापित नहीं करती। प्रयोगों में असली सीक्रेट (secret) दोबारा इस्तेमाल न करें। लागू करने से पहले {s4} और वास्तविक लक्षित संशोधन (amendment) की स्थिति जाँचें।
- ar: {s1} مادة تعليمية للقراءة فقط بأمثلة خيالية وتغذية راجعة محلية للاختبار. {s2} سجل منفصل للتدرب على التنفيذ لاحقاً؛ وأصوله التجريبية لا تدفع فواتير Mainnet. {s3} يحمل أصولاً حقيقية وعواقب. يمكن أن يتضمن Devnet تغييرات تجريبية؛ والنجاح هناك لا يثبت التوفر على Mainnet. لا تعِد استخدام الأسرار الحقيقية في التجارب. تحقق من {s4} ومن حالة التعديل (amendment) الفعلية للهدف قبل التنفيذ.
- sv: {s1} är skrivskyddat läromaterial med fiktiva exempel och lokal quizåterkoppling. {s2} är en separat ledger för senare implementationsövning; dess testtillgångar betalar inte Mainnet-räkningar. {s3} bär verkliga tillgångar och konsekvenser. Devnet kan innehålla experimentella ändringar; framgång där bevisar inte tillgänglighet på Mainnet. Återanvänd inte verkliga hemligheter i experiment. Kontrollera {s4} och den faktiska amendment-statusen i målnätverket före implementation.

## `ask-whether-the-task-needs-a-trust-l.0a67f2fc`

- en: Ask whether the task needs a trust line at all. Reading a public record needs no signature. Receiving native XRP needs no trust line. Avoid adding a setting just because an advertisement labels it mandatory.
- pt-BR: Pergunte se a tarefa precisa de uma trust line. Ler um registro público não exige assinatura. Receber XRP nativo não exige trust line. Evite acrescentar uma configuração só porque um anúncio diz que ela é obrigatória.
- es: Pregunta si la tarea necesita una línea de confianza. Leer un registro público no exige firma. Recibir XRP nativo no exige línea de confianza. Evita agregar un ajuste solo porque un anuncio lo marque como obligatorio.
- fr: Demandez si la tâche a besoin d’une trust line. Lire un enregistrement public ne demande pas de signature. Recevoir du XRP natif ne demande pas de trust line. Évitez d’ajouter un réglage seulement parce qu’une publicité le dit obligatoire.
- de: Frag, ob die Aufgabe überhaupt eine Trust Line braucht. Einen öffentlichen Datensatz zu lesen braucht keine Signatur. Natives XRP zu empfangen braucht keine Trust Line. Füge eine Einstellung nicht nur hinzu, weil eine Werbung sie als verpflichtend bezeichnet.
- ja: その作業にトラストライン（trust line）がそもそも必要かを尋ねてください。公開記録を読むのに署名は不要です。ネイティブのXRPを受け取るのにトラストラインは不要です。広告が必須と書いているからといって、設定を追加しないでください。
- ko: 그 작업에 트러스트 라인(trust line)이 필요한지부터 묻으세요. 공개 기록을 읽는 데는 서명이 필요 없습니다. 네이티브 XRP를 받는 데는 트러스트 라인이 필요 없습니다. 광고가 필수라고 붙였다는 이유만으로 설정을 추가하지 마세요.
- zh-CN: 先问这项任务到底需不需要信任线（trust line）。阅读公开记录不需要签名。接收原生 XRP 不需要信任线（trust line）。不要只因为广告把它标成必需，就去添加一项设置。
- hi: पूछें कि कार्य को ट्रस्ट लाइन (trust line) की ज़रूरत है भी या नहीं। सार्वजनिक रिकॉर्ड पढ़ने के लिए सिग्नेचर (signature) नहीं चाहिए। मूल XRP पाने के लिए ट्रस्ट लाइन नहीं चाहिए। कोई सेटिंग केवल इसलिए न जोड़ें कि विज्ञापन उसे अनिवार्य कहता है।
- ar: اسأل هل تحتاج المهمة إلى خط ثقة (trust line) أصلاً. قراءة سجل عام لا تحتاج توقيعاً (signing). استلام XRP الأصلي لا يحتاج خط ثقة (trust line). تجنب إضافة إعداد لمجرد أن إعلاناً يصفه بأنه إلزامي.
- sv: Fråga om uppgiften över huvud taget behöver en trust line. Att läsa en publik post kräver ingen signatur. Att ta emot native XRP kräver ingen trust line. Lägg inte till en inställning bara för att en annons kallar den obligatorisk.

## `assume-a-leaked-seed-is-permanently.0fc76985`

- en: Assume a leaked seed is permanently compromised.
- pt-BR: Trate uma seed vazada como comprometida de forma permanente.
- es: Da por hecho que una semilla filtrada queda comprometida de forma permanente.
- fr: Considérez un seed divulgué comme compromis de façon permanente.
- de: Gehe davon aus, dass ein geleakter Seed dauerhaft kompromittiert ist.
- ja: 漏えいしたシード（seed）は、永久に安全性が失われたものとみなしてください。
- ko: 유출된 시드(seed)는 영구히 노출된 것으로 보세요.
- zh-CN: 把泄露的种子（seed）视为已经永久失密。
- hi: मानकर चलें कि लीक हुआ सीड (seed) स्थायी रूप से असुरक्षित हो चुका है।
- ar: افترض أن البذرة (seed) المسربة مخترقة بشكل دائم.
- sv: Utgå från att en läckt seed är permanent komprometterad.

## `authorization-may-be-required-by-an.060da144`

- en: Authorization may be required by an issuer before a holder can hold its currency. Freeze settings can restrict the asset. Rippling can move value across compatible trust-line relationships as part of payments. No Ripple settings affect those paths; they do not make a token safe or remove issuer risk. Review both account and line settings before changing defaults.
- pt-BR: Um emissor pode exigir autorização antes de um detentor guardar a moeda dele. Configurações de freeze podem restringir o ativo. Rippling pode mover valor por relações de trust line compatíveis como parte de pagamentos. Configurações de No Ripple afetam esses caminhos; elas não tornam um token seguro nem removem o risco do emissor. Revise as configurações da conta e da linha antes de mudar os padrões.
- es: Un emisor puede exigir autorización antes de que un tenedor pueda tener su moneda. Los ajustes de congelación pueden restringir el activo. El rippling puede mover valor a través de relaciones de línea de confianza compatibles como parte de los pagos. Los ajustes de No Ripple afectan esas rutas; no hacen que un token sea seguro ni quitan el riesgo del emisor. Revisa los ajustes de la cuenta y de la línea antes de cambiar los valores predeterminados.
- fr: Une autorisation peut être exigée par un émetteur avant qu’un détenteur puisse détenir sa devise. Les réglages de freeze peuvent restreindre l’actif. Le rippling peut déplacer de la valeur à travers des relations de trust line compatibles, dans le cadre de paiements. Les réglages No Ripple agissent sur ces chemins ; ils ne rendent pas un jeton sûr et ne retirent pas le risque d’émetteur. Examinez les réglages du compte et de la ligne avant de changer les valeurs par défaut.
- de: Ein Emittent kann eine Autorisierung verlangen, bevor ein Inhaber seine Währung halten darf. Freeze-Einstellungen können das Asset beschränken. Rippling kann Wert über passende Trust-Line-Beziehungen als Teil von Zahlungen bewegen. Einstellungen für No Ripple beeinflussen diese Pfade; sie machen einen Token nicht sicher und nehmen das Emittentenrisiko nicht weg. Prüfe Konto- und Linien-Einstellungen, bevor du Vorgaben änderst.
- ja: 発行者が、保有者がその通貨を保有する前に認可を求めることがあります。フリーズ（freeze）の設定は資産を制限できます。リップリング（rippling）は、支払いの一部として、互換性のあるトラストライン（trust line）の関係を通じて価値を動かすことがあります。No Rippleの設定は、どの経路を使えるかに影響します。それらはトークンを安全にしたり、発行者リスクをなくしたりはしません。既定を変える前に、アカウントとラインの両方の設定を確認してください。
- ko: 발행자가 요구하면, 보유자가 그 통화를 보유하기 전에 승인이 필요할 수 있습니다. 동결(freeze) 설정은 자산을 제한할 수 있습니다. 리플링(rippling)은 지급의 일부로, 호환되는 트러스트 라인 관계를 따라 가치를 옮길 수 있습니다. No Ripple 설정은 그 경로에 영향을 줍니다. 토큰을 안전하게 만들거나 발행자 위험을 없애지는 않습니다. 기본값을 바꾸기 전에 계정 설정과 라인 설정을 모두 검토하세요.
- zh-CN: 在持有人能够持有某种货币之前，发行方可能要求授权（authorization）。冻结（freeze）设置可以限制该资产。余额流转（rippling）可以在支付过程中，跨兼容的信任线（trust line）关系移动价值。No Ripple 设置会影响这些路径；它们不会让代币变得安全，也不会消除发行方风险。更改默认值之前，账户设置和这条线的设置都要检查。
- hi: ज़रूरी होने पर धारक मुद्रा रख सके, इसके पहले जारीकर्ता ऑथराइज़ेशन (authorization) माँगा जा सकता है। फ़्रीज़ (freeze) सेटिंग परिसंपत्ति को सीमित कर सकती हैं। रिपलिंग (rippling) भुगतान के हिस्से के रूप में संगत ट्रस्ट-लाइन (trust line) संबंधों के पार मूल्य ले जा सकती है। No Ripple सेटिंग तय करती हैं कि वे पथ इस्तेमाल हो सकते हैं या नहीं; वे टोकन को सुरक्षित नहीं बनातीं और जारीकर्ता जोखिम नहीं हटातीं। डिफ़ॉल्ट बदलने से पहले खाता और लाइन दोनों की सेटिंग देखें।
- ar: قد يشترط المُصدِر (issuer) تفويضاً (authorization) قبل أن يستطيع الحائز حيازة عملته. يمكن لإعدادات التجميد (freeze) أن تقيّد الأصل. يمكن للتمرير (rippling) أن ينقل قيمة عبر علاقات خط ثقة (trust line) متوافقة كجزء من الدفعات. تؤثر إعدادات No Ripple في تلك المسارات؛ وهي لا تجعل الرمز آمناً ولا تزيل مخاطر المُصدِر. راجع إعدادات الحساب والخط معاً قبل تغيير الافتراضات.
- sv: En emittent kan kräva auktorisering innan en innehavare får hålla dess valuta. Freeze-inställningar kan begränsa tillgången. Rippling kan flytta värde över kompatibla trust-line-relationer som en del av betalningar. No Ripple-inställningar påverkar de vägarna; de gör inte en token säker och tar inte bort emittentrisk. Granska både konto- och linjeinställningar innan du ändrar standardvärden.

## `before-a-request-exists-write-the-st.eb61acbb`

- en: Before a request exists, write the stored intent: customer/session, expected action, expected signer where required, destination, network, asset, amount, any routing tag, expiry and order reference. A wallet address typed into a box is not proof of control.
- pt-BR: Antes de existir um pedido, escreva a intenção armazenada: cliente/sessão, ação esperada, signatário esperado quando for exigido, destino, rede, ativo, quantia, qualquer tag de encaminhamento, expiração e referência do pedido. Um endereço de carteira digitado numa caixa não é prova de controle.
- es: Antes de que exista una solicitud, escribe la intención guardada: cliente o sesión, acción esperada, firmante esperado cuando haga falta, destino, red, activo, cantidad, cualquier etiqueta de encaminamiento, vencimiento y referencia del pedido. Una dirección de billetera escrita en un recuadro no demuestra control.
- fr: Avant qu’une demande existe, écrivez l’intention enregistrée : client ou session, action attendue, signataire attendu lorsqu’il est requis, destination, réseau, actif, montant, tag de routage éventuel, expiration et référence de commande. Une adresse de portefeuille tapée dans une case n’est pas une preuve de contrôle.
- de: Schreib die gespeicherte Absicht, bevor eine Anfrage existiert: Kunde oder Sitzung, erwartete Aktion, erwarteter Signer wo nötig, Ziel, Netzwerk, Asset, Betrag, jedes Routing-Tag, Ablauf und Bestellreferenz. Eine Wallet-Adresse, die in ein Feld getippt wird, ist kein Beweis für Kontrolle.
- ja: リクエストが存在する前に、保存する意図を書いてください。顧客またはセッション、想定する操作、必要な場合の想定する署名者、宛先、ネットワーク、資産、金額、振り分けタグがあればそれ、期限、注文参照です。欄に入力されたウォレットアドレスは、支配の証明ではありません。
- ko: 요청이 생기기 전에 저장할 의도를 적으세요. 고객/세션, 예상 동작, 필요할 때의 예상 서명자, 목적지, 네트워크, 자산, 금액, 라우팅 태그, 만료, 주문 참조입니다. 칸에 입력한 지갑 주소는 통제의 증거가 아닙니다.
- zh-CN: 在请求存在之前，先写下所存储的意图：客户/会话、预期动作、需要时的预期签名者、目的地、网络、资产、金额、任何路由标签、到期时间和订单参考。把一个钱包地址打进框里，并不能证明控制权。
- hi: अनुरोध से पहले संग्रहीत इरादा लिखें: ग्राहक/सत्र, अपेक्षित कार्रवाई, जहाँ ज़रूरी हो अपेक्षित साइनर (signer), गंतव्य, नेटवर्क, परिसंपत्ति, राशि, कोई रूटिंग टैग, समाप्ति और ऑर्डर संदर्भ। बॉक्स में टाइप किया वॉलेट पता नियंत्रण का प्रमाण नहीं है।
- ar: قبل أن يوجد طلب، اكتب القصد المخزَّن: العميل أو الجلسة، والإجراء المتوقع، والموقّع المتوقع حيث يلزم، والوجهة، والشبكة، والأصل، والمبلغ، وأي وسم توجيه، وانتهاء الصلاحية، ومرجع الطلب. عنوان محفظة يُكتب في مربع ليس برهان سيطرة.
- sv: Innan en begäran finns, skriv den lagrade avsikten: kund/session, förväntad åtgärd, förväntad signerare där det krävs, destination, nätverk, tillgång, belopp, eventuell routing-tagg, utgång och orderreferens. En plånboksadress som skrivs in i en ruta är inget bevis på kontroll.

## `bind-the-request-identifier-to-o-17.c97a7290`

- en: Bind the request identifier to O-17 on the backend. On notification, fetch the payload result and compare it with that record. Confirm the expected signer and network. For SignIn verify the bound proof and session; there is no payment transaction to pretend was received.
- pt-BR: Vincule o identificador do pedido a O-17 no backend. Na notificação, busque o resultado do payload e compare com esse registro. Confirme o signatário esperado e a rede. Para SignIn, verifique a prova vinculada e a sessão; não há transação de pagamento para fingir que foi recebida.
- es: Vincula el identificador de la solicitud a O-17 en el backend. Ante la notificación, obtén el resultado del payload y compáralo con ese registro. Confirma el firmante esperado y la red. Para SignIn verifica la prueba vinculada y la sesión; no hay una transacción de pago que fingir que se recibió.
- fr: Liez l’identifiant de la demande à O-17 dans le backend. À la notification, récupérez le résultat du payload et comparez-le à cet enregistrement. Confirmez le signataire attendu et le réseau. Pour SignIn, vérifiez la preuve liée et la session ; il n’y a pas de transaction de paiement à présenter comme reçue.
- de: Binde die Anfragekennung im Backend an O-17. Ruf bei einer Benachrichtigung das Payload-Ergebnis ab und vergleiche es mit diesem Datensatz. Bestätige den erwarteten Signer und das Netzwerk. Prüfe bei SignIn den gebundenen Nachweis und die Sitzung; es gibt keine Payment-Transaktion, die man als eingegangen ausgeben könnte.
- ja: リクエストの識別子を、バックエンド上のO-17に結びつけてください。通知が来たら、ペイロードの結果を取得し、その記録と照合します。想定した署名者とネットワークを確認してください。SignInでは、結びつけた証明とセッションを確認します。受け取ったことにする支払いトランザクションはありません。
- ko: 백엔드에서 요청 식별자를 O-17에 묶으세요. 알림이 오면 페이로드 결과를 가져와 그 기록과 비교하세요. 예상 서명자와 네트워크를 확인하세요. SignIn은 묶인 증명과 세션을 확인합니다. 받았다고 가장할 지급 트랜잭션은 없습니다.
- zh-CN: 在后端把请求标识绑定到 O-17。收到通知时，获取载荷（payload）结果并与该记录比较。确认预期的签名者和网络。对于 SignIn，核对已绑定的证明和会话；这里没有一笔可以假装已经收到的支付交易。
- hi: बैकएंड पर अनुरोध पहचानकर्ता को O-17 से बाँधें। सूचना पर पेलोड (payload) परिणाम लाएँ और उस रिकॉर्ड से तुलना करें। अपेक्षित साइनर (signer) और नेटवर्क की पुष्टि करें। SignIn के लिए बाउंड प्रमाण और सत्र सत्यापित करें; प्राप्त हुआ बताने के लिए कोई भुगतान लेनदेन नहीं है।
- ar: اربط معرّف الطلب بـ O-17 في الخلفية (backend). عند الإشعار، اجلب نتيجة الحمولة (payload) وقارنها بذلك السجل. أكّد الموقّع المتوقع والشبكة. لـ SignIn تحقق من البرهان المرتبط والجلسة؛ لا توجد معاملة دفع لتدّعي أنها استُلمت.
- sv: Bind begärans identifierare till O-17 i backend. Vid avisering, hämta payload-resultatet och jämför det med den posten. Bekräfta den förväntade signeraren och nätverket. För SignIn, verifiera det bundna beviset och sessionen; det finns ingen betalningstransaktion som man kan låtsas ha mottagit.

## `blackhole-status.60b409e6`

- en: Blackhole status
- pt-BR: Status de blackhole
- es: Estado de blackhole
- fr: État blackhole
- de: Blackhole-Status
- ja: ブラックホール（blackhole）の状態
- ko: 블랙홀(blackhole) 상태
- zh-CN: 黑洞（blackhole）状态
- hi: ब्लैकहोल (blackhole) स्थिति
- ar: حالة الثقب الأسود (blackhole)
- sv: Blackhole-status

## `blind-qr.72c0d255`

- en: Blind QR:
- pt-BR: QR às cegas:
- es: QR a ciegas:
- fr: QR aveugle :
- de: Blindes QR-Scannen:
- ja: 内容を見ないQR：
- ko: 블라인드 QR:
- zh-CN: 盲目 QR：
- hi: ब्लाइंड QR:
- ar: رمز QR أعمى:
- sv: (same as English)

## `blind-signing.3a15e830`

- en: Blind signing:
- pt-BR: Assinatura às cegas:
- es: Firma a ciegas:
- fr: Signature aveugle :
- de: Blindes Signieren:
- ja: 内容を見ない署名（blind signing）：
- ko: 블라인드 서명(blind signing):
- zh-CN: 盲目签名：
- hi: ब्लाइंड साइनिंग (blind signing):
- ar: توقيع أعمى (signing):
- sv: Blind signering:

## `bring-the-project-identity-and-autho.48f611b5`

- en: Bring the project identity and authority notes. You do not need a wallet for this lesson. If you later implement an integration, use a separate test environment and the current official Xaman documentation.
- pt-BR: Traga as notas de identidade e de autoridade do projeto. Você não precisa de carteira para esta lição. Se mais tarde implementar uma integração, use um ambiente de teste separado e a documentação oficial atual do Xaman.
- es: Trae las notas de identidad y autoridad del proyecto. No necesitas una billetera para esta lección. Si más adelante implementas una integración, usa un entorno de prueba aparte y la documentación oficial actual de Xaman.
- fr: Apportez les notes d’identité et d’autorité du projet. Vous n’avez pas besoin d’un portefeuille pour cette leçon. Si vous mettez en œuvre une intégration plus tard, utilisez un environnement de test séparé et la documentation officielle actuelle de Xaman.
- de: Bring die Notizen zu Projektidentität und Befugnis mit. Für diese Lektion brauchst du keine Wallet. Wenn du später eine Anbindung umsetzt, nutze eine getrennte Testumgebung und die aktuelle offizielle Xaman-Dokumentation.
- ja: プロジェクトの識別情報と権限のメモを持ってきてください。このレッスンにウォレットは不要です。あとで連携を実装するなら、別のテスト環境と、現行の公式Xaman文書を使ってください。
- ko: 프로젝트 정체성과 권한 노트를 가져오세요. 이 레슨에는 지갑이 필요 없습니다. 나중에 연동을 구현한다면 별도의 테스트 환경과 현재 공식 Xaman 문서를 사용하세요.
- zh-CN: 带上项目身份和权限笔记。这一课不需要钱包。如果以后实现集成，请使用单独的测试环境和当前的官方 Xaman 文档。
- hi: प्रोजेक्ट पहचान और अथॉरिटी नोट्स लाइए। इस पाठ के लिए वॉलेट की ज़रूरत नहीं। यदि बाद में इंटीग्रेशन लागू करें, तो अलग परीक्षण वातावरण और वर्तमान आधिकारिक Xaman दस्तावेज़ इस्तेमाल करें।
- ar: أحضر ملاحظات هوية المشروع والسلطة. لا تحتاج محفظة لهذا الدرس. إذا نفذت تكاملاً لاحقاً، استخدم بيئة اختبار منفصلة ووثائق Xaman الرسمية الحالية.
- sv: Ta med projektets identitets- och behörighetsanteckningar. Du behöver ingen plånbok för den här lektionen. Om du senare implementerar en integration, använd en separat testmiljö och den aktuella officiella Xaman-dokumentationen.

## `bring-your-asset-specification-from.2de6be48`

- en: Bring your asset specification from lesson 1. Know the difference between a public identifier and a secret. You can complete every exercise using the fictional records below; opening an explorer is optional.
- pt-BR: Traga a especificação do ativo da lição 1. Saiba a diferença entre um identificador público e um segredo. Você pode completar todos os exercícios com os registros fictícios abaixo; abrir um explorer é opcional.
- es: Trae tu especificación del activo de la lección 1. Conoce la diferencia entre un identificador público y un secreto. Puedes completar todos los ejercicios con los registros ficticios de abajo; abrir un explorador es opcional.
- fr: Apportez votre spécification d’actif de la leçon 1. Sachez la différence entre un identifiant public et un secret. Vous pouvez terminer chaque exercice avec les enregistrements fictifs ci-dessous ; ouvrir un explorateur est facultatif.
- de: Bring deine Asset-Spezifikation aus Lektion 1 mit. Kenne den Unterschied zwischen einer öffentlichen Kennung und einem Geheimnis. Du kannst jede Übung mit den fiktiven Datensätzen unten abschließen; einen Explorer zu öffnen ist optional.
- ja: レッスン1の資産仕様を持ってきてください。公開の識別子と秘密の違いを知っておいてください。下の架空の記録だけで、すべての演習を完了できます。エクスプローラーを開くかは任意です。
- ko: 레슨 1의 자산 명세를 가져오세요. 공개 식별자와 비밀의 차이를 알아 두세요. 아래 가상 기록만으로 모든 연습을 마칠 수 있습니다. 탐색기를 여는 것은 선택입니다.
- zh-CN: 带上第 1 课的资产规格。分清公开标识和秘密。你可以用下面的虚构记录完成每一个练习；打开账本浏览器（explorer）是可选的。
- hi: पाठ 1 से अपना परिसंपत्ति विनिर्देश लाइए। सार्वजनिक पहचानकर्ता और सीक्रेट (secret) का अंतर जानें। नीचे दिए काल्पनिक रिकॉर्ड से हर अभ्यास पूरा हो सकता है; एक्सप्लोरर खोलना वैकल्पिक है।
- ar: أحضر مواصفة الأصل من الدرس 1. اعرف الفرق بين المعرّف العام والسر. تستطيع إكمال كل تمرين باستخدام السجلات الخيالية أدناه؛ وفتح مستكشف اختياري.
- sv: Ta med din tillgångsspecifikation från lektion 1. Känn skillnaden mellan en publik identifierare och en hemlighet. Du kan slutföra varje övning med de fiktiva posterna nedan; att öppna en explorer är valfritt.

## `broker-fees-can-include-an-originati.773654b8`

- en: Broker fees can include an origination fee taken from the principal when the loan is made, a service fee on each payment, late and early payment fees, and a management fee, which is a percentage of the interest. A broker whose first-loss capital is below the minimum can’t receive fees. They’re added to its cover instead.
- pt-BR: As tarifas do broker podem incluir uma tarifa de originação tirada do principal quando o empréstimo é feito, uma tarifa de serviço em cada pagamento, tarifas por atraso e por pagamento antecipado, e uma tarifa de administração, que é uma porcentagem dos juros. Um broker cujo capital de primeira perda está abaixo do mínimo não pode receber tarifas. Elas são somadas à sua cobertura.
- es: Las comisiones del broker pueden incluir una comisión de apertura que se toma del principal al hacer el préstamo, una comisión de servicio en cada pago, comisiones por pago tardío y anticipado, y una comisión de gestión, que es un porcentaje de los intereses. Un broker cuyo capital de primera pérdida está por debajo del mínimo no puede recibir comisiones. Se suman a su cobertura.
- fr: Les frais du broker peuvent inclure des frais de dossier prélevés sur le principal à la création du prêt, des frais de service à chaque paiement, des frais de retard et de remboursement anticipé, et des frais de gestion, qui sont un pourcentage des intérêts. Un broker dont le capital de première perte est sous le minimum ne peut pas recevoir de frais : ils s’ajoutent à sa couverture.
- de: Zu den Broker-Gebühren können eine Abschlussgebühr gehören, die bei Vergabe von der Kreditsumme abgezogen wird, eine Servicegebühr pro Zahlung, Gebühren für verspätete und vorzeitige Zahlungen sowie eine Verwaltungsgebühr, die ein Prozentsatz der Zinsen ist. Ein Broker, dessen First-Loss-Kapital unter dem Minimum liegt, kann keine Gebühren erhalten. Sie werden stattdessen seiner Deckung zugeschlagen.
- ja: ブローカーの手数料には、ローン実行時に元本から差し引かれる組成手数料、各返済ごとのサービス手数料、延滞・早期返済の手数料、利息の一定割合である管理手数料が含まれることがあります。ファーストロス資本が最低額を下回っているブローカーは手数料を受け取れず、手数料はそのカバーに加えられます。
- ko: 브로커 수수료에는 대출 실행 때 원금에서 떼는 취급 수수료, 상환마다 붙는 서비스 수수료, 연체 및 조기 상환 수수료, 이자의 일정 비율인 관리 수수료가 있을 수 있습니다. 퍼스트 로스 자본이 최소액보다 낮은 브로커는 수수료를 받을 수 없고, 수수료는 대신 보전 자본에 더해집니다.
- zh-CN: 经纪人的费用可能包括：放款时从本金中扣除的发放费、每次还款的服务费、逾期和提前还款费，以及按利息一定比例收取的管理费。首损资本低于最低额度的经纪人不能收取费用，这些费用会改为计入其首损资本。
- hi: ब्रोकर की फ़ीस में लोन देते समय मूलधन से ली जाने वाली ओरिजिनेशन फ़ीस, हर भुगतान पर सर्विस फ़ीस, देर से और जल्दी भुगतान की फ़ीस, और मैनेजमेंट फ़ीस शामिल हो सकती है, जो ब्याज का एक प्रतिशत होती है। जिस ब्रोकर की फ़र्स्ट-लॉस पूँजी न्यूनतम से कम है, वह फ़ीस नहीं ले सकता। फ़ीस उसकी कवर में जुड़ जाती है।
- ar: قد تشمل رسوم الوسيط رسوم إنشاء تُقتطع من أصل المبلغ عند منح القرض، ورسوم خدمة على كل دفعة، ورسوماً على الدفع المتأخر والمبكر، ورسوم إدارة هي نسبة من الفائدة. والوسيط الذي يقل رأس مال الخسارة الأولى لديه عن الحد الأدنى لا يمكنه تلقي الرسوم، بل تُضاف إلى غطائه.
- sv: Brokeravgifter kan omfatta en uppläggningsavgift som tas från kapitalbeloppet när lånet ges, en serviceavgift på varje betalning, avgifter för sen och tidig betalning, och en förvaltningsavgift som är en procentandel av räntan. En broker vars first-loss-kapital ligger under minimum kan inte ta emot avgifter. De läggs i stället till dess täckning.

## `burn.b96d6af1`

- en: Burn
- pt-BR: (same as English)
- es: Quemar
- fr: (same as English)
- de: (same as English)
- ja: バーン（burn）
- ko: 소각(burn)
- zh-CN: 销毁（burn）
- hi: बर्न (burn)
- ar: حرق (burn)
- sv: (same as English)

## `can-a-seed-be-reset.4e3ce397`

- en: Can a seed be reset?
- pt-BR: Uma seed pode ser redefinida?
- es: ¿Se puede restablecer una semilla?
- fr: Un seed peut-il être réinitialisé ?
- de: Kann ein Seed zurückgesetzt werden?
- ja: シード（seed）はリセットできますか？
- ko: 시드(seed)를 재설정할 수 있나요?
- zh-CN: 种子（seed）可以重置吗？
- hi: क्या सीड (seed) रीसेट हो सकता है?
- ar: هل يمكن إعادة تعيين البذرة (seed)؟
- sv: Kan en seed återställas?

## `can-an-issuer-freeze-native-xrp-usin.99e811b3`

- en: Can an issuer freeze native XRP using its token freeze controls?
- pt-BR: Um emissor pode aplicar freeze ao XRP nativo usando os controles de freeze do token?
- es: ¿Puede un emisor congelar el XRP nativo con sus controles de congelación de tokens?
- fr: Un émetteur peut-il geler le XRP natif avec ses contrôles de freeze de jeton ?
- de: Kann ein Emittent natives XRP mit seinen Token-Freeze-Kontrollen einfrieren?
- ja: 発行者は、トークンのフリーズ（freeze）制御で、ネイティブのXRPをフリーズできますか？
- ko: 발행자가 토큰 동결(freeze) 제어로 네이티브 XRP를 동결할 수 있나요?
- zh-CN: 发行方能否用它的代币冻结（freeze）控制来冻结原生 XRP？
- hi: क्या जारीकर्ता (issuer) अपने टोकन फ़्रीज़ (freeze) नियंत्रणों से मूल XRP फ़्रीज़ कर सकता है?
- ar: هل يستطيع مُصدِر (issuer) تجميد (freeze) XRP الأصلي باستخدام ضوابط تجميد رموزه؟
- sv: Kan en emittent frysa native XRP med sina token-freeze-kontroller?

## `charges-the-broker-can-set-such-as-a.d44f5ddb`

- en: Charges the broker can set, such as a service fee on each payment or a late payment fee.
- pt-BR: Cobranças que o broker pode definir, como uma tarifa de serviço em cada pagamento ou uma tarifa por atraso.
- es: Cargos que el broker puede fijar, como una comisión de servicio en cada pago o una comisión por pago tardío.
- fr: Montants que le broker peut fixer, comme des frais de service à chaque paiement ou des frais de retard.
- de: Beträge, die der Broker festlegen kann, etwa eine Servicegebühr pro Zahlung oder eine Gebühr für verspätete Zahlungen.
- ja: ブローカーが設定できる料金です。例：各返済ごとのサービス手数料や延滞手数料。
- ko: 브로커가 정할 수 있는 요금입니다. 예: 상환마다 붙는 서비스 수수료, 연체 수수료.
- zh-CN: 经纪人可以设定的收费，例如每次还款的服务费或逾期费。
- hi: ब्रोकर द्वारा तय किए जा सकने वाले शुल्क, जैसे हर भुगतान पर सर्विस फ़ीस या देर से भुगतान की फ़ीस।
- ar: مبالغ يمكن للوسيط تحديدها، مثل رسوم خدمة على كل دفعة أو رسوم على الدفع المتأخر.
- sv: Avgifter som brokern kan sätta, till exempel en serviceavgift på varje betalning eller en avgift för sen betalning.

## `check-burn-transfer-and-uri-mutation.fe95a3bd`

- en: Check burn, transfer and URI-mutation permissions; write down uncertainty rather than assuming defaults.
- pt-BR: Confira as permissões de burn, transferência e mutação de URI; anote a incerteza em vez de presumir os padrões.
- es: Revisa los permisos de quema, transferencia y cambio de URI; anota la incertidumbre en lugar de suponer valores predeterminados.
- fr: Vérifiez les permissions de burn, de transfert et de modification d’URI ; notez l’incertitude au lieu de supposer les valeurs par défaut.
- de: Prüfe die Berechtigungen für Burn, Übertragung und URI-Änderung; schreib Unsicherheit auf, statt Vorgaben anzunehmen.
- ja: バーン（burn）、移転、URI変更の権限を確認してください。既定を仮定せず、不確実な点を書いてください。
- ko: 소각(burn), 전송, URI 변경 권한을 확인하세요. 기본값이라고 가정하지 말고 불확실함을 적으세요.
- zh-CN: 检查销毁（burn）、转让和 URI 变更权限；把不确定写下来，而不是假设默认值。
- hi: बर्न (burn), ट्रांसफ़र और URI-परिवर्तन की अनुमतियाँ जाँचें; डिफ़ॉल्ट मानने के बजाय अनिश्चितता लिखें।
- ar: تحقق من صلاحيات الحرق (burn) والنقل وتغيير URI؛ واكتب عدم اليقين بدل افتراض القيم الافتراضية.
- sv: Kontrollera behörigheter för burn, överföring och URI-ändring; skriv ned osäkerhet i stället för att anta standardvärden.

## `check-delegated-permissions-too.d6011765`

- en: Check delegated permissions too
- pt-BR: Confira também as permissões delegadas
- es: Revisa también los permisos delegados
- fr: Vérifiez aussi les permissions déléguées
- de: Prüfe auch delegierte Berechtigungen
- ja: 委任された権限も確認する
- ko: 위임된 권한도 확인하세요
- zh-CN: 也要检查已委托的权限
- hi: डेलिगेटेड (delegated) अनुमतियाँ भी जाँचें
- ar: تحقق من الصلاحيات المفوضة أيضاً
- sv: Kontrollera delegerade behörigheter också

## `choose-a-publicly-viewable-example-a.976801e6`

- en: Choose a publicly viewable example and locate its NFTokenID, issuer, owner and taxon without connecting a wallet.
- pt-BR: Escolha um exemplo visível publicamente e localize o NFTokenID, o emissor, o dono e o taxon sem conectar uma carteira.
- es: Elige un ejemplo visible al público y localiza su NFTokenID, emisor, propietario y taxon sin conectar una billetera.
- fr: Choisissez un exemple visible publiquement et trouvez son NFTokenID, son émetteur, son propriétaire et son taxon, sans connecter de portefeuille.
- de: Wähl ein öffentlich einsehbares Beispiel und finde seine NFTokenID, den Emittenten, den Eigentümer und das Taxon, ohne eine Wallet zu verbinden.
- ja: 公開で見られる例を選び、ウォレットを接続せずに、そのNFTokenID、発行者、所有者、taxonを見つけてください。
- ko: 공개적으로 볼 수 있는 예시를 고르고, 지갑을 연결하지 않은 채 NFTokenID, 발행자, 소유자, 택손(taxon)을 찾으세요.
- zh-CN: 选一个可以公开查看的例子，在不连接钱包的情况下找到它的 NFTokenID、发行方、所有者和分类码（taxon）。
- hi: सार्वजनिक रूप से दिखने वाला उदाहरण चुनें और वॉलेट जोड़े बिना उसका NFTokenID, जारीकर्ता (issuer), मालिक और टैक्सन (taxon) ढूँढें।
- ar: اختر مثالاً يمكن عرضه علناً وحدد NFTokenID والمُصدِر (issuer) والمالك والتصنيف (taxon) من غير وصل محفظة.
- sv: Välj ett publikt visningsbart exempel och hitta dess NFTokenID, emittent, ägare och taxon utan att ansluta en plånbok.

## `choose-the-asset-model-on-paper-inte.54d58c47`

- en: Choose the asset model on paper: interchangeable credits suggest a fungible token; one separately identifiable membership collectible suggests an NFT. Record classic trust-line token for this exercise. MPTs are another standard, not a different name for the same setup.
- pt-BR: Escolha o modelo do ativo no papel: créditos intercambiáveis sugerem um token fungível; um colecionável de associação identificável à parte sugere um NFT. Registre token de trust line clássico para este exercício. MPTs são outro padrão, não um nome diferente para a mesma configuração.
- es: Elige el modelo de activo en papel: créditos intercambiables sugieren un token fungible; un coleccionable de membresía identificable por separado sugiere un NFT. Registra un token clásico de línea de confianza para este ejercicio. Los MPTs son otro estándar, no otro nombre para la misma configuración.
- fr: Choisissez le modèle d’actif sur le papier : des crédits interchangeables suggèrent un jeton fongible ; un objet de collection d’adhésion identifiable séparément suggère un NFT. Notez un jeton de trust line classique pour cet exercice. Les MPTs sont un autre standard, pas un autre nom pour le même montage.
- de: Wähl das Asset-Modell auf Papier: austauschbare Credits sprechen für ein fungibles Token; ein getrennt identifizierbares Mitgliedschafts-Sammlerstück spricht für ein NFT. Notiere für diese Übung ein klassisches Trust-Line-Token. MPTs sind ein anderer Standard, kein anderer Name für denselben Aufbau.
- ja: 紙の上で資産モデルを選んでください。交換可能なクレジットは代替可能なトークンを示唆します。別に識別できる会員の収集品1つはNFTを示唆します。この演習では、従来のトラストライン（trust line）トークンと記録してください。MPTsは別の標準であり、同じ設定の別名ではありません。
- ko: 종이 위에서 자산 모델을 고르세요. 서로 바꿀 수 있는 크레딧은 대체 가능 토큰을 가리키고, 따로 식별되는 멤버십 수집품 하나는 NFT를 가리킵니다. 이 연습에는 고전적인 트러스트 라인 토큰이라고 적으세요. MPTs는 또 다른 표준이지, 같은 구성의 다른 이름이 아닙니다.
- zh-CN: 在纸上选择资产模型：可互换的积分指向同质化代币；一件可单独识别的会员收藏品指向 NFT。为本练习记录经典的信任线（trust line）代币。MPTs 是另一种标准，不是同一套设置的另一个名字。
- hi: कागज़ पर परिसंपत्ति मॉडल चुनें: अदला-बदली योग्य क्रेडिट फ़ंजिबल (fungible) टोकन सुझाते हैं; अलग पहचान वाली एक सदस्यता संग्रहणीय वस्तु NFT सुझाती है। इस अभ्यास के लिए क्लासिक ट्रस्ट-लाइन (trust line) टोकन दर्ज करें। MPTs एक और मानक हैं, उसी सेटअप का दूसरा नाम नहीं।
- ar: اختر نموذج الأصل على الورق: الأرصدة القابلة للتبادل توحي برمز قابل للاستبدال (fungible)؛ ومقتنى عضوية واحد يمكن تمييزه يوحي بـ NFT. سجّل رمز خط الثقة (trust line) الكلاسيكي لهذا التمرين. MPTs معيار آخر، وليست اسماً مختلفاً للإعداد نفسه.
- sv: Välj tillgångsmodellen på papper: utbytbara krediter tyder på en fungibel token; ett separat identifierbart medlemskapssamlarobjekt tyder på en NFT. Anteckna klassisk trust-line-token för den här övningen. MPT:er är en annan standard, inte ett annat namn för samma uppsättning.

## `compare-against-the-intended-identit.e3f280f0`

- en: Compare against the intended identity and policy. Reject a wrong signer where account control is required; do not silently relabel the order owner.
- pt-BR: Compare com a identidade e a política pretendidas. Rejeite um signatário errado quando o controle da conta é exigido; não troque em silêncio o dono do pedido.
- es: Compara con la identidad y la política previstas. Rechaza un firmante incorrecto cuando se exige control de la cuenta; no cambies en silencio al dueño del pedido.
- fr: Comparez à l’identité et à la politique prévues. Refusez un signataire incorrect lorsque le contrôle du compte est requis ; ne réattribuez pas discrètement la commande à un autre propriétaire.
- de: Vergleiche mit der beabsichtigten Identität und Richtlinie. Weise einen falschen Signer zurück, wo Kontokontrolle nötig ist; benenne den Bestellinhaber nicht still um.
- ja: 意図した識別情報と方針と照合してください。アカウントの支配が必要な場面では、誤った署名者を拒否します。注文の所有者を黙って付け替えないでください。
- ko: 의도한 정체성과 정책과 비교하세요. 계정 통제가 필요한데 서명자가 다르면 거절하세요. 주문 소유자를 조용히 다시 이름 붙이지 마세요.
- zh-CN: 对照预期的身份和政策。在需要账户控制的地方拒绝错误的签名者；不要悄悄改标订单所有者。
- hi: इच्छित पहचान और नीति से तुलना करें। जहाँ खाता नियंत्रण ज़रूरी हो, गलत साइनर (signer) को अस्वीकार करें; ऑर्डर मालिक का लेबल चुपचाप न बदलें।
- ar: قارن بالهوية والسياسة المقصودتين. ارفض موقّعاً خاطئاً حيث يلزم التحكم في الحساب؛ ولا تعِد تسمية مالك الطلب بصمت.
- sv: Jämför mot den avsedda identiteten och policyn. Avvisa en felaktig signerare där kontokontroll krävs; byt inte tyst etikett på orderägaren.

## `create-a-failure-table-with-input-ex.2a93267d`

- en: Create a failure table with input, expected user message, stored state and recovery. Include rejection, wrong signer/network/asset/recipient, insufficient delivery, request expiry, network outage, duplicate callback, restart and stale data. For each, state what must never happen: no false receipt, duplicate entitlement or silent second payment.
- pt-BR: Crie uma tabela de falhas com entrada, mensagem esperada para o usuário, estado armazenado e recuperação. Inclua rejeição, signatário/rede/ativo/destinatário errados, entrega insuficiente, expiração do pedido, queda da rede, callback duplicado, reinicialização e dados velhos. Para cada um, declare o que nunca deve acontecer: recibo falso, direito duplicado ou segundo pagamento silencioso.
- es: Crea una tabla de fallos con la entrada, el mensaje esperado para el usuario, el estado guardado y la recuperación. Incluye rechazo, firmante, red, activo o destinatario incorrectos, entrega insuficiente, vencimiento de la solicitud, caída de la red, callback duplicado, reinicio y datos desactualizados. Para cada uno, indica qué no debe ocurrir nunca: ni un comprobante falso, ni un acceso duplicado, ni un segundo pago en silencio.
- fr: Créez un tableau des échecs avec l’entrée, le message utilisateur attendu, l’état enregistré et la récupération. Incluez le refus, le mauvais signataire, réseau, actif ou destinataire, une livraison insuffisante, l’expiration de la demande, une panne de réseau, un callback en double, un redémarrage et des données périmées. Pour chacun, dites ce qui ne doit jamais arriver : pas de faux reçu, de droit en double ni de second paiement silencieux.
- de: Erstelle eine Fehlertabelle mit Eingabe, erwarteter Nutzernachricht, gespeichertem Zustand und Wiederherstellung. Nimm Ablehnung, falschen Signer, falsches Netzwerk, falsches Asset, falschen Empfänger, unzureichende Lieferung, Ablauf der Anfrage, Netzwerkausfall, doppelten Callback, Neustart und veraltete Daten auf. Sag für jeden Fall, was niemals geschehen darf: kein falscher Beleg, keine doppelte Berechtigung und keine stille zweite Zahlung.
- ja: 入力、利用者に見せる想定メッセージ、保存状態、復旧を入れた失敗表を作ってください。拒否、誤った署名者・ネットワーク・資産・受取人、不足した引渡し、リクエストの期限切れ、ネットワーク障害、重複コールバック、再起動、古いデータを含めてください。それぞれについて、決して起きてはならないことを書いてください。偽の領収、権利の二重付与、黙った2回目の支払いです。
- ko: 입력, 예상 사용자 메시지, 저장 상태, 복구를 담은 실패 표를 만드세요. 거절, 잘못된 서명자/네트워크/자산/받는 쪽, 지급액 부족, 요청 만료, 네트워크 장애, 중복 콜백, 재시작, 오래된 데이터를 넣으세요. 각각에 대해 절대 일어나면 안 되는 것을 적으세요. 거짓 영수증, 중복 권리, 조용한 두 번째 지급입니다.
- zh-CN: 做一张失败表，包含输入、预期的用户消息、存储状态和恢复。纳入拒绝、错误的签名者/网络/资产/接收方、交付不足、请求过期、网络中断、重复回调、重启和陈旧数据。对每一项写明绝不能发生的事：没有虚假收据、没有重复授予权益、没有静默的第二笔支付。
- hi: इनपुट, अपेक्षित उपयोगकर्ता संदेश, संग्रहीत अवस्था और रिकवरी वाली विफलता तालिका बनाएँ। अस्वीकृति, गलत साइनर (signer)/नेटवर्क/परिसंपत्ति/प्राप्तकर्ता, अपर्याप्त डिलीवरी, अनुरोध समाप्ति, नेटवर्क रुकावट, दोहरा कॉलबैक (callback), रीस्टार्ट और पुराना डेटा शामिल करें। हर एक के लिए लिखें कि क्या कभी नहीं होना चाहिए: झूठी रसीद नहीं, दोहरी हकदारी नहीं, या चुप दूसरा भुगतान नहीं।
- ar: أنشئ جدول فشل فيه المدخل ورسالة المستخدم المتوقعة والحالة المخزَّنة والاستعادة. أدرج الرفض، والموقّع أو الشبكة أو الأصل أو المستلم الخاطئ، والتسليم غير الكافي، وانتهاء الطلب، وانقطاع الشبكة، والإشعار الراجع (callback) المكرر، وإعادة التشغيل، والبيانات القديمة. لكل منها، اذكر ما يجب ألا يحدث أبداً: لا إيصال كاذب، ولا استحقاق مكرر، ولا دفعة ثانية صامتة.
- sv: Skapa en feltabell med indata, förväntat användarmeddelande, lagrat tillstånd och återställning. Ta med avvisning, fel signerare/nätverk/tillgång/mottagare, otillräcklig leverans, utgången begäran, nätverksavbrott, duplicerad callback, omstart och inaktuell data. Ange för varje fall vad som aldrig får hända: inget falskt kvitto, ingen dubbel rättighet och ingen tyst andra betalning.

## `create-trustline.c92ac803`

- en: Create trustline
- pt-BR: Criar trustline
- es: Crear línea de confianza
- fr: Créer une trustline
- de: Trustline erstellen
- ja: トラストライン（trust line）を作る
- ko: 트러스트 라인 만들기
- zh-CN: 创建信任线（trust line）
- hi: ट्रस्टलाइन बनाएँ (trustline)
- ar: إنشاء خط ثقة (trust line)
- sv: Skapa trustline

## `creating-a-trustline-is-permission-t.6a7a834b`

- en: Creating a trustline is permission to hold an asset. It isn’t an endorsement, investment guarantee, or security review.
- pt-BR: Criar uma trustline é permissão para guardar um ativo. Não é um endosso, uma garantia de investimento nem uma revisão de segurança.
- es: Crear una línea de confianza es permiso para tener un activo. No es un respaldo, una garantía de inversión ni una revisión de seguridad.
- fr: Créer une trustline est la permission de détenir un actif. Ce n’est pas une approbation, une garantie d’investissement ni un examen de sécurité.
- de: Eine Trustline zu erstellen ist die Erlaubnis, ein Asset zu halten. Sie ist keine Empfehlung, keine Anlagegarantie und keine Sicherheitsprüfung.
- ja: トラストライン（trust line）を作ることは、資産を保有する許可です。推奨、投資の保証、セキュリティ審査ではありません。
- ko: 트러스트 라인(trust line)을 만드는 것은 자산을 보유할 허가입니다. 보증, 투자 보장, 보안 검토가 아닙니다.
- zh-CN: 创建信任线（trust line）是持有一种资产的许可。它不是背书、投资保证或安全审查。
- hi: ट्रस्टलाइन (trustline) बनाना परिसंपत्ति रखने की अनुमति है। यह समर्थन, निवेश गारंटी या सुरक्षा समीक्षा नहीं है।
- ar: إنشاء خط الثقة (trust line) إذن بحيازة أصل. ليس تزكية، ولا ضماناً استثمارياً، ولا مراجعة أمنية.
- sv: Att skapa en trustline är tillstånd att hålla en tillgång. Det är inte ett godkännande, en investeringsgaranti eller en säkerhetsgranskning.

## `creation-does-not-create-buyers-a-ma.30fb7d14`

- en: Creation does not create buyers, a market price or redemption funds. Inspect actual market depth and published redemption terms; never describe an unsupported price as guaranteed value.
- pt-BR: A criação não cria compradores, um preço de mercado nem fundos de resgate. Inspecione a profundidade real do mercado e os termos de resgate publicados; nunca descreva um preço sem suporte como valor garantido.
- es: Crear no crea compradores, un precio de mercado ni fondos de canje. Inspecciona la profundidad real del mercado y los términos de canje publicados; nunca describas un precio sin respaldo como valor garantizado.
- fr: La création ne crée pas d’acheteurs, de prix de marché ni de fonds de rachat. Examinez la profondeur réelle du marché et les conditions de rachat publiées ; ne décrivez jamais un prix sans soutien comme une valeur garantie.
- de: Das Erstellen erzeugt keine Käufer, keinen Marktpreis und keine Einlösemittel. Prüfe die tatsächliche Markttiefe und die veröffentlichten Einlösebedingungen; beschreibe einen ungedeckten Preis niemals als garantierten Wert.
- ja: 作っただけでは、買い手も、市場価格も、償還の資金も生まれません。実際の市場の厚みと、公開された償還条件を調べてください。支えのない価格を、保証された価値として説明しないでください。
- ko: 만들었다고 구매자, 시장 가격, 상환 자금이 생기지는 않습니다. 실제 시장 깊이와 공개된 상환 조건을 살펴보세요. 근거 없는 가격을 보장된 가치라고 설명하지 마세요.
- zh-CN: 创建本身不会带来买家、市场价格或赎回资金。检查实际的市场深度和已公布的赎回条款；绝不要把没有支撑的价格说成有保证的价值。
- hi: बनाने से खरीदार, बाज़ार कीमत या रिडेम्पशन (redemption) निधि नहीं बनते। वास्तविक बाज़ार गहराई और प्रकाशित रिडेम्पशन शर्तें देखें; असमर्थित कीमत को कभी गारंटीशुदा मूल्य न बताएँ।
- ar: الإنشاء لا يخلق مشترين ولا سعراً سوقياً ولا أموال استرداد (redemption). افحص عمق السوق الفعلي وشروط الاسترداد المنشورة؛ ولا تصف أبداً سعراً غير مدعوم بأنه قيمة مضمونة.
- sv: Skapande skapar inte köpare, ett marknadspris eller inlösenmedel. Granska faktiskt marknadsdjup och publicerade inlösenvillkor; beskriv aldrig ett pris utan stöd som garanterat värde.

## `currency-code-issuer-supply-trustlin.090f0f84`

- en: Currency code, issuer, supply, trustlines, and controls.
- pt-BR: Código da moeda, emissor, suprimento, trustlines e controles.
- es: Código de moneda, emisor, suministro, líneas de confianza y controles.
- fr: Code de devise, émetteur, offre de jetons, trustlines et contrôles.
- de: Währungscode, Emittent, Supply, Trustlines und Kontrollen.
- ja: 通貨コード、発行者、供給、トラストライン（trust line）、管理。
- ko: 통화 코드, 발행자, 공급량, 트러스트 라인, 제어.
- zh-CN: 货币代码、发行方、供应量、信任线（trust line）和控制。
- hi: मुद्रा कोड, जारीकर्ता (issuer), आपूर्ति, ट्रस्टलाइन (trustline) और नियंत्रण।
- ar: رمز العملة، والمُصدِر (issuer)، والمعروض، وخطوط الثقة (trust line)، والضوابط.
- sv: Valutakod, emittent, utbud, trustlines och kontroller.

## `current-reserve-rules.57f361c2`

- en: Current reserve rules
- pt-BR: Regras atuais de reserva
- es: Reglas actuales de reserva
- fr: Règles de réserve actuelles
- de: Aktuelle Reserveregeln
- ja: 現在のリザーブ（reserve）規則
- ko: 현재 준비금 규칙
- zh-CN: 当前准备金（reserve）规则
- hi: वर्तमान रिज़र्व (reserve) नियम
- ar: قواعد الاحتياطي (reserve) الحالية
- sv: Aktuella reservregler

## `definitions.reserve.many`

- en: 1 $XRP base reserve + {objects} owned objects × 0.2 $XRP.
- pt-BR: 1 $XRP de reserva base + {objects} objetos possuídos × 0.2 $XRP.
- es: 1 $XRP de reserva base + {objects} objetos en propiedad × 0.2 $XRP.
- fr: 1 $XRP de réserve de base + {objects} objets détenus × 0.2 $XRP.
- de: 1 $XRP Basisreserve + {objects} eigene Objekte × 0.2 $XRP.
- ja: 基本リザーブ（reserve）1 $XRP + 所有オブジェクト {objects} 個 × 0.2 $XRP。
- ko: 기본 준비금 1 $XRP + 소유 오브젝트 {objects}개 × 0.2 $XRP.
- zh-CN: 1 $XRP 基础准备金 + {objects} 个自有对象 × 0.2 $XRP。
- hi: 1 $XRP आधार रिज़र्व (base reserve) + {objects} स्वामित्व वाली वस्तुएँ × 0.2 $XRP.
- ar: احتياطي أساسي 1 $XRP + {objects} عناصر مملوكة × 0.2 $XRP.
- sv: 1 $XRP basreserv + {objects} ägda objekt × 0.2 $XRP.

## `definitions.reserve.one`

- en: 1 $XRP base reserve + {objects} owned object × 0.2 $XRP.
- pt-BR: 1 $XRP de reserva base + {objects} objeto possuído × 0.2 $XRP.
- es: 1 $XRP de reserva base + {objects} objeto en propiedad × 0.2 $XRP.
- fr: 1 $XRP de réserve de base + {objects} objet détenu × 0.2 $XRP.
- de: 1 $XRP Basisreserve + {objects} eigenes Objekt × 0.2 $XRP.
- ja: 基本リザーブ（reserve）1 $XRP + 所有オブジェクト {objects} 個 × 0.2 $XRP。
- ko: 기본 준비금 1 $XRP + 소유 오브젝트 {objects}개 × 0.2 $XRP.
- zh-CN: 1 $XRP 基础准备金 + {objects} 个自有对象 × 0.2 $XRP。
- hi: 1 $XRP आधार रिज़र्व (base reserve) + {objects} स्वामित्व वाली वस्तु × 0.2 $XRP.
- ar: احتياطي أساسي 1 $XRP + {objects} عنصر مملوك × 0.2 $XRP.
- sv: 1 $XRP basreserv + {objects} ägt objekt × 0.2 $XRP.

## `definitions.trust.active`

- en: Trustline active. This wallet can now hold this issuer’s TOKEN asset, subject to its limit and settings.
- pt-BR: Trustline ativa. Esta carteira agora pode guardar o ativo TOKEN deste emissor, sujeito ao limite e às configurações.
- es: Línea de confianza activa. Esta billetera ya puede tener el activo TOKEN de este emisor, sujeto a su límite y a sus ajustes.
- fr: Trustline active. Ce portefeuille peut maintenant détenir l’actif TOKEN de cet émetteur, selon sa limite et ses réglages.
- de: Trustline aktiv. Diese Wallet kann das TOKEN-Asset dieses Emittenten jetzt halten, im Rahmen von Limit und Einstellungen.
- ja: トラストライン（trust line）は有効です。このウォレットは今、上限と設定の範囲で、この発行者のTOKEN資産を保有できます。
- ko: 트러스트 라인이 활성입니다. 이 지갑은 이제 한도와 설정 안에서 이 발행자의 TOKEN 자산을 보유할 수 있습니다.
- zh-CN: 信任线（trust line）已激活。这个钱包现在可以持有该发行方的 TOKEN 资产，受其限额和设置约束。
- hi: ट्रस्टलाइन (trustline) सक्रिय। यह वॉलेट अब इस जारीकर्ता (issuer) की TOKEN परिसंपत्ति रख सकता है, उसकी लिमिट (limit) और सेटिंग के अधीन।
- ar: خط الثقة (trust line) نشط. تستطيع هذه المحفظة الآن حيازة أصل TOKEN التابع لهذا المُصدِر (issuer)، ضمن حده وإعداداته.
- sv: Trustline aktiv. Den här plånboken kan nu hålla den här emittentens TOKEN-tillgång, med förbehåll för dess limit och inställningar.

## `definitions.trust.create`

- en: Create Trustline
- pt-BR: Criar trustline
- es: Crear línea de confianza
- fr: Créer une trustline
- de: Trustline erstellen
- ja: トラストライン（trust line）を作る
- ko: 트러스트 라인 만들기
- zh-CN: 创建信任线（trust line）
- hi: ट्रस्टलाइन बनाएँ (trustline)
- ar: إنشاء خط ثقة (trust line)
- sv: Skapa Trustline

## `definitions.trust.inactive`

- en: No trustline exists. This wallet can’t hold this issuer’s TOKEN asset.
- pt-BR: Não existe trustline. Esta carteira não pode guardar o ativo TOKEN deste emissor.
- es: No existe una línea de confianza. Esta billetera no puede tener el activo TOKEN de este emisor.
- fr: Aucune trustline n’existe. Ce portefeuille ne peut pas détenir l’actif TOKEN de cet émetteur.
- de: Es besteht keine Trustline. Diese Wallet kann das TOKEN-Asset dieses Emittenten nicht halten.
- ja: トラストライン（trust line）はありません。このウォレットは、この発行者のTOKEN資産を保有できません。
- ko: 트러스트 라인이 없습니다. 이 지갑은 이 발행자의 TOKEN 자산을 보유할 수 없습니다.
- zh-CN: 不存在信任线（trust line）。这个钱包不能持有该发行方的 TOKEN 资产。
- hi: कोई ट्रस्टलाइन (trustline) मौजूद नहीं। यह वॉलेट इस जारीकर्ता (issuer) की TOKEN परिसंपत्ति नहीं रख सकता।
- ar: لا يوجد خط ثقة (trust line). لا تستطيع هذه المحفظة حيازة أصل TOKEN التابع لهذا المُصدِر (issuer).
- sv: Ingen trustline finns. Den här plånboken kan inte hålla den här emittentens TOKEN-tillgång.

## `definitions.trust.remove`

- en: Remove Trustline
- pt-BR: Remover trustline
- es: Quitar línea de confianza
- fr: Retirer la trustline
- de: Trustline entfernen
- ja: トラストライン（trust line）を外す
- ko: 트러스트 라인 제거
- zh-CN: 移除信任线（trust line）
- hi: ट्रस्टलाइन हटाएँ (trustline)
- ar: إزالة خط الثقة (trust line)
- sv: Ta bort Trustline

## `destination-tag.d07f561a`

- en: Destination Tag
- pt-BR: Destination tag
- es: Etiqueta de destino
- fr: Destination tag
- de: (same as English)
- ja: 宛先タグ（destination tag）
- ko: 목적지 태그
- zh-CN: 目的地标签（destination tag）
- hi: डेस्टिनेशन टैग (destination tag)
- ar: وسم الوجهة (destination tag)
- sv: (same as English)

## `destination-tags-and-memos.2178c264`

- en: Destination tags and memos
- pt-BR: Destination tags e memos
- es: Etiquetas de destino y memos
- fr: Destination tags et mémos
- de: Destination Tags und Memos
- ja: 宛先タグ（destination tag）とメモ
- ko: 목적지 태그(destination tag)와 메모
- zh-CN: 目的地标签（destination tag）与备注（memo）
- hi: डेस्टिनेशन टैग (destination tag) और मेमो (memo)
- ar: أوسمة الوجهة (destination tag) والمذكرات (memo)
- sv: Destination tags och memos

## `dex-amm.22b33553`

- en: DEX + AMM
- pt-BR: (same as English)
- es: (same as English)
- fr: (same as English)
- de: (same as English)
- ja: (same as English)
- ko: (same as English)
- zh-CN: (same as English)
- hi: (same as English)
- ar: (same as English)
- sv: (same as English)

## `dex-offers-and-amms.93651ac8`

- en: DEX, offers, and AMMs
- pt-BR: DEX, ofertas e AMMs
- es: DEX, ofertas y AMM
- fr: DEX, offres et AMM
- de: DEX, Offers und AMMs
- ja: DEX、オファー、AMM
- ko: DEX, 오퍼, AMM
- zh-CN: DEX、挂单（offer）与 AMM
- hi: DEX, ऑफ़र (offer) और AMM
- ar: DEX والعروض (offer) وAMM
- sv: DEX, erbjudanden och AMM:er

## `distinguish-balance-limit-controls-a.e936c1d1`

- en: {s1} distinguish balance, limit, controls and reserves.
- pt-BR: {s1} distinga saldo, limite, controles e reservas.
- es: {s1} distingue saldo, límite, controles y reservas.
- fr: {s1} distinguez le solde, la limite, les contrôles et les réserves.
- de: {s1} unterscheide Saldo, Limit, Kontrollen und Reserven.
- ja: {s1} 残高、上限、制御、リザーブ（reserve）を区別します。
- ko: {s1} 잔액, 한도, 제어, 준비금을 구분하세요.
- zh-CN: {s1}区分余额、限额、控制与准备金（reserve）。
- hi: {s1} बैलेंस, लिमिट (limit), नियंत्रण और रिज़र्व (reserve) अलग पहचानें।
- ar: {s1} ميّز الرصيد والحد والضوابط والاحتياطيات (reserve).
- sv: {s1} skilj saldo, limit, kontroller och reserver åt.

## `do-you-need-a-trust-line-to-receive.e5034039`

- en: Do you need a trust line to receive native XRP?
- pt-BR: Você precisa de uma trust line para receber XRP nativo?
- es: ¿Necesitas una línea de confianza para recibir XRP nativo?
- fr: Faut-il une trust line pour recevoir du XRP natif ?
- de: Brauchst du eine Trust Line, um natives XRP zu empfangen?
- ja: ネイティブのXRPを受け取るのに、トラストライン（trust line）は必要ですか？
- ko: 네이티브 XRP를 받으려면 트러스트 라인(trust line)이 필요한가요?
- zh-CN: 接收原生 XRP 需要信任线（trust line）吗？
- hi: मूल XRP पाने के लिए क्या ट्रस्ट लाइन (trust line) चाहिए?
- ar: هل تحتاج خط ثقة (trust line) لاستلام XRP الأصلي؟
- sv: Behöver du en trust line för att ta emot native XRP?

## `does-a-trustline-prove-safety.e60fa2c6`

- en: Does a trustline prove safety?
- pt-BR: Uma trustline prova segurança?
- es: ¿Una línea de confianza demuestra seguridad?
- fr: Une trustline prouve-t-elle la sûreté ?
- de: Beweist eine Trustline Sicherheit?
- ja: トラストライン（trust line）は安全性を証明しますか？
- ko: 트러스트 라인(trust line)이 안전을 증명하나요?
- zh-CN: 信任线（trust line）能证明安全吗？
- hi: क्या ट्रस्टलाइन (trustline) सुरक्षा साबित करती है?
- ar: هل يثبت خط الثقة (trust line) الأمان؟
- sv: Bevisar en trustline säkerhet?

## `does-changing-an-app-password-fix-a.002dd115`

- en: Does changing an app password fix a leaked seed?
- pt-BR: Trocar a senha de um aplicativo conserta uma seed vazada?
- es: ¿Cambiar la contraseña de una app arregla una semilla filtrada?
- fr: Changer le mot de passe d’une application répare-t-il un seed divulgué ?
- de: Behebt das Ändern eines App-Passworts die Kompromittierung eines geleakten Seeds?
- ja: アプリのパスワードを変えると、漏れたシード（seed）は直りますか？
- ko: 앱 비밀번호를 바꾸면 유출된 시드(seed)가 고쳐지나요?
- zh-CN: 更改应用密码能修复已泄露的种子（seed）吗？
- hi: क्या ऐप का पासवर्ड बदलने से लीक हुआ सीड (seed) ठीक हो जाता है?
- ar: هل يصلح تغيير كلمة مرور التطبيق بذرة (seed) مسربة؟
- sv: Åtgärdar ett ändrat applösenord en läckt seed?

## `does-disabling-master-signing-disabl.02780c47`

- en: Does disabling master signing disable a regular key too?
- pt-BR: Desativar o master signing também desativa uma regular key?
- es: ¿Desactivar la firma maestra desactiva también una clave regular?
- fr: Désactiver la signature master désactive-t-il aussi une regular key ?
- de: Schaltet das Deaktivieren des Master-Signierens auch einen Regular Key aus?
- ja: マスター署名を無効にすると、レギュラーキー（regular key）も無効になりますか？
- ko: 마스터 서명을 끄면 레귤러 키(regular key)도 꺼지나요?
- zh-CN: 禁用主密钥签名，也会禁用常规密钥（regular key）吗？
- hi: क्या मास्टर साइनिंग (master signing) बंद करने से रेगुलर की (regular key) भी बंद हो जाती है?
- ar: هل تعطيل التوقيع بالمفتاح الرئيسي (master key) يعطّل المفتاح العادي (regular key) أيضاً؟
- sv: Inaktiverar avstängd mastersignering också en regular key?

## `does-freezing-an-issued-token-mean-t.021d0f68`

- en: Does freezing an issued token mean the issuer can freeze the holder native XRP?
- pt-BR: Aplicar freeze a um token emitido significa que o emissor pode aplicar freeze ao XRP nativo do detentor?
- es: ¿Congelar un token emitido significa que el emisor puede congelar el XRP nativo del tenedor?
- fr: Geler un jeton émis signifie-t-il que l’émetteur peut geler le XRP natif du détenteur ?
- de: Bedeutet das Einfrieren eines emittierten Tokens, dass der Emittent das native XRP des Inhabers einfrieren kann?
- ja: 発行トークンをフリーズ（freeze）すると、発行者は保有者のネイティブXRPをフリーズできますか？
- ko: 발행 토큰을 동결(freeze)하면 발행자가 보유자의 네이티브 XRP도 동결할 수 있나요?
- zh-CN: 冻结（freeze）一枚发行代币，是否意味着发行方可以冻结持有人的原生 XRP？
- hi: क्या जारी टोकन को फ़्रीज़ (freeze) करने का अर्थ है कि जारीकर्ता (issuer) धारक का मूल XRP फ़्रीज़ कर सकता है?
- ar: هل يعني تجميد (freeze) رمز مُصدَر أن المُصدِر (issuer) يستطيع تجميد XRP الأصلي لدى الحائز؟
- sv: Betyder frysning av en emitterad token att emittenten kan frysa innehavarens native XRP?

## `draw-a-box-for-each-account-from-les.ad557ea8`

- en: Draw a box for each account from lesson 1. Under each, list enabled master signing, regular key and signer-list route separately. Add unknown if the public record does not answer a question; do not request anyone secret to complete the map.
- pt-BR: Desenhe uma caixa para cada conta da lição 1. Embaixo de cada uma, liste à parte master signing ativado, regular key e caminho de signer list. Acrescente desconhecido se o registro público não responde a uma pergunta; não peça o segredo de ninguém para completar o mapa.
- es: Dibuja un recuadro por cada cuenta de la lección 1. Debajo de cada una, lista por separado la firma maestra habilitada, la clave regular y la vía de la lista de firmantes. Agrega desconocido si el registro público no responde una pregunta; no pidas el secreto de nadie para completar el mapa.
- fr: Dessinez une case pour chaque compte de la leçon 1. Sous chacune, listez séparément la signature master activée, la regular key et la voie de signer list. Ajoutez inconnu si l’enregistrement public ne répond pas à une question ; ne demandez le secret de personne pour compléter la carte.
- de: Zeichne für jedes Konto aus Lektion 1 ein Kästchen. Liste darunter aktiviertes Master-Signieren, Regular Key und den Signer-List-Weg getrennt auf. Schreib unbekannt, wenn der öffentliche Datensatz eine Frage nicht beantwortet; verlange von niemandem ein Geheimnis, um die Karte zu vervollständigen.
- ja: レッスン1の各アカウントに箱を描いてください。それぞれの下に、有効なマスター署名、レギュラーキー（regular key）、署名者リスト（signer list）の経路を別々に書いてください。公開記録が質問に答えないなら、不明と加えてください。地図を完成させるために、誰の秘密も求めないでください。
- ko: 레슨 1의 각 계정에 상자를 그리세요. 그 아래에 켜진 마스터 서명, 레귤러 키(regular key), 서명자 목록(signer list) 경로를 따로 적으세요. 공개 기록이 답을 주지 않으면 알 수 없음을 추가하세요. 지도를 채우려고 누구의 비밀도 요구하지 마세요.
- zh-CN: 为第 1 课的每个账户画一个框。每个框下分别列出已启用的主密钥签名、常规密钥（regular key）和签名者列表（signer list）途径。如果公开记录回答不了某个问题，就写上未知；不要为了完成这张图去索取任何人的秘密。
- hi: पाठ 1 के हर खाते के लिए एक बॉक्स बनाएँ। हर एक के नीचे चालू मास्टर साइनिंग (master signing), रेगुलर की (regular key) और साइनर-लिस्ट (signer list) मार्ग अलग-अलग लिखें। यदि सार्वजनिक रिकॉर्ड प्रश्न का उत्तर न दे तो अज्ञात जोड़ें; नक्शा पूरा करने के लिए किसी का सीक्रेट (secret) न माँगें।
- ar: ارسم مربعاً لكل حساب من الدرس 1. تحت كل منها، اذكر بشكل منفصل التوقيع بالمفتاح الرئيسي (master key) المفعّل، والمفتاح العادي (regular key)، ومسار قائمة الموقّعين (signer list). أضف «غير معروف» إذا لم يجب السجل العام عن سؤال؛ ولا تطلب سر أي شخص لإكمال الخريطة.
- sv: Rita en ruta för varje konto från lektion 1. Under var och en, lista aktiverad mastersignering, regular key och signer-list-väg separat. Lägg till okänt om den publika posten inte besvarar en fråga; be inte om någons hemlighet för att slutföra kartan.

## `each-loan-sets-its-principal-interes.f5bf8de0`

- en: Each loan sets its principal, interest rate, payment schedule, fees and grace period up front.
- pt-BR: Cada empréstimo define antecipadamente o principal, a taxa de juros, o cronograma de pagamentos, as tarifas e o período de carência.
- es: Cada préstamo fija de antemano el principal, la tasa de interés, el calendario de pagos, las comisiones y el periodo de gracia.
- fr: Chaque prêt fixe dès le départ son principal, son taux d’intérêt, son calendrier de paiements, ses frais et son délai de grâce.
- de: Jeder Kredit legt vorab Kreditsumme, Zinssatz, Zahlungsplan, Gebühren und Kulanzfrist fest.
- ja: 各ローンは、元本、金利、返済スケジュール、手数料、猶予期間を最初に決めます。
- ko: 각 대출은 원금, 이자율, 상환 일정, 수수료, 유예 기간을 처음에 정합니다.
- zh-CN: 每笔贷款事先确定本金、利率、还款计划、费用和宽限期。
- hi: हर लोन पहले से अपना मूलधन, ब्याज दर, भुगतान शेड्यूल, फ़ीस और ग्रेस पीरियड तय करता है।
- ar: يحدد كل قرض مسبقاً أصل المبلغ وسعر الفائدة وجدول السداد والرسوم وفترة السماح.
- sv: Varje lån sätter kapitalbelopp, ränta, betalningsplan, avgifter och respitperiod i förväg.

## `each-payment-is-split-into-principal.7531ec70`

- en: Each payment is split into principal, interest and fees.
- pt-BR: Cada pagamento é dividido em principal, juros e tarifas.
- es: Cada pago se divide en principal, intereses y comisiones.
- fr: Chaque paiement se répartit entre principal, intérêts et frais.
- de: Jede Zahlung teilt sich in Tilgung, Zinsen und Gebühren.
- ja: 各返済は元本、利息、手数料に分けられます。
- ko: 각 상환은 원금, 이자, 수수료로 나뉩니다.
- zh-CN: 每次还款分为本金、利息和费用。
- hi: हर भुगतान मूलधन, ब्याज और फ़ीस में बँटता है।
- ar: تُقسَّم كل دفعة إلى أصل المبلغ والفائدة والرسوم.
- sv: Varje betalning delas upp i kapital, ränta och avgifter.

## `estimate-the-reserve-for-a-simple-ac.4984109c`

- en: Estimate the reserve for a simple account. Actual ownership and reserve behavior can vary by object type.
- pt-BR: Estime a reserva de uma conta simples. A posse real e o comportamento da reserva podem variar conforme o tipo de objeto.
- es: Estima la reserva de una cuenta simple. La titularidad real y el comportamiento de la reserva pueden variar según el tipo de objeto.
- fr: Estimez la réserve d’un compte simple. La propriété réelle et le comportement de la réserve peuvent varier selon le type d’objet.
- de: Schätze die Reserve für ein einfaches Konto. Tatsächliches Eigentum und das Reserveverhalten können je nach Objektart abweichen.
- ja: 単純なアカウントのリザーブ（reserve）を見積もってください。実際の所有とリザーブの振る舞いは、オブジェクトの種類によって異なり得ます。
- ko: 단순한 계정의 준비금을 추정하세요. 실제 소유와 준비금 동작은 오브젝트 유형에 따라 달라질 수 있습니다.
- zh-CN: 估算一个简单账户的准备金（reserve）。实际的所有权和准备金行为可以因对象类型而不同。
- hi: एक साधारण खाते का रिज़र्व (reserve) अनुमान लगाएँ। वास्तविक स्वामित्व और रिज़र्व व्यवहार वस्तु के प्रकार के अनुसार बदल सकता है।
- ar: قدّر الاحتياطي (reserve) لحساب بسيط. الملكية الفعلية وسلوك الاحتياطي قد يختلفان حسب نوع العنصر.
- sv: Uppskatta reserven för ett enkelt konto. Faktiskt ägande och reservbeteende kan variera efter objekttyp.

## `every-displayed-xrp-is-spendable-som.2dedfbaa`

- en: {s1} Every displayed $XRP is spendable.{br2}{s3} Some may be required for account and owner reserves.
- pt-BR: {s1} Todo $XRP exibido pode ser gasto.{br2}{s3} Parte pode ser exigida para a reserva da conta e a reserva do dono.
- es: {s1} Todo el $XRP mostrado se puede gastar.{br2}{s3} Parte puede hacer falta para la reserva de la cuenta y las reservas de propietario.
- fr: {s1} Chaque $XRP affiché peut être dépensé.{br2}{s3} Une partie peut être exigée pour les réserves du compte et du propriétaire.
- de: {s1} Jedes angezeigte $XRP ist ausgebbar.{br2}{s3} Ein Teil kann für Konto- und Owner-Reserven nötig sein.
- ja: {s1} 表示された$XRPはすべて使える。{br2}{s3} 一部は、アカウントと所有者のリザーブ（reserve）に必要かもしれません。
- ko: {s1} 표시된 $XRP는 모두 쓸 수 있습니다.{br2}{s3} 일부는 계정 준비금과 소유 준비금에 필요할 수 있습니다.
- zh-CN: {s1} 显示出来的每一笔 $XRP 都可以花。{br2}{s3}有一部分可能是账户准备金和所有者准备金所需要的。
- hi: {s1} दिखाया गया हर $XRP खर्च किया जा सकता है।{br2}{s3} कुछ खाता और ओनर रिज़र्व (owner reserve) के लिए ज़रूरी हो सकता है।
- ar: {s1} كل $XRP معروض قابل للإنفاق.{br2}{s3} قد يُلزم بعضه لاحتياطي الحساب واحتياطي المالك (reserve).
- sv: {s1} Varje visad $XRP går att spendera.{br2}{s3} En del kan krävas för konto- och ägarreserver.

## `every-number-here-is-a-made-up-examp.7b5dde92`

- en: Every number here is a made-up example in a generic token, taken from the worked example on xrpl.org. No fees are charged in this example.
- pt-BR: Todos os números aqui são exemplos inventados em um token genérico, tirados do exemplo resolvido no xrpl.org. Nenhuma tarifa é cobrada neste exemplo.
- es: Todos los números aquí son ejemplos inventados en un token genérico, tomados del ejemplo resuelto de xrpl.org. En este ejemplo no se cobran comisiones.
- fr: Tous les chiffres ici sont des exemples inventés dans un token générique, tirés de l’exemple détaillé de xrpl.org. Aucuns frais ne sont facturés dans cet exemple.
- de: Alle Zahlen hier sind erfundene Beispiele in einem generischen Token, übernommen aus dem Rechenbeispiel auf xrpl.org. In diesem Beispiel fallen keine Gebühren an.
- ja: ここの数字はすべて、汎用トークンで作った架空の例で、xrpl.orgの計算例に基づいています。この例では手数料はかかりません。
- ko: 여기 나오는 숫자는 모두 일반 토큰으로 만든 가상의 예시이며, xrpl.org의 계산 예시를 따랐습니다. 이 예시에서는 수수료가 없습니다.
- zh-CN: 这里的所有数字都是用一种通用代币编出来的示例，取自 xrpl.org 上的计算示例。本例中不收取任何费用。
- hi: यहाँ हर आँकड़ा एक सामान्य टोकन में बनाया गया काल्पनिक उदाहरण है, जो xrpl.org के हल किए गए उदाहरण से लिया गया है। इस उदाहरण में कोई फ़ीस नहीं ली जाती।
- ar: كل رقم هنا مثال مُختلق بتوكن عام، مأخوذ من المثال المحلول على xrpl.org. لا تُفرض أي رسوم في هذا المثال.
- sv: Varje siffra här är ett påhittat exempel i en generisk token, hämtat från det genomarbetade exemplet på xrpl.org. Inga avgifter tas ut i det här exemplet.

## `explain-why-xrp-needs-no-trust-line.ce59177b`

- en: Explain why XRP needs no trust line and why a ticker alone is insufficient.
- pt-BR: Explique por que o XRP não precisa de trust line e por que um ticker, sozinho, não basta.
- es: Explica por qué XRP no necesita línea de confianza y por qué un ticker solo no alcanza.
- fr: Expliquez pourquoi XRP n’a pas besoin de trust line, et pourquoi un ticker seul ne suffit pas.
- de: Erkläre, warum XRP keine Trust Line braucht und warum ein Ticker allein nicht reicht.
- ja: XRPにトラストライン（trust line）が不要な理由と、ティッカーだけでは不十分な理由を説明する。
- ko: XRP에 트러스트 라인(trust line)이 필요 없는 이유와, 티커만으로는 부족한 이유를 설명하세요.
- zh-CN: 说明为什么 XRP 不需要信任线（trust line），以及为什么单靠代码并不够。
- hi: समझाएँ कि XRP को ट्रस्ट लाइन (trust line) क्यों नहीं चाहिए और अकेला टिकर क्यों अपर्याप्त है।
- ar: اشرح لماذا لا يحتاج XRP إلى خط ثقة (trust line) ولماذا لا يكفي الرمز المختصر (ticker) وحده.
- sv: Förklara varför XRP inte behöver någon trust line och varför en ticker ensam inte räcker.

## `explain-your-answer-without-looking.0a3835d8`

- en: Explain your answer without looking at the worked example, then compare. If you guessed, revisit the relevant section. The checkboxes and quiz feedback stay on this page only; keep your project notes yourself.
- pt-BR: Explique sua resposta sem olhar o exemplo resolvido e depois compare. Se você adivinhou, volte à seção correspondente. As caixas de marcação e o retorno do quiz ficam só nesta página; guarde você mesmo as notas do projeto.
- es: Explica tu respuesta sin mirar el ejemplo resuelto y después compara. Si adivinaste, vuelve a la sección correspondiente. Las casillas y la respuesta del cuestionario se quedan solo en esta página; guarda tú mismo las notas del proyecto.
- fr: Expliquez votre réponse sans regarder l’exemple traité, puis comparez. Si vous avez deviné, revenez à la section concernée. Les cases et le retour du quiz restent sur cette page seulement ; conservez vous-même vos notes de projet.
- de: Erkläre deine Antwort, ohne das ausgearbeitete Beispiel anzusehen, und vergleiche danach. Wenn du geraten hast, geh den betreffenden Abschnitt noch einmal durch. Die Markierungen und das Quiz-Feedback bleiben nur auf dieser Seite; deine Projektnotizen behältst du selbst.
- ja: 解説例を見ずに答えを説明し、その後で比べてください。推測したなら、関係する節に戻ってください。チェック欄とクイズの結果は、このページだけに残ります。プロジェクトメモは自分で保管してください。
- ko: 풀어 본 예시를 보지 말고 답을 설명한 다음 비교하세요. 추측했다면 해당 부분을 다시 보세요. 체크박스와 퀴즈 피드백은 이 페이지에만 남습니다. 프로젝트 노트는 직접 보관하세요.
- zh-CN: 先不看已做好的示例，说明你的答案，然后再对照。如果你是猜的，就回到相关小节。勾选框和测验反馈只留在这一页；项目笔记请你自己保存。
- hi: हल उदाहरण देखे बिना अपना उत्तर समझाएँ, फिर तुलना करें। यदि अनुमान लगाया, तो संबंधित भाग फिर पढ़ें। चेकबॉक्स और क्विज़ फ़ीडबैक केवल इस पृष्ठ पर रहते हैं; अपने प्रोजेक्ट नोट्स स्वयं रखें।
- ar: اشرح إجابتك من غير النظر إلى المثال المحلول، ثم قارن. إذا خمّنت، عُد إلى القسم المناسب. مربعات التحديد وتغذية الاختبار تبقى في هذه الصفحة فقط؛ واحتفظ بملاحظات مشروعك بنفسك.
- sv: Förklara ditt svar utan att titta på det genomarbetade exemplet, och jämför sedan. Om du gissade, gå tillbaka till det relevanta avsnittet. Kryssrutorna och quizåterkopplingen stannar bara på den här sidan; spara dina projektanteckningar själv.

## `family-access-planning-and-ledger-si.553a225c`

- en: Family access planning and ledger signing authority are different layers; document both without exposing secrets.
- pt-BR: O planejamento de acesso da família e a autoridade de assinatura no ledger são camadas diferentes; documente as duas sem expor segredos.
- es: Planear el acceso familiar y la autoridad de firma del ledger son capas distintas; documenta las dos sin exponer secretos.
- fr: La planification d’accès pour la famille et l’autorité de signature du registre sont des couches différentes ; documentez les deux sans exposer de secrets.
- de: Familienzugang und Signierbefugnis im Ledger sind verschiedene Ebenen; dokumentiere beide, ohne Geheimnisse offenzulegen.
- ja: 家族のアクセス計画と、レジャーの署名権限は別の層です。秘密を出さずに、両方を記録してください。
- ko: 가족 접근 계획과 원장 서명 권한은 서로 다른 층입니다. 비밀을 드러내지 말고 둘 다 문서화하세요.
- zh-CN: 家庭访问安排和账本签名权限是不同的层；两层都要记录，但不要暴露秘密。
- hi: परिवार की पहुँच की योजना और लेजर साइनिंग अथॉरिटी (signing authority) अलग परतें हैं; सीक्रेट (secret) खोले बिना दोनों लिखें।
- ar: تخطيط وصول العائلة وسلطة التوقيع (signing) على السجل طبقتان مختلفتان؛ وثّق الاثنتين من غير كشف الأسرار.
- sv: Planering av familjeåtkomst och ledger-signeringsbehörighet är olika lager; dokumentera båda utan att exponera hemligheter.

## `fee.c6e89c9c`

- en: Fee
- pt-BR: Taxa
- es: Costo
- fr: Frais
- de: Gebühr
- ja: 手数料
- ko: 수수료
- zh-CN: 费用
- hi: फ़ीस (fee)
- ar: الرسم
- sv: Avgift

## `fees.72abbc92`

- en: Fees
- pt-BR: Tarifas
- es: Comisiones
- fr: Frais
- de: Gebühren
- ja: 手数料
- ko: 수수료
- zh-CN: 费用
- hi: फ़ीस
- ar: الرسوم
- sv: Avgifter

## `fictional-issuer-a-has-master-signin.286a3096`

- en: Fictional Issuer A has master signing disabled, a regular key assigned, and a signer list of three people with weight one each and quorum two. This is an inspection example, not a suggested configuration.
- pt-BR: O Issuer A fictício tem master signing desativado, uma regular key atribuída e uma signer list de três pessoas, cada uma com peso um, e quórum dois. Este é um exemplo de inspeção, não uma configuração sugerida.
- es: El Issuer A ficticio tiene la firma maestra desactivada, una clave regular asignada y una lista de firmantes de tres personas con peso uno cada una y quórum dos. Es un ejemplo de inspección, no una configuración sugerida.
- fr: L’Issuer A fictif a la signature master désactivée, une regular key assignée, et une signer list de trois personnes de poids un chacune, avec un quorum de deux. C’est un exemple d’inspection, pas une configuration suggérée.
- de: Der fiktive Issuer A hat Master-Signieren deaktiviert, einen Regular Key zugewiesen und eine Signer List aus drei Personen mit jeweils Gewicht eins und Quorum zwei. Das ist ein Prüfbeispiel, keine empfohlene Konfiguration.
- ja: 架空のIssuer Aは、マスター署名が無効で、レギュラーキー（regular key）が割り当てられ、重み1ずつ、クォーラム（quorum）2の3人からなる署名者リスト（signer list）を持っています。これは点検の例であり、推奨する構成ではありません。
- ko: 가상의 Issuer A는 마스터 서명이 꺼져 있고, 레귤러 키(regular key)가 지정되어 있으며, 가중치 1인 사람 세 명과 서명 가중치 충족 기준(quorum) 2의 서명자 목록(signer list)이 있습니다. 이것은 점검 예시이지 권장 구성이 아닙니다.
- zh-CN: 虚构的 Issuer A 已禁用主密钥签名，指定了一把常规密钥（regular key），并有一份三人签名者列表（signer list），每人权重为 1，签名权重门槛（quorum）为 2。这是一个检查示例，不是建议的配置。
- hi: काल्पनिक Issuer A में मास्टर साइनिंग (master signing) बंद है, एक रेगुलर की (regular key) नियत है, और तीन लोगों की साइनर लिस्ट (signer list) है जिनमें प्रत्येक का वेट एक और कोरम (quorum) दो है। यह जाँच का उदाहरण है, सुझाई गई कॉन्फ़िगरेशन नहीं।
- ar: لدى Issuer A الخيالي توقيع بالمفتاح الرئيسي (master key) معطّل، ومفتاح عادي (regular key) معيَّن، وقائمة موقّعين (signer list) من ثلاثة أشخاص بوزن واحد لكل منهم ونصاب (quorum) اثنين. هذا مثال فحص، لا إعداداً مقترحاً.
- sv: Fiktiva Issuer A har mastersignering inaktiverad, en regular key tilldelad och en signer list med tre personer med vikt ett vardera och quorum två. Detta är ett granskningsexempel, inte en föreslagen konfiguration.

## `first-check-the-network-and-exact-as.aadd4c6c`

- en: First check the network and exact asset identity. Display support and ledger existence are different. Do not create repeated trust lines or send money to make a logo appear.
- pt-BR: Primeiro confira a rede e a identidade exata do ativo. Suporte de exibição e existência no ledger são coisas diferentes. Não crie trust lines repetidas nem envie dinheiro para um logo aparecer.
- es: Primero revisa la red y la identidad exacta del activo. Que se muestre en una interfaz y que exista en el ledger son cosas distintas. No crees líneas de confianza repetidas ni envíes dinero para que aparezca un logo.
- fr: Vérifiez d’abord le réseau et l’identité exacte de l’actif. La prise en charge de l’affichage et l’existence sur le registre sont deux choses différentes. Ne créez pas des trust lines répétées et n’envoyez pas d’argent pour faire apparaître un logo.
- de: Prüfe zuerst das Netzwerk und die genaue Asset-Identität. Ob eine Oberfläche das Asset anzeigen kann und ob es im Ledger existiert, sind zwei verschiedene Dinge. Erstelle nicht wiederholt Trust Lines und sende kein Geld, damit ein Logo erscheint.
- ja: まずネットワークと、正確な資産の識別情報を確認してください。表示の対応と、レジャー上の存在は別です。ロゴを出すために、トラストライン（trust line）を繰り返して作ったり、お金を送ったりしないでください。
- ko: 먼저 네트워크와 정확한 자산 정체성을 확인하세요. 화면에 보이는 것과 원장에 있는 것은 다릅니다. 로고가 보이게 하려고 트러스트 라인을 반복 생성하거나 돈을 보내지 마세요.
- zh-CN: 先检查网络和确切的资产身份。能否在界面里显示，和账本上是否存在，是两回事。不要为了让 Logo 出现而反复创建信任线（trust line），或把钱发出去。
- hi: पहले नेटवर्क और सटीक परिसंपत्ति पहचान जाँचें। प्रदर्शन समर्थन और लेजर पर मौजूदगी अलग बातें हैं। लोगो दिखाने के लिए बार-बार ट्रस्ट लाइन (trust line) न बनाएँ और पैसा न भेजें।
- ar: تحقق أولاً من الشبكة وهوية الأصل بالضبط. دعم العرض والوجود على السجل أمران مختلفان. لا تنشئ خطوط ثقة (trust line) متكررة ولا ترسل مالاً ليظهر شعار.
- sv: Kontrollera först nätverket och den exakta tillgångsidentiteten. Stöd för visning och existens i ledger är olika saker. Skapa inte upprepade trust lines och skicka inte pengar för att få en logotyp att synas.

## `flags-uri-taxon-offers-transfer-fees.f3d2bfe9`

- en: Flags, URI, taxon, offers, transfer fees, and lifecycle.
- pt-BR: Flags, URI, taxon, ofertas, taxas de transferência e ciclo de vida.
- es: Flags, URI, taxon, ofertas, comisiones de transferencia y ciclo de vida.
- fr: Flags, URI, taxon, offres, frais de transfert et cycle de vie.
- de: Flags, URI, Taxon, Offers, Transfergebühren und Lebenszyklus.
- ja: フラグ（flags）、URI、taxon、オファー、移転手数料、ライフサイクル。
- ko: 플래그(flags), URI, 택손(taxon), 오퍼, 전송 수수료, 수명 주기.
- zh-CN: 标志（flags）、URI、分类码（taxon）、挂单（offer）、转让费和生命周期。
- hi: फ़्लैग (flags), URI, टैक्सन (taxon), ऑफ़र (offer), ट्रांसफ़र फ़ीस और जीवनचक्र।
- ar: الأعلام (flags)، وURI، والتصنيف (taxon)، والعروض (offer)، ورسوم النقل، ودورة الحياة.
- sv: Flaggor, URI, taxon, erbjudanden, överföringsavgifter och livscykel.

## `follow-a-fictional-neighborhood-club.3379ae6e`

- en: Follow a fictional neighborhood club from workshop credits to a collectible and a booking flow. Each lesson contains definitions, a guided paper worksheet, a worked decision, common mistakes and questions with explanations. Read the lesson, attempt the worksheet before checking the answer, and keep the resulting page of notes. There is no account, score certificate or saved learning profile.
- pt-BR: Acompanhe um clube de bairro fictício, dos créditos de oficina a um colecionável e a um fluxo de agendamento. Cada lição tem definições, uma ficha guiada no papel, uma decisão resolvida, erros comuns e perguntas com explicação. Leia a lição, tente a ficha antes de conferir a resposta e guarde a página de notas. Não há conta, certificado de pontuação nem perfil de aprendizado salvo.
- es: Sigue a un club ficticio del barrio, desde créditos de taller hasta un coleccionable y un flujo de reservas. Cada lección tiene definiciones, una hoja de trabajo guiada en papel, una decisión resuelta, errores comunes y preguntas con explicación. Lee la lección, intenta la hoja antes de ver la respuesta y conserva la página de notas. No hay cuenta, certificado de puntaje ni perfil de aprendizaje guardado.
- fr: Suivez un club de quartier fictif, des crédits d’atelier jusqu’à un objet de collection et un parcours de réservation. Chaque leçon contient des définitions, une feuille guidée sur papier, une décision traitée, des erreurs fréquentes et des questions avec explications. Lisez la leçon, tentez la feuille avant de vérifier la réponse, et gardez la page de notes qui en résulte. Il n’y a pas de compte, de certificat de score ni de profil d’apprentissage enregistré.
- de: Begleite einen fiktiven Nachbarschaftsclub von Workshop-Credits über ein Sammlerstück bis zu einem Buchungsablauf. Jede Lektion enthält Definitionen, ein geführtes Papier-Arbeitsblatt, eine ausgearbeitete Entscheidung, häufige Fehler und Fragen mit Erklärungen. Lies die Lektion, versuch das Arbeitsblatt, bevor du die Antwort prüfst, und behalte die entstehende Notizseite. Es gibt kein Konto, kein Punktezeugnis und kein gespeichertes Lernprofil.
- ja: 架空の近所のクラブを、ワークショップのクレジットから収集品、予約の流れまで追ってください。各レッスンには、定義、案内付きの紙のワークシート、解説済みの判断、よくある誤り、説明付きの質問があります。レッスンを読み、答えを見る前にワークシートに取り組み、できたメモのページを残してください。アカウントも、得点の証明書も、保存される学習プロフィールもありません。
- ko: 가상의 동네 클럽을 따라 워크숍 크레딧에서 수집품과 예약 흐름까지 가세요. 각 레슨에는 정의, 안내된 종이 작업지, 풀어 본 결정, 흔한 실수, 설명이 있는 질문이 있습니다. 레슨을 읽고, 답을 보기 전에 작업지를 시도하고, 나온 노트 한 장을 보관하세요. 계정, 점수 증명서, 저장된 학습 프로필은 없습니다.
- zh-CN: 跟随一家虚构的邻里俱乐部，从工坊积分到一件收藏品，再到预约流程。每一课都有定义、一份引导式纸面工作表、一个已做好的决定、常见错误和带解释的问题。先读这一课，在核对答案之前试做工作表，并留下那一页笔记。这里没有账户、分数证书或保存的学习档案。
- hi: एक काल्पनिक मोहल्ले के क्लब को वर्कशॉप क्रेडिट से संग्रहणीय वस्तु और बुकिंग प्रवाह तक देखें। हर पाठ में परिभाषाएँ, निर्देशित कागज़ी वर्कशीट, हल निर्णय, आम गलतियाँ और स्पष्टीकरण वाले प्रश्न हैं। पाठ पढ़ें, उत्तर देखने से पहले वर्कशीट करें, और नोट्स का वह पृष्ठ रखें। कोई खाता, अंक प्रमाणपत्र या सहेजी सीखने की प्रोफ़ाइल नहीं है।
- ar: تابع نادياً خيالياً في الحي من أرصدة الورشة إلى مقتنى ومسار حجز. يحتوي كل درس على تعريفات وورقة عمل ورقية موجهة وقرار محلول وأخطاء شائعة وأسئلة مع شروح. اقرأ الدرس، وحاول الورقة قبل التحقق من الجواب، واحتفظ بصفحة الملاحظات الناتجة. لا يوجد حساب ولا شهادة درجات ولا ملف تعلم محفوظ.
- sv: Följ en fiktiv grannskapsklubb från verkstadskrediter till ett samlarobjekt och ett bokningsflöde. Varje lektion innehåller definitioner, ett guidat pappersarbetsblad, ett genomarbetat beslut, vanliga misstag och frågor med förklaringar. Läs lektionen, försök med arbetsbladet innan du kontrollerar svaret, och spara den resulterande sidan med anteckningar. Det finns inget konto, inget poängintyg och ingen sparad lärprofil.

## `footer.rights`

- en: © 2026 House of Cauliman. All rights reserved.
- pt-BR: © 2026 House of Cauliman. Todos os direitos reservados.
- es: © 2026 House of Cauliman. Todos los derechos reservados.
- fr: © 2026 House of Cauliman. Tous droits réservés.
- de: © 2026 House of Cauliman. Alle Rechte vorbehalten.
- ja: © 2026 House of Cauliman. 無断転載を禁じます。
- ko: © 2026 House of Cauliman. 모든 권리 보유.
- zh-CN: © 2026 House of Cauliman。保留所有权利。
- hi: © 2026 House of Cauliman. सर्वाधिकार सुरक्षित।
- ar: © 2026 House of Cauliman. جميع الحقوق محفوظة.
- sv: © 2026 House of Cauliman. Alla rättigheter förbehållna.

## `for-payments-compare-recipient-asset.6a526a68`

- en: For payments, compare recipient, asset identity, delivered amount and any required destination tag/reference with the stored intent. Partial payments make the requested amount unsafe as a receipt: inspect delivered_amount in metadata. Record a transaction once so a repeat callback cannot grant a second entitlement. Unknown or unavailable ledger evidence stays pending.
- pt-BR: Para pagamentos, compare destinatário, identidade do ativo, quantia entregue e qualquer destination tag/referência exigida com a intenção armazenada. Pagamentos parciais tornam a quantia pedida insegura como recibo: inspecione delivered_amount nos metadados. Registre uma transação uma vez, para um callback repetido não conceder um segundo direito. Evidência do ledger desconhecida ou indisponível continua pendente.
- es: Para los pagos, compara destinatario, identidad del activo, cantidad entregada y cualquier etiqueta de destino o referencia exigida con la intención guardada. Los pagos parciales hacen que la cantidad solicitada no sirva como comprobante: inspecciona delivered_amount en los metadatos. Registra una transacción una sola vez para que un callback repetido no conceda un segundo acceso. La evidencia del ledger desconocida o no disponible sigue pendiente.
- fr: Pour les paiements, comparez le destinataire, l’identité de l’actif, le montant livré et tout destination tag ou référence exigé avec l’intention enregistrée. Les paiements partiels rendent le montant demandé dangereux comme reçu : inspectez delivered_amount dans les métadonnées. Enregistrez une transaction une seule fois, pour qu’un callback répété ne puisse pas accorder un second droit. Une preuve de registre inconnue ou indisponible reste en attente.
- de: Vergleiche bei Zahlungen Empfänger, Asset-Identität, gelieferten Betrag und jedes nötige Destination Tag oder jede Referenz mit der gespeicherten Absicht. Teilzahlungen machen den angeforderten Betrag als Beleg unsicher: prüfe delivered_amount in den Metadaten. Zeichne eine Transaktion einmal auf, damit ein wiederholter Callback nicht eine zweite Berechtigung gewährt. Unbekannte oder nicht verfügbare Ledger-Nachweise bleiben ausstehend.
- ja: 支払いでは、受取人、資産の識別情報、引き渡された金額、必要な宛先タグ（destination tag）または参照を、保存した意図と照合してください。部分支払いは、要求した金額を領収として使うことを危険にします。メタデータのdelivered_amountを調べてください。トランザクションを一度記録し、繰り返すコールバックが2つ目の権利を付与できないようにします。レジャーの証拠が不明、または利用できないあいだは、保留のままです。
- ko: 지급이라면 받는 쪽, 자산 정체성, 전달된 금액, 필요한 목적지 태그(destination tag)/참조를 저장된 의도와 비교하세요. 부분 지급(partial payment) 때문에 요청 금액만으로 영수증을 만들면 위험합니다. 메타데이터의 delivered_amount를 살펴보세요. 트랜잭션을 한 번만 기록해서 반복 콜백이 두 번째 권리를 주지 않게 하세요. 원장 증거가 알 수 없거나 이용할 수 없으면 대기 상태로 두세요.
- zh-CN: 对于支付，把接收方、资产身份、交付金额，以及任何必需的目的地标签（destination tag）/参考，与所存储的意图比较。部分支付使请求金额不能安全地当作收据：请检查元数据中的 delivered_amount。一笔交易只记录一次，这样重复的回调（callback）不能再次授予权益。未知或拿不到的账本证据保持待定。
- hi: भुगतान के लिए प्राप्तकर्ता, परिसंपत्ति पहचान, डिलीवर राशि और कोई ज़रूरी डेस्टिनेशन टैग (destination tag)/संदर्भ संग्रहीत इरादे से तुलना करें। आंशिक भुगतान माँगी गई राशि को रसीद के रूप में असुरक्षित बनाते हैं: मेटाडेटा में delivered_amount देखें। लेनदेन एक बार दर्ज करें ताकि दोहरा कॉलबैक (callback) दूसरी हकदारी न दे। अज्ञात या अनुपलब्ध लेजर साक्ष्य लंबित रहता है।
- ar: للدفعات، قارن المستلم وهوية الأصل والمبلغ المسلَّم وأي وسم وجهة (destination tag) أو مرجع مطلوب بالقصد المخزَّن. الدفعات الجزئية (partial payment) تجعل المبلغ المطلوب غير آمن كإيصال: افحص delivered_amount في البيانات الوصفية (metadata). سجّل المعاملة مرة واحدة حتى لا يمنح إشعار راجع (callback) متكرر استحقاقاً ثانياً. دليل السجل المجهول أو غير المتاح يبقى معلقاً.
- sv: För betalningar, jämför mottagare, tillgångsidentitet, levererat belopp och eventuell obligatorisk destination tag/referens med den lagrade avsikten. Delbetalningar gör det begärda beloppet osäkert som kvitto: granska delivered_amount i metadata. Registrera en transaktion en gång så att en upprepad callback inte kan ge en andra rättighet. Okänt eller otillgängligt ledger-bevis förblir väntande.

## `for-the-signer-list-route-calculate.3ed3575f`

- en: For the signer-list route, calculate that any two weight-one signers reach quorum two, while one does not. Now circle the regular-key route: it is an alternative signing route. A two-person signer list does not force two-person control over every transaction while a separate single-key route remains.
- pt-BR: Para o caminho da signer list, calcule que quaisquer dois signatários de peso um alcançam o quórum dois, e um sozinho não alcança. Agora circule o caminho da regular key: ele é um caminho alternativo de assinatura. Uma signer list de duas pessoas não força o controle de duas pessoas em toda transação enquanto um caminho separado de chave única continuar existindo.
- es: Para la vía de la lista de firmantes, calcula que dos firmantes cualesquiera de peso uno llegan al quórum dos, y uno no. Ahora marca la vía de la clave regular: es una vía de firma alternativa. Una lista de firmantes de dos personas no obliga a un control de dos personas en cada transacción mientras quede una vía aparte de una sola clave.
- fr: Pour la voie de signer list, calculez que deux signataires de poids un atteignent le quorum de deux, alors qu’un seul ne l’atteint pas. Entourez maintenant la voie de regular key : c’est une voie de signature alternative. Une signer list à deux personnes n’impose pas un contrôle à deux personnes sur chaque transaction tant qu’une voie à clé unique séparée reste en place.
- de: Rechne für den Signer-List-Weg aus, dass zwei beliebige Signer mit Gewicht eins das Quorum zwei erreichen, einer aber nicht. Kreise jetzt den Regular-Key-Weg ein: Er ist ein alternativer Signierweg. Eine Signer List, die die Freigabe durch zwei Personen verlangt, erzwingt keine Kontrolle durch zwei Personen über jede Transaktion, solange ein separater Weg mit einem einzelnen Schlüssel bleibt.
- ja: 署名者リスト（signer list）の経路では、重み1の署名者なら2人でクォーラム（quorum）2に達し、1人では達しないと計算してください。次にレギュラーキー（regular key）の経路を囲んでください。それは代替の署名経路です。別の単一鍵の経路が残っているあいだ、2人の署名者リストは、すべてのトランザクションを2人の管理に強制しません。
- ko: 서명자 목록(signer list) 경로에서는 가중치가 1인 서명자 중 어느 두 명이든 가중치 합이 충족 기준인 2에 도달하지만, 한 명만으로는 도달하지 않는다는 것을 계산하세요. 이제 레귤러 키(regular key) 경로에 동그라미를 치세요. 이는 별도의 서명 경로입니다. 별도의 단일 키 경로가 남아 있으면, 두 명의 서명을 요구하는 서명자 목록이 있어도 모든 트랜잭션에 두 사람의 통제를 강제하지는 못합니다.
- zh-CN: 对于签名者列表（signer list）这条途径，算出任意两位权重为 1 的签名者可以达到权重门槛 2，而一位则不能。现在圈出常规密钥（regular key）途径：它是一条替代的签名途径。只要另一条单密钥途径还在，即使签名者列表要求两人签名，也不能保证每笔交易都由两个人控制。
- hi: साइनर-लिस्ट (signer list) मार्ग के लिए गणना करें कि वेट-एक वाले कोई भी दो साइनर (signer) कोरम (quorum) दो तक पहुँचते हैं, एक नहीं। अब रेगुलर-की (regular key) मार्ग पर घेरा लगाएँ: वह वैकल्पिक साइनिंग (signing) मार्ग है। जब अलग एकल-की (single-key) मार्ग बचा हो, तो दो लोगों की साइनर लिस्ट हर लेनदेन पर दो लोगों का नियंत्रण बाध्य नहीं करती।
- ar: لمسار قائمة الموقّعين (signer list)، احسب أن أي موقّعين بوزن واحد يبلغان النصاب (quorum) اثنين، بينما واحد لا يبلغه. الآن ضع دائرة على مسار المفتاح العادي (regular key): إنه مسار توقيع (signing) بديل. قائمة موقّعين من شخصين لا تفرض تحكم شخصين في كل معاملة ما دام مسار مفتاح واحد منفصل قائماً.
- sv: För signer-list-vägen, räkna ut att vilka två signerare med vikt ett som helst når quorum två, medan en inte gör det. Ring nu in regular-key-vägen: den är en alternativ signeringsväg. En signer list med två personer tvingar inte fram tvåpersonerskontroll över varje transaktion medan en separat väg med en enda nyckel finns kvar.

## `freeze-controls.8523f760`

- en: Freeze controls
- pt-BR: Controles de freeze
- es: Controles de congelación
- fr: Contrôles de freeze
- de: Freeze-Kontrollen
- ja: フリーズ（freeze）の制御
- ko: 동결(freeze) 제어
- zh-CN: 冻结（freeze）控制
- hi: फ़्रीज़ (freeze) नियंत्रण
- ar: ضوابط التجميد (freeze)
- sv: Freeze-kontroller

## `freeze-is-described-as-destroying-to.9896b013`

- en: Freeze is described as destroying tokens
- pt-BR: O freeze é descrito como destruir tokens
- es: La congelación se describe como destruir tokens
- fr: Le freeze est décrit comme une destruction de jetons
- de: Freeze wird als Zerstören von Token beschrieben
- ja: フリーズ（freeze）が、トークンを破棄すると説明されている
- ko: 동결(freeze)이 토큰을 파괴하는 것으로 설명되어 있습니다
- zh-CN: 冻结（freeze）被说成是在销毁代币
- hi: फ़्रीज़ (freeze) को टोकन नष्ट करने के रूप में बताया गया है
- ar: يُوصَف التجميد (freeze) بأنه إتلاف للرموز
- sv: Freeze beskrivs som att förstöra tokens

## `freeze-restricts-movement-of-tokens.8ccf6190`

- en: Freeze restricts movement of tokens; clawback can recover an issuer token balance when the capability is enabled. Neither applies to native XRP.
- pt-BR: O freeze restringe o movimento de tokens; o clawback pode recuperar um saldo de token do emissor quando a capacidade está ativada. Nenhum dos dois se aplica ao XRP nativo.
- es: La congelación restringe el movimiento de los tokens; el clawback puede recuperar un saldo de token del emisor cuando la capacidad está habilitada. Ninguno se aplica al XRP nativo.
- fr: Le freeze restreint le mouvement des jetons ; le clawback peut récupérer un solde de jeton d’émetteur lorsque la capacité est activée. Ni l’un ni l’autre ne s’applique au XRP natif.
- de: Freeze beschränkt die Bewegung von Token; Clawback kann einen Saldo des vom Emittenten ausgegebenen Tokens zurückholen, wenn die Funktion aktiviert ist. Beides gilt nicht für natives XRP.
- ja: フリーズ（freeze）はトークンの移動を制限します。クローバック（clawback）は、その機能が有効なとき、発行者トークンの残高を回収できます。どちらもネイティブのXRPには適用されません。
- ko: 동결(freeze)은 토큰의 이동을 제한합니다. 클로백(clawback)은 그 기능이 켜져 있을 때 발행 토큰 잔액을 회수할 수 있습니다. 둘 다 네이티브 XRP에는 적용되지 않습니다.
- zh-CN: 冻结（freeze）限制代币的移动；在该能力已启用时，追回（clawback）可以收回发行方代币的余额。二者都不适用于原生 XRP。
- hi: फ़्रीज़ (freeze) टोकन के हस्तांतरण को प्रतिबंधित करता है; क्लॉबैक (clawback) क्षमता चालू होने पर जारीकर्ता अपने जारी किए टोकन का बैलेंस वापस ले सकता है। इनमें से कोई भी मूल XRP पर लागू नहीं होता।
- ar: يقيّد التجميد (freeze) حركة الرموز؛ ويمكن للسحب (clawback) استرجاع رصيد رمز المُصدِر (issuer) عندما تكون القدرة مفعّلة. لا ينطبق أي منهما على XRP الأصلي.
- sv: Freeze begränsar rörelse av tokens; clawback kan återta ett saldo av emittentens token när förmågan är aktiverad. Ingetdera gäller native XRP.

## `freeze-types-and-no-freeze.7a6c33a3`

- en: Freeze types and No Freeze
- pt-BR: Tipos de freeze e No Freeze
- es: Tipos de congelación y No Freeze
- fr: Types de freeze et No Freeze
- de: Freeze-Arten und No Freeze
- ja: フリーズ（freeze）の種類とNo Freeze
- ko: 동결(freeze) 유형과 No Freeze
- zh-CN: 冻结（freeze）类型与 No Freeze
- hi: फ़्रीज़ (freeze) प्रकार और No Freeze
- ar: أنواع التجميد (freeze) وNo Freeze
- sv: Freeze-typer och No Freeze

## `freeze-versus-clawback.0c521a9b`

- en: Freeze versus clawback
- pt-BR: (same as English)
- es: Congelación frente a clawback
- fr: Freeze et clawback
- de: Freeze gegenüber Clawback
- ja: フリーズ（freeze）とクローバック（clawback）
- ko: 동결(freeze)과 클로백(clawback)
- zh-CN: 冻结（freeze）与追回（clawback）
- hi: फ़्रीज़ (freeze) बनाम क्लॉबैक (clawback)
- ar: التجميد (freeze) مقابل السحب (clawback)
- sv: Freeze jämfört med clawback

## `freeze.5a6b2d30`

- en: Freeze
- pt-BR: (same as English)
- es: Congelación
- fr: (same as English)
- de: (same as English)
- ja: フリーズ（freeze）
- ko: 동결(freeze)
- zh-CN: 冻结（freeze）
- hi: फ़्रीज़ (freeze)
- ar: التجميد (freeze)
- sv: (same as English)

## `in-a-read-only-explorer-account-view.b057c38f`

- en: In a read-only explorer account view, open the issued balances or trust-line section. Locate the precise currency and peer issuer, then compare balance, limit and any shown freeze/authorization/ripple fields. Identify whose perspective is displayed. If a field is missing from the interface, write not shown rather than assuming disabled. Your learning worksheet can stay fictional if no suitable record is available.
- pt-BR: Numa visão somente leitura de conta no explorer, abra a seção de saldos emitidos ou de trust line. Localize a moeda exata e o emissor na outra ponta da linha, depois compare saldo, limite e quaisquer campos de freeze/autorização/ripple exibidos. Identifique de qual perspectiva a tela parte. Se um campo não aparecer na interface, escreva não exibido em vez de presumir desativado. Sua ficha de aprendizado pode continuar fictícia se não houver um registro adequado.
- es: En una vista de cuenta de un explorador de solo lectura, abre la sección de saldos emitidos o de líneas de confianza. Localiza la moneda precisa y el emisor par, y luego compara saldo, límite y cualquier campo mostrado de congelación, autorización o rippling. Identifica qué perspectiva se muestra. Si falta un campo en la interfaz, escribe no mostrado en lugar de suponer que está desactivado. Tu hoja de aprendizaje puede seguir siendo ficticia si no hay un registro adecuado.
- fr: Dans une vue de compte d’explorateur en lecture seule, ouvrez la section des soldes émis ou des trust lines. Trouvez la devise précise et le compte émetteur à l’autre extrémité de la ligne, puis comparez le solde, la limite et les champs de freeze, d’autorisation ou de ripple affichés. Identifiez le point de vue affiché. Si un champ manque dans l’interface, écrivez non affiché au lieu de supposer qu’il est désactivé. Votre feuille d’apprentissage peut rester fictive si aucun enregistrement adapté n’est disponible.
- de: Öffne in einer nur lesbaren Explorer-Ansicht des Kontos den Bereich für emittierte Salden oder Trust Lines. Such die genaue Währung und den Emittenten auf der Gegenseite, dann vergleiche Saldo, Limit und angezeigte Felder für Freeze, Autorisierung und Ripple. Erkenn, wessen Perspektive angezeigt wird. Wenn ein Feld in der Oberfläche fehlt, schreib „nicht angezeigt“, statt deaktiviert anzunehmen. Dein Lernblatt kann fiktiv bleiben, wenn kein passender Datensatz verfügbar ist.
- ja: 読み取り専用のエクスプローラーのアカウント表示で、発行残高またはトラストライン（trust line）の節を開いてください。正確な通貨と相手の発行者を見つけ、残高、上限、表示されているフリーズ（freeze）、認可、リップリング（rippling）の欄を比べてください。誰の視点で表示されているかを特定します。画面に欄がなければ、無効と仮定せず、表示なしと書いてください。適切な記録がなければ、学習ワークシートは架空のままでかまいません。
- ko: 읽기 전용 탐색기의 계정 보기에서 발행 잔액 또는 트러스트 라인 부분을 여세요. 정확한 통화와 상대 발행자를 찾고, 잔액, 한도, 표시된 동결(freeze)/승인/리플링 필드를 비교하세요. 누구의 시점인지 확인하세요. 화면에 필드가 없으면 꺼져 있다고 가정하지 말고 표시되지 않음이라고 적으세요. 적당한 기록이 없으면 학습 작업지는 가상으로 두어도 됩니다.
- zh-CN: 在只读账本浏览器（explorer）的账户视图中，打开发行余额或信任线（trust line）部分。找到精确的货币和对端发行方，然后比较余额、限额，以及显示出来的冻结（freeze）/授权/余额流转（rippling）字段。辨明显示的是谁的视角。如果界面上缺少某个字段，就写“未显示”，而不要假设它已禁用。如果没有合适的记录，你的学习工作表可以继续用虚构内容。
- hi: केवल-पढ़ने वाले एक्सप्लोरर के खाता दृश्य में जारी बैलेंस या ट्रस्ट-लाइन (trust line) खंड खोलें। सटीक मुद्रा और साथी जारीकर्ता (issuer) ढूँढें, फिर बैलेंस, लिमिट (limit) और दिखे फ़्रीज़ (freeze)/ऑथराइज़ेशन (authorization)/रिपल फ़ील्ड की तुलना करें। पहचानें कि किसका दृष्टिकोण दिखाया गया है। यदि इंटरफ़ेस में कोई फ़ील्ड नहीं है, तो बंद मानने के बजाय नहीं दिखा लिखें। उपयुक्त रिकॉर्ड न हो तो आपकी सीखने की वर्कशीट काल्पनिक रह सकती है।
- ar: في عرض حساب بمستكشف للقراءة فقط، افتح قسم الأرصدة المُصدَرة أو خط الثقة (trust line). حدّد العملة بدقة والمُصدِر (issuer) المقابل، ثم قارن الرصيد والحد وأي حقول تجميد (freeze) أو تفويض (authorization) أو تمرير (rippling) ظاهرة. حدّد المنظور المعروض. إذا غاب حقل عن الواجهة، اكتب «غير ظاهر» بدل افتراض أنه معطّل. يمكن أن تبقى ورقة التعلم خيالية إذا لم يتوفر سجل مناسب.
- sv: I en skrivskyddad explorer-kontovy, öppna avsnittet för emitterade saldon eller trust lines. Hitta den exakta valutan och motparts-emittenten, jämför sedan saldo, limit och eventuella visade freeze-/auktoriserings-/ripple-fält. Identifiera vems perspektiv som visas. Om ett fält saknas i gränssnittet, skriv inte visat i stället för att anta att det är avstängt. Ditt övningsarbetsblad kan förbli fiktivt om ingen lämplig post finns.

## `in-this-model-a-holder-establishes-a.1894c32f`

- en: In this model, a holder establishes a trust line and the issuer sends issued currency to that holder. A trust line alone does not distribute tokens. Returning a balance to its issuer reduces the amount outstanding. A trust limit is not a project-wide supply cap, and a supply promise on a website is not ledger enforcement. Explain issuance, redemption and remaining authority before promoting the asset.
- pt-BR: Neste modelo, um detentor estabelece uma trust line e o emissor envia moeda emitida a esse detentor. Uma trust line, sozinha, não distribui tokens. Devolver um saldo ao emissor reduz a quantia em aberto. Um limite de trust não é um teto de suprimento do projeto inteiro, e uma promessa de suprimento num site não significa que esse limite seja imposto pelo ledger. Explique emissão, resgate e a autoridade que permanece antes de promover o ativo.
- es: En este modelo, un tenedor establece una línea de confianza y el emisor envía moneda emitida a ese tenedor. Una línea de confianza por sí sola no distribuye tokens. Devolver un saldo a su emisor reduce la cantidad en circulación. Un límite de confianza no es un tope de suministro de todo el proyecto, y una promesa de suministro en un sitio web no significa que el ledger la haga cumplir. Explica la emisión, el canje y la autoridad que queda antes de promover el activo.
- fr: Dans ce modèle, un détenteur établit une trust line et l’émetteur lui envoie la devise émise. Une trust line seule ne distribue pas de jetons. Renvoyer un solde à son émetteur réduit la quantité en circulation. La limite d’une trust line ne plafonne pas l’offre de jetons de l’ensemble du projet, et une promesse sur cette offre publiée sur un site web n’est pas une contrainte imposée par le registre. Expliquez l’émission, le rachat et les pouvoirs qui subsistent avant de promouvoir l’actif.
- de: In diesem Modell richtet ein Inhaber eine Trust Line ein, und der Emittent sendet emittierte Währung an diesen Inhaber. Eine Trust Line allein verteilt keine Token. Einen Saldo an den Emittenten zurückzugeben verringert die umlaufende Menge. Ein Trust-Limit ist keine projektweite Supply-Obergrenze, und ein Supply-Versprechen auf einer Website ist keine Durchsetzung im Ledger. Erkläre Ausgabe, Einlösung und verbleibende Befugnis, bevor du für das Asset wirbst.
- ja: このモデルでは、保有者がトラストライン（trust line）を作り、発行者がその保有者へ発行通貨を送ります。トラストラインだけではトークンは配られません。残高を発行者へ戻すと、流通中の量が減ります。トラスト上限はプロジェクト全体の供給上限ではなく、ウェブサイト上の供給の約束はレジャーによる強制ではありません。資産を宣伝する前に、発行、償還、残る権限を説明してください。
- ko: 이 모델에서 보유자가 트러스트 라인(trust line)을 만들고, 발행자가 그 보유자에게 발행 통화를 보냅니다. 트러스트 라인만으로 토큰이 배포되지는 않습니다. 잔액을 발행자에게 돌려주면 유통량이 줄어듭니다. 트러스트 한도는 프로젝트 전체의 공급 상한이 아니고, 웹사이트의 공급 약속은 원장의 집행이 아닙니다. 자산을 홍보하기 전에 발행, 상환, 남아 있는 권한을 설명하세요.
- zh-CN: 在这个模型里，持有人建立一条信任线（trust line），发行方向该持有人发送发行货币。单有信任线并不会分发代币。把余额退回发行方，会减少流通在外的数量。信任限额不是全项目的供应量上限，网站上的供应量承诺也不是账本上的强制执行。在推广该资产之前，说明发行、赎回和仍然保留的权限。
- hi: इस मॉडल में धारक ट्रस्ट लाइन (trust line) बनाता है और जारीकर्ता (issuer) उस धारक को जारी मुद्रा भेजता है। अकेली ट्रस्ट लाइन टोकन वितरित नहीं करती। बैलेंस जारीकर्ता को लौटाने से आउटस्टैंडिंग (outstanding) राशि घटती है। ट्रस्ट लिमिट (trust limit) पूरे प्रोजेक्ट की आपूर्ति सीमा नहीं है, और वेबसाइट पर आपूर्ति का वादा लेजर पर लागू होना नहीं है। परिसंपत्ति का प्रचार करने से पहले जारी करना, रिडेम्पशन (redemption) और बची अथॉरिटी समझाएँ।
- ar: في هذا النموذج، ينشئ الحائز خط ثقة (trust line) ويرسل المُصدِر (issuer) عملة مُصدَرة إلى ذلك الحائز. خط الثقة وحده لا يوزّع الرموز. إعادة رصيد إلى مُصدِره تقلل المقدار القائم. حد الثقة ليس سقفاً لمعروض المشروع كله، ووعد المعروض على موقع ليس إنفاذاً على السجل. اشرح الإصدار والاسترداد (redemption) والسلطة المتبقية قبل الترويج للأصل.
- sv: I den här modellen upprättar en innehavare en trust line och emittenten skickar emitterad valuta till den innehavaren. En trust line ensam distribuerar inte tokens. Att återföra ett saldo till dess emittent minskar det utestående beloppet. En trust-limit är inte ett projekttäckande utbudstak, och ett utbudslöfte på en webbplats är inte ledger-tillämpning. Förklara emission, inlösen och kvarvarande behörighet innan du marknadsför tillgången.

## `inspect-a-fictional-proposed-sale-nf.f3daf39c`

- en: Inspect a fictional proposed sale: NFT Record N, price 20 XRP, restricted recipient Member C, and a stated expiry. The NFT transfer-fee field 1,000 represents 1%. On an applicable 20 XRP sale that is 0.2 XRP; check the actual sale mode and settlement accounting rather than assuming every displayed price is the seller net.
- pt-BR: Inspecione uma venda fictícia proposta: NFT Record N, preço 20 XRP, destinatário restrito Member C e uma expiração declarada. O campo de taxa de transferência do NFT, 1.000, representa 1%. Numa venda aplicável de 20 XRP, isso é 0.2 XRP; confira o modo real da venda e a contabilidade da liquidação, em vez de presumir que todo preço exibido é o líquido do vendedor.
- es: Inspecciona una venta propuesta ficticia: NFT Record N, precio 20 XRP, destinatario restringido Member C y un vencimiento indicado. El campo de comisión de transferencia del NFT, 1000, representa 1%. En una venta aplicable de 20 XRP eso es 0.2 XRP; revisa el modo real de venta y la contabilidad de la liquidación en lugar de suponer que cada precio mostrado es el neto del vendedor.
- fr: Inspectez une vente fictive proposée : NFT Record N, prix 20 XRP, destinataire restreint Member C, et une expiration indiquée. Le champ de frais de transfert du NFT, 1 000, représente 1 %. Sur une vente applicable de 20 XRP, cela fait 0.2 XRP ; vérifiez le mode de vente réel et la comptabilité du règlement, au lieu de supposer que chaque prix affiché est le net du vendeur.
- de: Prüfe einen fiktiven vorgeschlagenen Verkauf: NFT Record N, Preis 20 XRP, nur Member C als zugelassener Empfänger und ein genannter Ablauf. Das NFT-Transfergebühr-Feld 1.000 steht für 1%. Bei einem Verkauf über 20 XRP, für den diese Gebühr gilt, sind das 0.2 XRP; prüfe den tatsächlichen Verkaufsmodus und die Abrechnung, statt anzunehmen, jeder angezeigte Preis sei der Nettoerlös der verkaufenden Person.
- ja: 架空の、提案された売却を調べてください。NFT Record N、価格20 XRP、制限された受取人Member C、示された期限です。NFTの移転手数料欄1,000は1%を表します。適用される20 XRPの売却では、それは0.2 XRPです。表示された価格がすべて売り手の手取りだと仮定せず、実際の売却の仕方と決済の計算を確認してください。
- ko: 가상의 제안 판매를 살펴보세요. NFT Record N, 가격 20 XRP, 제한된 받는 쪽 Member C, 적힌 만료입니다. NFT 전송 수수료 필드 1,000은 1%입니다. 적용되는 20 XRP 판매에서는 0.2 XRP입니다. 표시된 가격이 모두 판매자 순액이라고 가정하지 말고, 실제 판매 방식과 정산 회계를 확인하세요.
- zh-CN: 检查一笔虚构的拟议出售：NFT Record N，价格 20 XRP，受限接收方 Member C，并写明了到期时间。NFT 转让费字段 1,000 表示 1%。在一笔适用的 20 XRP 出售上，那是 0.2 XRP；请检查实际的出售方式和结算记账，不要假设每一个显示价格都是卖家净得。
- hi: एक काल्पनिक प्रस्तावित बिक्री जाँचें: NFT Record N, कीमत 20 XRP, सीमित प्राप्तकर्ता Member C, और बताई गई समाप्ति। NFT ट्रांसफ़र-फ़ीस फ़ील्ड 1,000 का अर्थ 1% है। लागू होने वाली 20 XRP बिक्री पर यह 0.2 XRP है; हर दिखाई गई कीमत को विक्रेता की शुद्ध राशि न मानें, वास्तविक बिक्री मोड और निपटान लेखांकन जाँचें।
- ar: افحص بيعاً مقترحاً خيالياً: NFT Record N، السعر 20 XRP، مستلم مقيّد Member C، وانتهاء مذكور. حقل رسم نقل NFT وقيمته 1,000 يمثل 1%. في بيع منطبق بقيمة 20 XRP يساوي ذلك 0.2 XRP؛ تحقق من نمط البيع الفعلي ومحاسبة التسوية بدل افتراض أن كل سعر معروض هو صافي البائع.
- sv: Granska en fiktiv föreslagen försäljning: NFT Record N, pris 20 XRP, begränsad mottagare Member C och en angiven utgång. NFT-överföringsavgiftsfältet 1 000 står för 1 %. På en tillämplig försäljning om 20 XRP är det 0.2 XRP; kontrollera det faktiska försäljningsläget och avräkningsbokföringen i stället för att anta att varje visat pris är säljarens netto.

## `inspect-a-public-account-using-a-rea.e2e1a467`

- en: Inspect a public account using a read-only explorer: look for account flags, regular key, signer list and any delegation records supported by that network. Use the linked official definitions to interpret names. Capture public facts only, with their observation time. A missing explorer panel is not proof that an authority route does not exist; use complete ledger data or leave the item unresolved.
- pt-BR: Inspecione uma conta pública num explorer somente leitura: procure flags da conta, regular key, signer list e quaisquer registros de delegação aceitos por essa rede. Use as definições oficiais indicadas para interpretar os nomes. Capture só fatos públicos, com o horário da observação. Um painel ausente no explorer não prova que um caminho de autoridade não existe; use dados completos do ledger ou deixe o item sem resolução.
- es: Inspecciona una cuenta pública con un explorador de solo lectura: busca flags de la cuenta, clave regular, lista de firmantes y cualquier registro de delegación que esa red soporte. Usa las definiciones oficiales enlazadas para interpretar los nombres. Anota solo hechos públicos, con su hora de observación. Que falte un panel del explorador no prueba que una vía de autoridad no exista; usa datos completos del ledger o deja el punto sin resolver.
- fr: Inspectez un compte public avec un explorateur en lecture seule : cherchez les flags du compte, la regular key, la signer list et les enregistrements de délégation pris en charge par ce réseau. Utilisez les définitions officielles liées pour interpréter les noms. Notez seulement des faits publics, avec leur heure d’observation. Un panneau d’explorateur manquant ne prouve pas qu’une voie d’autorité n’existe pas ; utilisez des données de registre complètes, ou laissez l’élément non résolu.
- de: Prüfe ein öffentliches Konto in einem nur lesbaren Explorer: such Konto-Flags, Regular Key, Signer List und Delegationsdatensätze, die dieses Netzwerk unterstützt. Nutze die verlinkten offiziellen Definitionen, um Namen zu deuten. Halt nur öffentliche Fakten fest, mit dem Zeitpunkt der Beobachtung. Ein fehlendes Explorer-Feld ist kein Beweis, dass ein Befugnisweg nicht existiert; nutze vollständige Ledger-Daten oder lass den Punkt ungelöst.
- ja: 読み取り専用のエクスプローラーで、公開アカウントを調べてください。アカウントのフラグ（flags）、レギュラーキー（regular key）、署名者リスト（signer list）、そのネットワークが対応する委任の記録を探します。名前の解釈には、リンクされた公式の定義を使ってください。公開の事実だけを、観察時刻とともに記録します。エクスプローラーにパネルがないことは、権限の経路が存在しない証明ではありません。完全なレジャーデータを使うか、その項目は未解決のままにしてください。
- ko: 읽기 전용 탐색기로 공개 계정을 살펴보세요. 계정 플래그(flags), 레귤러 키(regular key), 서명자 목록(signer list), 그 네트워크가 지원하는 위임 기록을 찾으세요. 연결된 공식 정의로 이름을 해석하세요. 공개된 사실만, 관찰 시각과 함께 적으세요. 탐색기 패널이 없다고 그 권한 경로가 없다는 증거는 아닙니다. 완전한 원장 데이터를 쓰거나 항목을 미해결로 두세요.
- zh-CN: 用只读账本浏览器（explorer）检查一个公开账户：查找账户标志（flags）、常规密钥（regular key）、签名者列表（signer list），以及该网络支持的任何委托记录。用所链接的官方定义来解释这些名称。只记录公开事实，并记下观察时间。浏览器里缺少一个面板，并不能证明某条权限途径不存在；请使用完整的账本数据，或让该项保持未解决。
- hi: केवल-पढ़ने वाले एक्सप्लोरर से सार्वजनिक खाता जाँचें: खाता फ़्लैग (flags), रेगुलर की (regular key), साइनर लिस्ट (signer list) और उस नेटवर्क द्वारा समर्थित डेलिगेशन (delegation) रिकॉर्ड देखें। नाम समझने के लिए जुड़े आधिकारिक परिभाषाएँ इस्तेमाल करें। केवल सार्वजनिक तथ्य लिखें, उनके अवलोकन समय के साथ। एक्सप्लोरर पैनल का न होना इस बात का प्रमाण नहीं कि अथॉरिटी मार्ग मौजूद नहीं; पूरा लेजर डेटा इस्तेमाल करें या मद को अनसुलझा छोड़ें।
- ar: افحص حساباً عاماً بمستكشف للقراءة فقط: ابحث عن أعلام الحساب (flags) والمفتاح العادي (regular key) وقائمة الموقّعين (signer list) وأي سجلات تفويض تدعمها تلك الشبكة. استخدم التعريفات الرسمية المرتبطة لتفسير الأسماء. التقط الوقائع العامة فقط، مع وقت ملاحظتها. لوحة مستكشف غائبة ليست برهاناً على أن مسار سلطة غير موجود؛ استخدم بيانات سجل كاملة أو اترك البند غير محسوم.
- sv: Granska ett publikt konto med en skrivskyddad explorer: leta efter kontoflaggor, regular key, signer list och eventuella delegeringsposter som det nätverket stöder. Använd de länkade officiella definitionerna för att tolka namn. Fånga bara publika fakta, med observationstid. En saknad explorer-panel är inget bevis för att en behörighetsväg saknas; använd fullständiga ledger-data eller lämna punkten olöst.

## `inspect-public-information-without-s.3f3b7211`

- en: Inspect public information without signing. Check the full issuer address and network, why a trust line is needed, the proposed limit and flags, issuer authorization/freeze controls, and reserve implications. A public wallet lookup does not require granting a trust line. A large limit is not a quality signal.
- pt-BR: Inspecione informação pública sem assinar. Confira o endereço completo do emissor e a rede, por que uma trust line é necessária, o limite e as flags propostos, os controles de autorização/freeze do emissor e os efeitos na reserva. Uma consulta pública de carteira não exige conceder uma trust line. Um limite grande não é sinal de qualidade.
- es: Inspecciona información pública sin firmar. Revisa la dirección completa del emisor y la red, por qué hace falta una línea de confianza, el límite propuesto y los flags, la autorización del emisor y los controles de congelación, y las implicaciones de reserva. Consultar una billetera pública no exige conceder una línea de confianza. Un límite grande no es una señal de calidad.
- fr: Inspectez l’information publique sans signer. Vérifiez l’adresse complète de l’émetteur et le réseau, pourquoi une trust line est nécessaire, la limite et les flags proposés, les contrôles d’autorisation et de freeze de l’émetteur, et les conséquences pour la réserve. Une recherche publique de portefeuille n’exige pas d’accorder une trust line. Une grande limite n’est pas un signal de qualité.
- de: Prüfe öffentliche Informationen, ohne zu signieren. Prüfe die vollständige Emittentenadresse und das Netzwerk, warum eine Trust Line nötig ist, das vorgeschlagene Limit und die Flags, die Autorisierungs- und Freeze-Kontrollen des Emittenten und die Folgen für die Reserve. Ein öffentliches Nachschlagen einer Wallet verlangt nicht, eine Trust Line zu gewähren. Ein großes Limit ist kein Qualitätssignal.
- ja: 署名せずに公開情報を調べてください。発行者の完全なアドレスとネットワーク、なぜトラストライン（trust line）が必要か、提案された上限とフラグ（flags）、発行者の認可とフリーズ（freeze）の制御、リザーブ（reserve）への影響を確認します。公開のウォレット照会は、トラストラインを与えることを必要としません。大きな上限は、品質の合図ではありません。
- ko: 서명하지 말고 공개 정보를 살펴보세요. 발행자 주소 전체와 네트워크, 트러스트 라인(trust line)이 필요한 이유, 제안된 한도와 플래그(flags), 발행자 승인/동결(freeze) 제어, 준비금에 미치는 영향을 확인하세요. 공개 지갑 조회에 트러스트 라인을 부여할 필요는 없습니다. 큰 한도는 품질의 신호가 아닙니다.
- zh-CN: 不签名，先检查公开信息。检查完整的发行方地址和网络、为什么需要信任线（trust line）、提议的限额和标志（flags）、发行方的授权/冻结（freeze）控制，以及准备金（reserve）影响。公开的钱包查询并不要求授予信任线。很大的限额不是质量信号。
- hi: साइनिंग (signing) के बिना सार्वजनिक जानकारी जाँचें। पूरा जारीकर्ता पता और नेटवर्क, ट्रस्ट लाइन (trust line) क्यों चाहिए, प्रस्तावित लिमिट (limit) और फ़्लैग (flags), जारीकर्ता ऑथराइज़ेशन (authorization)/फ़्रीज़ (freeze) नियंत्रण, और रिज़र्व (reserve) प्रभाव देखें। सार्वजनिक वॉलेट खोज के लिए ट्रस्ट लाइन देना ज़रूरी नहीं। बड़ी लिमिट गुणवत्ता का संकेत नहीं है।
- ar: افحص المعلومات العامة من غير توقيع (signing). تحقق من عنوان المُصدِر (issuer) كاملاً والشبكة، ولماذا يلزم خط ثقة (trust line)، والحد والأعلام (flags) المقترحين، وضوابط التفويض (authorization) والتجميد (freeze) لدى المُصدِر، وآثار الاحتياطي (reserve). البحث العام عن محفظة لا يتطلب منح خط ثقة. الحد الكبير ليس إشارة جودة.
- sv: Granska publik information utan att signera. Kontrollera hela emittentadressen och nätverket, varför en trust line behövs, den föreslagna limiten och flaggorna, emittentens auktoriserings-/freeze-kontroller och reservföljder. En publik plånbokssökning kräver inte att du beviljar en trust line. En stor limit är ingen kvalitetssignal.

## `inspect-signer-weights-quorum-author.ad6c69bd`

- en: Inspect signer weights, quorum, authorized signer identities and the intended account/network. Do not weaken quorum or enable another key as a quick fix.
- pt-BR: Inspecione pesos dos signatários, quórum, identidades autorizadas dos signatários e a conta/rede pretendidas. Não afrouxe o quórum nem ative outra chave como atalho.
- es: Inspecciona los pesos de los firmantes, el quórum, las identidades de firmantes autorizados y la cuenta y la red previstas. No bajes el quórum ni habilites otra clave como arreglo rápido.
- fr: Inspectez les poids des signataires, le quorum, les identités de signataires autorisées et le compte et le réseau prévus. N’affaiblissez pas le quorum et n’activez pas une autre clé comme correctif rapide.
- de: Prüfe Signer-Gewichte, Quorum, autorisierte Signer-Identitäten und das beabsichtigte Konto und Netzwerk. Senke das Quorum nicht und aktiviere keinen weiteren Schlüssel als schnelle Reparatur.
- ja: 署名者の重み、クォーラム（quorum）、認可された署名者の識別情報、意図したアカウントとネットワークを調べてください。応急処置として、クォーラムを弱めたり、別の鍵を有効にしたりしないでください。
- ko: 서명자 가중치, 서명 가중치 충족 기준(quorum), 승인된 서명자의 식별 정보, 의도한 계정/네트워크를 살펴보세요. 빠른 해결을 위해 충족 기준을 낮추거나 다른 키를 활성화하지 마세요.
- zh-CN: 检查签名者权重、签名权重门槛（quorum）、已授权的签名者身份，以及预期的账户/网络。不要把降低权重门槛或再启用一把密钥当作权宜之计。
- hi: साइनर वेट (signer weight), कोरम (quorum), अधिकृत साइनर (signer) पहचान और इच्छित खाता/नेटवर्क जाँचें। त्वरित समाधान के रूप में कोरम कमज़ोर न करें और दूसरी की (key) चालू न करें।
- ar: افحص أوزان الموقّعين والنصاب (quorum) وهويات الموقّعين المأذون لهم والحساب أو الشبكة المقصودين. لا تُضعف النصاب ولا تفعّل مفتاحاً آخر كإصلاح سريع.
- sv: Granska signeringsvikter, quorum, auktoriserade signeringsidentiteter och det avsedda kontot/nätverket. Försvaga inte quorum och aktivera inte en annan nyckel som en snabb lösning.

## `interactive-feedback-requires-javasc.047d8e72`

- en: Interactive feedback requires JavaScript. All lesson content and the worked answer above remain available.
- pt-BR: O retorno interativo exige JavaScript. Todo o conteúdo da lição e a resposta resolvida acima continuam disponíveis.
- es: La respuesta interactiva requiere JavaScript. Todo el contenido de la lección y la respuesta resuelta de arriba siguen disponibles.
- fr: Le retour interactif exige JavaScript. Tout le contenu de la leçon et la réponse traitée ci-dessus restent disponibles.
- de: Interaktives Feedback braucht JavaScript. Der gesamte Lektionsinhalt und die ausgearbeitete Antwort oben bleiben verfügbar.
- ja: 対話的な結果にはJavaScriptが必要です。レッスンの内容と、上の解説済みの答えは、そのまま使えます。
- ko: 대화형 피드백에는 JavaScript가 필요합니다. 레슨 내용과 위의 풀어 본 답은 그대로 볼 수 있습니다.
- zh-CN: 互动反馈需要 JavaScript。上面的全部课文和已做好的答案仍然可以阅读。
- hi: इंटरैक्टिव फ़ीडबैक के लिए JavaScript चाहिए। सारा पाठ और ऊपर दिया हल उदाहरण उपलब्ध रहता है।
- ar: التغذية الراجعة التفاعلية تحتاج JavaScript. يبقى كل محتوى الدرس والجواب المحلول أعلاه متاحاً.
- sv: Interaktiv återkoppling kräver JavaScript. Allt lektionsinnehåll och det genomarbetade svaret ovan förblir tillgängligt.

## `is-the-fee-abnormal.20139bf0`

- en: Is the fee abnormal?
- pt-BR: A taxa está anormal?
- es: ¿El costo es anormal?
- fr: Les frais sont-ils anormaux ?
- de: Ist die Gebühr ungewöhnlich?
- ja: 手数料は異常ですか？
- ko: 수수료가 비정상인가요?
- zh-CN: 这笔费用异常吗？
- hi: क्या फ़ीस (fee) असामान्य है?
- ar: هل الرسم غير طبيعي؟
- sv: Är avgiften onormal?

## `issuer-authorization-controls-who-ma.0238879b`

- en: Issuer authorization controls who may hold a currency when required. Individual freeze restricts spending through a trust line; deep freeze adds receiving restrictions, with issuer-direct exceptions. Global freeze has broader effects. These token controls do not freeze native XRP. Clawback is a separate capability and should be disclosed separately; it is not another name for freeze.
- pt-BR: A autorização do emissor controla quem pode guardar uma moeda quando isso é exigido. O individual freeze restringe gastos por uma trust line; o deep freeze acrescenta restrições de recebimento, com exceções para operações diretamente com o emissor. O global freeze tem efeitos mais amplos. Esses controles de token não aplicam freeze ao XRP nativo. Clawback é uma capacidade separada e deve ser divulgada à parte; não é outro nome para freeze.
- es: La autorización del emisor controla quién puede tener una moneda cuando se exige. La congelación individual restringe el gasto a través de una línea de confianza; el deep freeze agrega restricciones de recepción, con excepciones para las operaciones directas con el emisor. La congelación global tiene efectos más amplios. Estos controles de token no congelan el XRP nativo. El clawback es una capacidad aparte y debe divulgarse aparte; no es otro nombre de la congelación.
- fr: L’autorisation de l’émetteur contrôle qui peut détenir une devise lorsque c’est exigé. Le freeze individuel restreint la dépense à travers une trust line ; le deep freeze ajoute des restrictions de réception, avec des exceptions pour les transferts directs avec l’émetteur. Le global freeze a des effets plus larges. Ces contrôles de jeton ne gèlent pas le XRP natif. Le clawback est une capacité séparée et doit être divulgué séparément ; ce n’est pas un autre nom pour freeze.
- de: Die Emittenten-Autorisierung steuert, wer eine Währung halten darf, wenn das verlangt wird. Individual Freeze beschränkt das Ausgeben über eine Trust Line; Deep Freeze ergänzt Empfangsbeschränkungen, mit Ausnahmen für direkte Vorgänge mit dem Emittenten. Global Freeze hat breitere Wirkungen. Diese Token-Kontrollen frieren natives XRP nicht ein. Clawback ist eine separate Fähigkeit und sollte getrennt offengelegt werden; es ist kein anderer Name für Freeze.
- ja: 発行者の認可は、必要な場合に、誰がその通貨を保有できるかを制御します。個別フリーズ（individual freeze）は、トラストライン（trust line）を通じた支出を制限します。ディープフリーズ（deep freeze）は受取の制限を加えますが、発行者との直接取引には例外があります。グローバルフリーズ（global freeze）は、より広い効果を持ちます。これらのトークン制御は、ネイティブのXRPをフリーズ（freeze）しません。クローバック（clawback）は別の機能であり、別に開示すべきです。フリーズの別名ではありません。
- ko: 발행자 승인(authorization)은 필요할 때 누가 통화를 보유할 수 있는지를 제어합니다. 개별 동결(individual freeze)은 트러스트 라인(trust line)을 통한 사용을 제한합니다. 딥 프리즈(deep freeze)는 받는 쪽 제한을 더하며, 발행자와 직접 거래하는 경우에는 예외가 있습니다. 글로벌 프리즈(global freeze)는 더 넓은 효과가 있습니다. 이 토큰 제어는 네이티브 XRP를 동결하지 않습니다. 클로백(clawback)은 별도 기능이므로 따로 공시해야 합니다. 동결의 다른 이름이 아닙니다.
- zh-CN: 在有要求时，发行方授权（authorization）控制谁可以持有一种货币。单项冻结（individual freeze）限制通过信任线（trust line）的支出；深度冻结（deep freeze）再加上接收限制，并有与发行方直接往来的例外。全局冻结（global freeze）影响更广。这些代币控制不会冻结原生 XRP。追回（clawback）是另一项能力，应当单独披露；它不是冻结的另一个名字。
- hi: जहाँ जारीकर्ता ऑथराइज़ेशन (issuer authorization) ज़रूरी हो, वह तय करता है कि मुद्रा कौन रख सकता है। व्यक्तिगत फ़्रीज़ (individual freeze) ट्रस्ट लाइन (trust line) के माध्यम से खर्च करने पर प्रतिबंध लगाता है; डीप फ़्रीज़ (deep freeze) प्राप्त करने पर भी प्रतिबंध जोड़ता है, लेकिन जारीकर्ता के साथ सीधे लेनदेन के लिए अपवाद होते हैं। ग्लोबल फ़्रीज़ (global freeze) के प्रभाव अधिक व्यापक हैं। ये टोकन नियंत्रण मूल XRP को फ़्रीज़ नहीं करते। क्लॉबैक (clawback) अलग क्षमता है और उसका अलग खुलासा होना चाहिए; वह फ़्रीज़ का दूसरा नाम नहीं है।
- ar: يتحكم تفويض المُصدِر (authorization) في من يجوز له حيازة عملة عندما يكون ذلك مطلوباً. يقيّد التجميد الفردي (individual freeze) الإنفاق عبر خط الثقة (trust line)؛ ويضيف التجميد العميق (deep freeze) قيوداً على الاستلام، مع استثناءات للتعامل المباشر مع المُصدِر (issuer). وللتجميد العام (global freeze) آثار أوسع. ضوابط الرموز هذه لا تجمّد XRP الأصلي. والسحب (clawback) قدرة منفصلة ينبغي الإفصاح عنها بشكل منفصل؛ وهو ليس اسماً آخر للتجميد (freeze).
- sv: Emittentauktorisering styr vem som får hålla en valuta när det krävs. Individuell freeze begränsar utgifter via en trust line; deep freeze lägger till mottagningsbegränsningar, med undantag direkt från emittenten. Global freeze har bredare effekter. Dessa tokenkontroller fryser inte native XRP. Clawback är en separat förmåga och bör redovisas separat; det är inte ett annat namn för freeze.

## `issuers-of-trust-line-tokens-and-mpt.791ea505`

- en: Issuers of trust line tokens and MPTs can claw back first-loss capital, but only down to the minimum the broker must keep. They can also freeze accounts. A frozen borrower can’t make payments but still owes them.
- pt-BR: Emissores de tokens de trust line e de MPTs podem fazer clawback do capital de primeira perda, mas só até o mínimo que o broker precisa manter. Eles também podem congelar contas. Um tomador congelado não consegue fazer pagamentos, mas continua devendo.
- es: Los emisores de tokens de línea de confianza y de MPTs pueden recuperar (clawback) capital de primera pérdida, pero solo hasta el mínimo que el broker debe mantener. También pueden congelar cuentas. Un prestatario congelado no puede hacer pagos, pero los sigue debiendo.
- fr: Les émetteurs de tokens de trust line et de MPT peuvent reprendre (clawback) du capital de première perte, mais seulement jusqu’au minimum que le broker doit conserver. Ils peuvent aussi geler des comptes. Un emprunteur gelé ne peut pas payer, mais reste redevable.
- de: Emittenten von Trust-Line-Tokens und MPTs können First-Loss-Kapital per Clawback zurückholen, aber nur bis zu dem Minimum, das der Broker halten muss. Sie können außerdem Konten einfrieren. Ein eingefrorener Kreditnehmer kann nicht zahlen, schuldet die Zahlungen aber weiter.
- ja: トラストライン（trust line）トークンやMPTの発行者は、ファーストロス資本をクローバックできますが、ブローカーが維持すべき最低額までに限られます。発行者はアカウントを凍結することもできます。凍結された借り手は返済できませんが、債務はなくなりません。
- ko: 트러스트 라인(trust line) 토큰과 MPT의 발행자는 퍼스트 로스 자본을 클로백할 수 있지만, 브로커가 유지해야 하는 최소액까지만 가능합니다. 발행자는 계정을 동결할 수도 있습니다. 동결된 차입자는 상환할 수 없지만 빚은 그대로 남습니다.
- zh-CN: 信任线（trust line）代币和 MPT 的发行方可以回收（clawback）首损资本，但最多只能回收到经纪人必须保留的最低额度。他们还可以冻结账户。被冻结的借款人无法还款，但仍然欠着这笔钱。
- hi: ट्रस्ट लाइन (trust line) टोकन और MPT के जारीकर्ता फ़र्स्ट-लॉस पूँजी को क्लॉबैक कर सकते हैं, लेकिन सिर्फ़ उस न्यूनतम तक जो ब्रोकर को रखना ज़रूरी है। वे खाते फ़्रीज़ भी कर सकते हैं। फ़्रीज़ हुआ उधारकर्ता भुगतान नहीं कर सकता, लेकिन उस पर कर्ज़ बना रहता है।
- ar: يمكن لمُصدري توكنات خطوط الثقة (trust line) ورموز MPT استرداد (clawback) رأس مال الخسارة الأولى، ولكن فقط حتى الحد الأدنى الذي يجب أن يحتفظ به الوسيط. ويمكنهم أيضاً تجميد الحسابات. المقترض المجمَّد لا يستطيع الدفع، لكنه يظل مديناً.
- sv: Emittenter av trust line-tokens och MPT:er kan återta first-loss-kapital genom clawback, men bara ned till det minimum som brokern måste behålla. De kan också frysa konton. En fryst låntagare kan inte göra betalningar men är fortfarande skyldig dem.

## `keep-backend-api-secrets-out-of-brow.f5ff651f`

- en: Keep backend API secrets out of browser code. Use a documented Xaman integration model appropriate to the application. These pages have no wallet connection, QR signing request or submit action.
- pt-BR: Mantenha segredos de API do backend fora do código do navegador. Use um modelo documentado de integração com o Xaman adequado ao aplicativo. Estas páginas não têm conexão de carteira, pedido de assinatura por QR nem ação de envio.
- es: Mantén los secretos de API del backend fuera del código del navegador. Usa un modelo de integración de Xaman documentado y adecuado a la aplicación. Estas páginas no tienen conexión de billetera, solicitud de firma por QR ni acción de envío.
- fr: Gardez les secrets d’API du backend hors du code du navigateur. Utilisez un modèle d’intégration Xaman documenté, adapté à l’application. Ces pages n’ont pas de connexion de portefeuille, de demande de signature par QR ni d’action de soumission.
- de: Halt Backend-API-Geheimnisse aus dem Browser-Code heraus. Nutze ein dokumentiertes Xaman-Integrationsmodell, das zur Anwendung passt. Diese Seiten haben keine Wallet-Verbindung, keine QR-Signieranfrage und keine Sendeaktion.
- ja: バックエンドのAPI秘密を、ブラウザのコードの外に置いてください。アプリケーションに合った、文書化されたXaman連携の形を使ってください。これらのページには、ウォレット接続も、QRの署名リクエストも、送信操作もありません。
- ko: 백엔드 API 비밀은 브라우저 코드 밖에 두세요. 애플리케이션에 맞는, 문서화된 Xaman 연동 모델을 사용하세요. 이 페이지에는 지갑 연결, QR 서명 요청, 제출 동작이 없습니다.
- zh-CN: 把后端 API 秘密留在浏览器代码之外。使用适合该应用、且有文档的 Xaman 集成方式。这些页面没有钱包连接、QR 签名请求或提交动作。
- hi: बैकएंड API सीक्रेट ब्राउज़र कोड से बाहर रखें। ऐप्लिकेशन के अनुकूल दस्तावेज़ी Xaman इंटीग्रेशन मॉडल इस्तेमाल करें। इन पृष्ठों पर वॉलेट कनेक्शन, QR साइनिंग (signing) अनुरोध या सबमिट कार्रवाई नहीं है।
- ar: أبقِ أسرار واجهة برمجة التطبيقات (API) الخاصة بالنظام الخلفي خارج الشيفرة البرمجية للمتصفح. استخدم نموذج تكامل Xaman موثقاً يناسب التطبيق. لا تتضمن هذه الصفحات اتصالاً بمحفظة، ولا طلب توقيع (signing) عبر QR، ولا إجراء إرسال.
- sv: Håll backend-API-hemligheter borta från webbläsarkod. Använd en dokumenterad Xaman-integrationsmodell som passar applikationen. De här sidorna har ingen plånboksanslutning, ingen QR-signeringsbegäran och ingen skicka-åtgärd.

## `keep-the-seed-offline-and-private.ac2d7a8b`

- en: Keep the seed offline and private.
- pt-BR: Mantenha a seed offline e em sigilo.
- es: Mantén la semilla fuera de línea y en privado.
- fr: Gardez le seed hors ligne et privé.
- de: Halt den Seed offline und privat.
- ja: シード（seed）はオフラインで、非公開にしてください。
- ko: 시드(seed)는 오프라인과 비공개로 보관하세요.
- zh-CN: 把种子（seed）放在离线处，并保持私密。
- hi: सीड (seed) को ऑफ़लाइन और गोपनीय रखें।
- ar: احتفظ بالبذرة (seed) دون اتصال بالإنترنت وبسرية.
- sv: Håll seed offline och privat.

## `learn-and-inspect-first-no-wallet-co.b6c6fd0a`

- en: Learn and inspect first. No wallet connection, seed entry, signing or transactions on this page.
- pt-BR: Aprenda e inspecione primeiro. Nesta página não há conexão de carteira, entrada de seed, assinatura nem transações.
- es: Aprende e inspecciona primero. En esta página no hay conexión de billetera, ingreso de semilla, firma ni transacciones.
- fr: Apprenez et inspectez d’abord. Pas de connexion de portefeuille, de saisie de seed, de signature ni de transactions sur cette page.
- de: Lern und prüfe zuerst. Auf dieser Seite gibt es keine Wallet-Verbindung, keine Seed-Eingabe, kein Signieren und keine Transaktionen.
- ja: まず学び、調べてください。このページでは、ウォレット接続、シード（seed）の入力、署名、トランザクションはありません。
- ko: 먼저 배우고 살펴보세요. 이 페이지에는 지갑 연결, 시드(seed) 입력, 서명, 트랜잭션이 없습니다.
- zh-CN: 先学习和检查。本页没有钱包连接、种子（seed）输入、签名或交易。
- hi: पहले सीखें और जाँचें। इस पृष्ठ पर वॉलेट कनेक्शन, सीड (seed) दर्ज करना, साइनिंग (signing) या लेनदेन नहीं।
- ar: تعلّم وافحص أولاً. لا وصل محفظة ولا إدخال بذرة (seed) ولا توقيع (signing) ولا معاملات في هذه الصفحة.
- sv: Lär dig och granska först. Ingen plånboksanslutning, ingen seed-inmatning, ingen signering och inga transaktioner på den här sidan.

## `learn-custody-seeds-signing-funding.0a144ab8`

- en: Learn custody, seeds, signing, funding, account control, and recovery limits.
- pt-BR: Aprenda custódia, seeds, assinatura, abastecimento, controle da conta e limites da recuperação.
- es: Aprende custodia, semillas, firma, fondeo, control de la cuenta y límites de la recuperación.
- fr: Apprenez la garde, les seeds, la signature, l’approvisionnement, le contrôle du compte et les limites de récupération.
- de: Lern Verwahrung, Seeds, Signieren, Ausstattung mit Mitteln, Kontokontrolle und Grenzen der Wiederherstellung.
- ja: カストディ、シード（seed）、署名、入金、アカウント管理、復旧の限界を学ぶ。
- ko: 보관, 시드(seed), 서명, 자금, 계정 제어, 복구의 한계를 배우세요.
- zh-CN: 学习托管、种子（seed）、签名、注资、账户控制，以及恢复的限度。
- hi: कस्टडी (custody), सीड (seed), साइनिंग (signing), धन जोड़ना, खाता नियंत्रण और रिकवरी की सीमाएँ सीखें।
- ar: تعلّم الحفظ (custody) والبذور (seed) والتوقيع (signing) والتمويل والتحكم في الحساب وحدود الاستعادة.
- sv: Lär dig förvaring, seeds, signering, finansiering, kontokontroll och återställningsgränser.

## `learn-payments-destination-tags-trus.fce7b359`

- en: Learn payments, destination tags, trustlines, token trades, NFTs, offers, and execution.
- pt-BR: Aprenda pagamentos, destination tags, trustlines, negociações de token, NFTs, ofertas e execução.
- es: Aprende pagos, etiquetas de destino, líneas de confianza, intercambios de tokens, NFT, ofertas y ejecución.
- fr: Apprenez les paiements, les destination tags, les trustlines, les échanges de jetons, les NFT, les offres et l’exécution.
- de: Lern Zahlungen, Destination Tags, Trustlines, Token-Handel, NFTs, Offers und Ausführung.
- ja: 支払い、宛先タグ（destination tag）、トラストライン（trust line）、トークン取引、NFT、オファー、約定を学ぶ。
- ko: 지급, 목적지 태그(destination tag), 트러스트 라인, 토큰 거래, NFT, 오퍼, 체결을 배우세요.
- zh-CN: 学习支付、目的地标签（destination tag）、信任线（trust line）、代币交易、NFT、挂单（offer）和执行。
- hi: भुगतान, डेस्टिनेशन टैग (destination tag), ट्रस्टलाइन (trustline), टोकन ट्रेड, NFT, ऑफ़र (offer) और निष्पादन सीखें।
- ar: تعلّم الدفعات وأوسمة الوجهة (destination tag) وخطوط الثقة (trust line) وتداول الرموز وNFT والعروض (offer) والتنفيذ.
- sv: Lär dig betalningar, destination tags, trustlines, tokenhandel, NFT:er, erbjudanden och genomförande.

## `ledger-objects-can-affect-the-xrp-re.e36fd0f5`

- en: Ledger objects can affect the XRP reserve needed by an account. Reserve rules and amounts can change, and trust-line exceptions exist: check the current network rules rather than assuming every line costs the same. Setting a limit to zero does not erase a nonzero balance or guarantee immediate removal. A removable line must meet the ledger’s default-state conditions.
- pt-BR: Objetos do ledger podem afetar a reserva de XRP exigida por uma conta. Regras e valores de reserva podem mudar, e existem exceções de trust line: confira as regras atuais da rede em vez de presumir que toda linha custa o mesmo. Definir o limite como zero não apaga um saldo diferente de zero nem garante remoção imediata. Uma linha removível precisa cumprir as condições de estado padrão do ledger.
- es: Los objetos del ledger pueden afectar la reserva de XRP que necesita una cuenta. Las reglas y las cantidades de reserva pueden cambiar, y existen excepciones de línea de confianza: revisa las reglas actuales de la red en lugar de suponer que cada línea cuesta lo mismo. Poner el límite en cero no borra un saldo distinto de cero ni garantiza una eliminación inmediata. Una línea que se pueda quitar debe cumplir las condiciones de estado predeterminado del ledger.
- fr: Les objets de registre peuvent affecter la réserve de XRP exigée par un compte. Les règles et les montants de réserve peuvent changer, et des exceptions de trust line existent : vérifiez les règles actuelles du réseau au lieu de supposer que chaque ligne coûte la même chose. Mettre une limite à zéro n’efface pas un solde non nul et ne garantit pas un retrait immédiat. Une ligne retirable doit remplir les conditions d’état par défaut du registre.
- de: Ledger-Objekte können die XRP-Reserve beeinflussen, die ein Konto braucht. Reserveregeln und Beträge können sich ändern, und es gibt Ausnahmen bei Trust Lines: prüfe die aktuellen Netzwerkregeln, statt anzunehmen, jede Linie koste dasselbe. Ein Limit auf null zu setzen löscht keinen Saldo ungleich null und garantiert keine sofortige Entfernung. Eine entfernbare Linie muss die Bedingungen des Ledgers für den Standardzustand erfüllen.
- ja: レジャーオブジェクトは、アカウントが必要とするXRPのリザーブ（reserve）に影響することがあります。リザーブの規則と金額は変わることがあり、トラストライン（trust line）には例外があります。すべてのラインが同じ費用だと仮定せず、現在のネットワーク規則を確認してください。上限をゼロにしても、ゼロでない残高は消えず、すぐ外れることも保証されません。外せるラインは、レジャーの既定状態の条件を満たす必要があります。
- ko: 원장 오브젝트는 계정에 필요한 XRP 준비금에 영향을 줄 수 있습니다. 준비금 규칙과 금액은 바뀔 수 있고, 트러스트 라인 예외가 있습니다. 모든 라인이 같은 비용이라고 가정하지 말고 현재 네트워크 규칙을 확인하세요. 한도를 0으로 설정해도 0이 아닌 잔액이 지워지거나 즉시 제거된다고 보장되지 않습니다. 제거할 수 있는 라인은 원장의 기본 상태 조건을 충족해야 합니다.
- zh-CN: 账本对象会影响一个账户所需的 XRP 准备金（reserve）。准备金规则和金额可以改变，信任线（trust line）也有例外：请查看当前网络规则，不要假设每一条线的成本都相同。把限额设为零并不会抹掉非零余额，也不能保证立刻移除。一条可以移除的线，必须满足账本的默认状态条件。
- hi: लेजर वस्तुएँ खाते के लिए ज़रूरी XRP रिज़र्व (reserve) को प्रभावित कर सकती हैं। रिज़र्व नियम और राशियाँ बदल सकती हैं, और ट्रस्ट-लाइन (trust line) अपवाद हैं: यह न मानें कि हर लाइन की लागत समान है, वर्तमान नेटवर्क नियम जाँचें। लिमिट (limit) शून्य करने से गैर-शून्य बैलेंस नहीं मिटता और तुरंत हटने की गारंटी नहीं। हटने योग्य लाइन को लेजर की डिफ़ॉल्ट-अवस्था शर्तें पूरी करनी होती हैं।
- ar: يمكن لعناصر السجل أن تؤثر في احتياطي XRP (reserve) الذي يحتاجه الحساب. يمكن أن تتغير قواعد الاحتياطي ومقاديره، وتوجد استثناءات لخط الثقة (trust line): تحقق من قواعد الشبكة الحالية بدل افتراض أن كل خط يكلف المقدار نفسه. ضبط الحد على صفر لا يمحو رصيداً غير صفري ولا يضمن الإزالة الفورية. يجب أن يستوفي الخط القابل للإزالة شروط الحالة الافتراضية في السجل.
- sv: Ledger-objekt kan påverka den XRP-reserv som ett konto behöver. Reservregler och belopp kan ändras, och undantag för trust lines finns: kontrollera de aktuella nätverksreglerna i stället för att anta att varje linje kostar lika mycket. Att sätta en limit till noll raderar inte ett saldo som inte är noll och garanterar inte omedelbar borttagning. En borttagbar linje måste uppfylla ledgerns villkor för standardtillstånd.

## `list-the-evidence-a-reviewer-needs-e.71edfb57`

- en: List the evidence a reviewer needs: exact asset identity; who can issue or change controls; distribution records; redemption terms; any claimed cap mechanism; and what remains unknown. Use lesson 4 to complete the authority section instead of assuming the account cannot change.
- pt-BR: Liste a evidência de que um revisor precisa: identidade exata do ativo; quem pode emitir ou mudar controles; registros de distribuição; termos de resgate; qualquer mecanismo de teto alegado; e o que continua desconhecido. Use a lição 4 para completar a seção de autoridade, em vez de presumir que a conta não pode mudar.
- es: Lista la evidencia que necesita quien revisa: identidad exacta del activo; quién puede emitir o cambiar controles; registros de distribución; términos de canje; cualquier mecanismo de tope que se afirme; y qué sigue desconocido. Usa la lección 4 para completar la sección de autoridad en lugar de suponer que la cuenta no puede cambiar.
- fr: Listez les preuves dont un relecteur a besoin : identité exacte de l’actif ; qui peut émettre ou changer les contrôles ; enregistrements de distribution ; conditions de rachat ; tout mécanisme de plafond affirmé ; et ce qui reste inconnu. Utilisez la leçon 4 pour compléter la section d’autorité, au lieu de supposer que le compte ne peut pas changer.
- de: Liste die Nachweise, die eine prüfende Person braucht: die genaue Asset-Identität; wer ausgeben oder Kontrollen ändern kann; Verteilungsdatensätze; Einlösebedingungen; jeden behaupteten Mechanismus für eine Obergrenze; und was unbekannt bleibt. Nutze Lektion 4, um den Befugnisabschnitt zu vervollständigen, statt anzunehmen, das Konto könne sich nicht ändern.
- ja: 確認者が必要とする証拠を列挙してください。正確な資産の識別情報、誰が発行または制御を変えられるか、配布の記録、償還条件、主張された上限の仕組み、まだ不明なことです。アカウントが変更できないと仮定せず、権限の節はレッスン4で完成させてください。
- ko: 검토자에게 필요한 증거를 적으세요. 정확한 자산 정체성, 발행하거나 제어를 바꿀 수 있는 사람, 배포 기록, 상환 조건, 주장된 상한 장치, 아직 모르는 것입니다. 계정이 바뀔 수 없다고 가정하지 말고, 레슨 4로 권한 부분을 채우세요.
- zh-CN: 列出审阅者需要的证据：确切的资产身份；谁可以发行或更改控制；分发记录；赎回条款；任何声称的上限机制；以及仍然未知的部分。用第 4 课完成权限一节，不要假设该账户不能再改变。
- hi: समीक्षक को जो साक्ष्य चाहिए उसकी सूची बनाएँ: सटीक परिसंपत्ति पहचान; कौन जारी कर सकता है या नियंत्रण बदल सकता है; वितरण रिकॉर्ड; रिडेम्पशन (redemption) शर्तें; कोई दावा किया कैप तंत्र; और क्या अब भी अज्ञात है। यह मानने के बजाय कि खाता नहीं बदल सकता, अथॉरिटी खंड पूरा करने के लिए पाठ 4 इस्तेमाल करें।
- ar: اذكر الدليل الذي يحتاجه المراجع: هوية الأصل بالضبط؛ ومن يستطيع الإصدار أو تغيير الضوابط؛ وسجلات التوزيع؛ وشروط الاسترداد (redemption)؛ وأي آلية سقف مدعاة؛ وما يبقى مجهولاً. استخدم الدرس 4 لإكمال قسم السلطة بدل افتراض أن الحساب لا يستطيع التغيير.
- sv: Lista de bevis en granskare behöver: exakt tillgångsidentitet; vem som kan emittera eller ändra kontroller; distributionsposter; inlösenvillkor; eventuell påstådd takmekanism; och vad som fortfarande är okänt. Använd lektion 4 för att slutföra behörighetsavsnittet i stället för att anta att kontot inte kan ändras.

## `list-the-issuer-operational-accounts.7d59a5dd`

- en: List the issuer, operational accounts, enabled master signing, regular key and signer list. A regular key can authorize most account actions; it is not merely a read-only API credential. Disabling master signing does not prove that all other signing routes are gone.
- pt-BR: Liste o emissor, as contas operacionais, o master signing ativado, a regular key e a signer list. Uma regular key pode autorizar a maioria das ações da conta; ela não é só uma credencial de API somente leitura. Desativar o master signing não prova que todos os outros caminhos de assinatura sumiram.
- es: Lista el emisor, las cuentas operativas, la firma maestra habilitada, la clave regular y la lista de firmantes. Una clave regular puede autorizar la mayoría de las acciones de la cuenta; no es solo una credencial de API de lectura. Desactivar la firma maestra no prueba que hayan desaparecido todas las demás vías de firma.
- fr: Listez l’émetteur, les comptes opérationnels, la signature master activée, la regular key et la signer list. Une regular key peut autoriser la plupart des actions du compte ; ce n’est pas seulement un identifiant d’API en lecture seule. Désactiver la signature master ne prouve pas que toutes les autres voies de signature ont disparu.
- de: Liste den Emittenten, die Betriebskonten, aktiviertes Master-Signieren, Regular Key und Signer List. Ein Regular Key kann die meisten Kontoaktionen autorisieren; er ist nicht bloß ein API-Zugangsschlüssel mit reinem Lesezugriff. Master-Signieren zu deaktivieren beweist nicht, dass alle anderen Signierwege weg sind.
- ja: 発行者、運用アカウント、有効なマスター署名、レギュラーキー（regular key）、署名者リスト（signer list）を列挙してください。レギュラーキーは、ほとんどのアカウント操作を認可できます。読み取り専用のAPI資格情報ではありません。マスター署名を無効にしても、他のすべての署名経路がなくなった証明にはなりません。
- ko: 발행자, 운영 계정, 켜진 마스터 서명, 레귤러 키(regular key), 서명자 목록(signer list)을 적으세요. 레귤러 키는 대부분의 계정 동작을 승인할 수 있습니다. 읽기 전용 API 자격 증명이 아닙니다. 마스터 서명을 껐다고 다른 서명 경로가 모두 사라졌다는 증거는 아닙니다.
- zh-CN: 列出发行方、运营账户、已启用的主密钥签名、常规密钥（regular key）和签名者列表（signer list）。常规密钥可以授权大多数账户动作；它不只是一个只读 API 凭证。禁用主密钥签名，并不能证明其他签名途径都已消失。
- hi: जारीकर्ता (issuer), परिचालन खाते, चालू मास्टर साइनिंग (master signing), रेगुलर की (regular key) और साइनर लिस्ट (signer list) सूचीबद्ध करें। रेगुलर की (regular key) अधिकांश खाता कार्रवाइयाँ अधिकृत कर सकती है; वह केवल पढ़ने वाला API क्रेडेंशियल नहीं है। मास्टर साइनिंग बंद करना यह साबित नहीं करता कि बाकी साइनिंग (signing) मार्ग चले गए।
- ar: اذكر المُصدِر (issuer) والحسابات التشغيلية والتوقيع بالمفتاح الرئيسي (master key) المفعّل والمفتاح العادي (regular key) وقائمة الموقّعين (signer list). يستطيع المفتاح العادي الإذن بمعظم إجراءات الحساب؛ وهو ليس مجرد اعتماد API للقراءة فقط. تعطيل التوقيع بالمفتاح الرئيسي لا يثبت أن كل مسارات التوقيع (signing) الأخرى قد زالت.
- sv: Lista emittenten, operativa konton, aktiverad mastersignering, regular key och signer list. En regular key kan auktorisera de flesta kontoåtgärder; den är inte bara en skrivskyddad API-uppgift. Att inaktivera mastersignering bevisar inte att alla andra signeringsvägar är borta.

## `list-token-controls-separately-from.1cffbef3`

- en: List token controls separately from keys: required authorization, individual/deep/global freeze, No Freeze and clawback capability. Explain the effect on holders and the evidence you inspected. Do not translate a restriction on one token relationship into a restriction on XRP or every asset.
- pt-BR: Liste os controles de token separados das chaves: autorização exigida, individual/deep/global freeze, No Freeze e capacidade de clawback. Explique o efeito sobre os detentores e a evidência que você inspecionou. Não converta uma restrição sobre uma relação de token em restrição sobre o XRP ou sobre todo ativo.
- es: Lista los controles del token aparte de las claves: autorización obligatoria, congelación individual, deep freeze y congelación global, No Freeze y capacidad de clawback. Explica el efecto sobre los tenedores y la evidencia que inspeccionaste. No conviertas una restricción de una relación de token en una restricción sobre XRP o sobre todos los activos.
- fr: Listez les contrôles de jeton séparément des clés : autorisation exigée, freeze individuel, deep freeze, global freeze, No Freeze et capacité de clawback. Expliquez l’effet sur les détenteurs et la preuve que vous avez inspectée. Ne transformez pas une restriction sur une relation de jeton en une restriction sur XRP ou sur chaque actif.
- de: Liste Token-Kontrollen getrennt von Schlüsseln: nötige Autorisierung, Individual Freeze, Deep Freeze, Global Freeze, No Freeze und Clawback-Fähigkeit. Erkläre die Wirkung auf Inhaber und die Nachweise, die du geprüft hast. Mach aus einer Beschränkung einer Token-Beziehung keine Beschränkung von XRP oder von jedem Asset.
- ja: トークンの制御を、鍵とは別に列挙してください。必要な認可、個別・ディープ・グローバルのフリーズ（freeze）、No Freeze、クローバック（clawback）の機能です。保有者への効果と、調べた証拠を説明してください。1つのトークン関係への制限を、XRPやすべての資産への制限に読み替えないでください。
- ko: 토큰 제어를 키와 따로 적으세요. 필요한 승인, 개별 동결(individual freeze), 딥 프리즈(deep freeze), 글로벌 프리즈(global freeze), No Freeze, 클로백(clawback) 기능입니다. 보유자에게 미치는 영향과 살펴본 증거를 설명하세요. 한 토큰 관계의 제한을 XRP나 모든 자산의 제한으로 옮기지 마세요.
- zh-CN: 把代币控制与密钥分开列出：所需的授权、单项/深度/全局冻结（freeze）、No Freeze 和追回（clawback）能力。说明对持有人的影响，以及你检查过的证据。不要把某一条代币关系上的限制，理解成对 XRP 或每一种资产的限制。
- hi: टोकन नियंत्रणों को की (keys) से अलग सूचीबद्ध करें: ज़रूरी ऑथराइज़ेशन (authorization), व्यक्तिगत/डीप/ग्लोबल फ़्रीज़ (freeze), No Freeze और क्लॉबैक (clawback) क्षमता। धारकों पर प्रभाव और जाँचा साक्ष्य समझाएँ। एक टोकन संबंध के प्रतिबंध को XRP या हर परिसंपत्ति के प्रतिबंध के रूप में न पढ़ें।
- ar: اذكر ضوابط الرمز بشكل منفصل عن المفاتيح: التفويض (authorization) المطلوب، والتجميد الفردي والعميق والعام (freeze)، وNo Freeze، وقدرة السحب (clawback). اشرح الأثر على الحائزين والدليل الذي فحصته. لا تحوّل قيداً على علاقة رمز واحدة إلى قيد على XRP أو على كل أصل.
- sv: Lista tokenkontroller separat från nycklar: krävd auktorisering, individuell/deep/global freeze, No Freeze och clawback-förmåga. Förklara effekten på innehavare och de bevis du granskade. Översätt inte en begränsning på en tokenrelation till en begränsning på XRP eller varje tillgång.

## `mainnet-currently-uses-a-plus-these.85124d92`

- en: Mainnet currently uses a {s1} plus {s2}. These values can change through validator fee voting, so software should query the network instead of hard-coding them forever.
- pt-BR: A Mainnet usa hoje {s1} mais {s2}. Esses valores podem mudar pela votação de taxas dos validadores, então o software deve consultar a rede em vez de deixá-los fixos no código para sempre.
- es: Mainnet usa ahora {s1} más {s2}. Estos valores pueden cambiar por la votación de costos de los validadores, así que el software debe consultar la red en lugar de dejarlos fijos para siempre.
- fr: Mainnet applique actuellement {s1} plus {s2}. Ces valeurs peuvent être modifiées par le vote des validateurs sur les frais. Les logiciels devraient donc interroger le réseau plutôt que de les coder en dur indéfiniment.
- de: Mainnet nutzt derzeit eine {s1} plus {s2}. Diese Werte können sich durch das Fee-Voting der Validatoren ändern, deshalb sollte Software das Netzwerk abfragen, statt sie für immer fest zu codieren.
- ja: Mainnetは現在、{s1}に、{s2}を加えたものを使います。これらの値はバリデータの手数料投票で変わることがあるため、ソフトウェアは恒久的に固定せず、ネットワークへ問い合わせるべきです。
- ko: Mainnet은 현재 {s1}에 {s2}를 더해 씁니다. 이 값은 검증자 수수료 투표로 바뀔 수 있으므로, 소프트웨어는 영원히 하드코딩하지 말고 네트워크에 조회해야 합니다.
- zh-CN: Mainnet 目前使用{s1}，外加{s2}。这些数值可以通过验证者的费用投票改变，因此软件应当查询网络，而不是把它们永久写死。
- hi: Mainnet अभी {s1} प्लस {s2} का उपयोग करता है। ये मान वैलिडेटर फ़ीस वोटिंग से बदल सकते हैं, इसलिए सॉफ़्टवेयर इन्हें हमेशा के लिए हार्ड-कोड करने के बजाय नेटवर्क से पूछे।
- ar: تستخدم Mainnet حالياً {s1} إضافة إلى {s2}. يمكن أن تتغير هذه القيم عبر تصويت المدققين (validators) على الرسم، لذلك ينبغي للبرنامج أن يستعلم الشبكة بدل تثبيتها في الشيفرة البرمجية إلى الأبد.
- sv: Mainnet använder för närvarande en {s1} plus {s2}. Dessa värden kan ändras genom validatorernas avgiftsomröstning, så programvara bör fråga nätverket i stället för att hårdkoda dem för alltid.

## `mark-irreversible-or-order-sensitive.88613afa`

- en: Mark irreversible or order-sensitive choices. No Freeze cannot be undone. Trust-line clawback must be deliberately enabled under its account requirements before the issuer has populated its owner directory; it is not a recovery button an issuer can freely add later. Check the exact current AccountSet rules before implementation.
- pt-BR: Marque escolhas irreversíveis ou que dependem da ordem. No Freeze não pode ser desfeito. O clawback de trust line precisa ser ativado de propósito, sob os requisitos da conta, antes de o emissor ter preenchido o owner directory; não é um botão de recuperação que o emissor possa acrescentar livremente depois. Confira as regras atuais exatas de AccountSet antes da implementação.
- es: Marca las elecciones irreversibles o sensibles al orden. No Freeze no se puede deshacer. El clawback de línea de confianza debe habilitarse de forma deliberada, bajo los requisitos de su cuenta, antes de que el emisor haya llenado su directorio de propietario; no es un botón de recuperación que el emisor pueda agregar libremente después. Revisa las reglas actuales exactas de AccountSet antes de implementar.
- fr: Marquez les choix irréversibles ou sensibles à l’ordre. No Freeze ne peut pas être annulé. Le clawback de trust line doit être activé délibérément, selon les exigences du compte, avant que l’émetteur ait rempli son répertoire de propriétaire ; ce n’est pas un bouton de récupération qu’un émetteur peut ajouter librement plus tard. Vérifiez les règles AccountSet actuelles exactes avant la mise en œuvre.
- de: Markiere unumkehrbare oder reihenfolgeempfindliche Entscheidungen. No Freeze kann nicht rückgängig gemacht werden. Trust-Line-Clawback muss unter seinen Kontovoraussetzungen bewusst aktiviert werden, bevor der Emittent sein Owner Directory befüllt hat; es ist kein Reparaturknopf, den ein Emittent später frei hinzufügen kann. Prüfe die genauen aktuellen AccountSet-Regeln vor der Umsetzung.
- ja: 取り消せない選択、または実行順序が重要な選択に印を付けてください。No Freezeは元に戻せません。トラストライン（trust line）のクローバック（clawback）は、発行者のオーナーディレクトリに項目が作られる前に、そのアカウント要件のもとで意図的に有効にする必要があります。発行者があとから自由に追加できる復旧ボタンではありません。実装の前に、現行の正確なAccountSetの規則を確認してください。
- ko: 되돌릴 수 없거나 순서에 민감한 선택을 표시하세요. No Freeze는 되돌릴 수 없습니다. 트러스트 라인 클로백(clawback)은 발행자의 owner directory(소유자 디렉터리)에 항목이 생기기 전에, 계정 요건에 따라 의도적으로 켜야 합니다. 나중에 발행자가 자유롭게 추가하는 복구 버튼이 아닙니다. 구현 전에 현재 AccountSet 규칙을 그대로 확인하세요.
- zh-CN: 标出不可逆或对顺序敏感的选择。No Freeze 不能撤销。信任线（trust line）追回（clawback）必须在发行方的所有者目录中出现条目之前，按其账户要求有意启用；它不是发行方以后可以随意补上的恢复按钮。实现之前，请核对当前确切的 AccountSet 规则。
- hi: अपरिवर्तनीय या क्रम-संवेदनशील विकल्प चिह्नित करें। No Freeze पूर्ववत नहीं हो सकता। ट्रस्ट-लाइन (trust line) क्लॉबैक (clawback) को जारीकर्ता (issuer) की ओनर डायरेक्टरी भरने से पहले, उसकी खाता शर्तों के तहत जानबूझकर चालू करना होता है; वह रिकवरी बटन नहीं जिसे जारीकर्ता बाद में स्वतंत्र रूप से जोड़ सके। लागू करने से पहले सटीक वर्तमान AccountSet नियम जाँचें।
- ar: علّم الخيارات التي لا رجعة فيها أو الحساسة للترتيب. لا يمكن التراجع عن No Freeze. يجب تفعيل سحب خط الثقة (clawback) عمداً وفق متطلبات حسابه قبل أن يملأ المُصدِر (issuer) دليل المالك (owner directory)؛ وهو ليس زر استعادة يستطيع المُصدِر إضافته بحرية لاحقاً. تحقق من قواعد AccountSet الحالية بالضبط قبل التنفيذ.
- sv: Markera oåterkalleliga eller ordningskänsliga val. No Freeze kan inte göras ogjort. Trust-line-clawback måste aktiveras medvetet enligt dess kontokrav innan emittenten har fyllt sin ägarkatalog; det är inte en återställningsknapp som en emittent fritt kan lägga till senare. Kontrollera de exakta aktuella AccountSet-reglerna före implementation.

## `master-key.15d812b8`

- en: Master Key
- pt-BR: Master key
- es: Clave maestra
- fr: (same as English)
- de: (same as English)
- ja: マスターキー（master key）
- ko: 마스터 키
- zh-CN: 主密钥（master key）
- hi: मास्टर की (master key)
- ar: المفتاح الرئيسي (master key)
- sv: (same as English)

## `master-key.68952d53`

- en: Master key
- pt-BR: (same as English)
- es: Clave maestra
- fr: (same as English)
- de: Master Key
- ja: マスターキー（master key）
- ko: 마스터 키
- zh-CN: 主密钥（master key）
- hi: मास्टर की (master key)
- ar: المفتاح الرئيسي (master key)
- sv: (same as English)

## `meta.definitions.description`

- en: Understand the XRP Ledger, wallets, accounts, issuers, trustlines, reserves, tokens, transactions, the DEX, AMMs, NFTs, and how they all connect.
- pt-BR: Entenda o XRP Ledger, carteiras, contas, emissores, trustlines, reservas, tokens, transações, o DEX, AMMs, NFTs e como tudo isso se liga.
- es: Entiende el XRP Ledger, las billeteras, las cuentas, los emisores, las líneas de confianza, las reservas, los tokens, las transacciones, el DEX, los AMM, los NFT y cómo se conectan.
- fr: Comprenez le XRP Ledger, les portefeuilles, les comptes, les émetteurs, les trustlines, les réserves, les jetons, les transactions, le DEX, les AMM, les NFT, et comment tout cela se relie.
- de: Verstehe das XRP Ledger, Wallets, Konten, Emittenten, Trustlines, Reserven, Token, Transaktionen, den DEX, AMMs, NFTs und wie das alles zusammenhängt.
- ja: XRP Ledger、ウォレット、アカウント、発行者、トラストライン（trust line）、リザーブ（reserve）、トークン、トランザクション、DEX、AMM、NFT、そしてそれらがどうつながるかを理解する。
- ko: XRP Ledger, 지갑, 계정, 발행자, 트러스트 라인, 준비금, 토큰, 트랜잭션, DEX, AMM, NFT, 그리고 이들이 어떻게 연결되는지 이해하세요.
- zh-CN: 理解 XRP Ledger、钱包、账户、发行方、信任线（trust line）、准备金（reserve）、代币、交易、DEX、AMM、NFT，以及它们如何连在一起。
- hi: XRP Ledger, वॉलेट, खाते, जारीकर्ता (issuer), ट्रस्टलाइन (trustline), रिज़र्व (reserve), टोकन, लेनदेन, DEX, AMM, NFT, और ये सब कैसे जुड़ते हैं, समझें।
- ar: افهم XRP Ledger والمحافظ والحسابات والمُصدِرين (issuer) وخطوط الثقة (trust line) والاحتياطيات (reserve) والرموز والمعاملات وDEX وAMM وNFT وكيف تتصل كلها.
- sv: Förstå XRP Ledger, plånböcker, konton, emittenter, trustlines, reserver, tokens, transaktioner, DEX, AMM:er, NFT:er och hur allt hänger ihop.

## `meta.reality.description`

- en: Price, liquidity, slippage, issuer controls, concentration, cycles, and the risk people ignore until it hurts.
- pt-BR: Preço, liquidez, slippage, controles do emissor, concentração, ciclos e o risco que as pessoas ignoram até doer.
- es: Precio, liquidez, deslizamiento, controles del emisor, concentración, ciclos y el riesgo que la gente ignora hasta que duele.
- fr: Prix, liquidité, slippage, contrôles de l’émetteur, concentration, cycles, et le risque que les gens ignorent jusqu’à ce que cela fasse mal.
- de: Preis, Liquidität, Slippage, Emittentenkontrollen, Konzentration, Zyklen und das Risiko, das Menschen ignorieren, bis es wehtut.
- ja: 価格、流動性、スリッページ、発行者の制御、集中、循環、そして痛むまで人が無視するリスク。
- ko: 가격, 유동성, 슬리피지, 발행자 제어, 집중도, 주기, 그리고 아플 때까지 사람들이 무시하는 위험.
- zh-CN: 价格、流动性、滑点、发行方控制、集中度、周期，以及人们直到受伤才理会的风险。
- hi: कीमत, तरलता, स्लिपेज (slippage), जारीकर्ता (issuer) नियंत्रण, संकेंद्रण, चक्र, और वह जोखिम जिसे लोग तब तक अनदेखा करते हैं जब तक चोट न लगे।
- ar: السعر والسيولة والانزلاق (slippage) وضوابط المُصدِر (issuer) والتركّز والدورات والمخاطر التي يتجاهلها الناس حتى تؤلم.
- sv: Pris, likviditet, slippage, emittentkontroller, koncentration, cykler och den risk människor ignorerar tills det gör ont.

## `meta.safety.description`

- en: Issuer verification, phishing defense, signing review, custody risk, and what to do when something goes wrong.
- pt-BR: Verificação de emissor, defesa contra phishing, revisão da assinatura, risco de custódia e o que fazer quando algo dá errado.
- es: Verificación del emisor, defensa contra la suplantación, revisión de la firma, riesgo de custodia y qué hacer cuando algo sale mal.
- fr: Vérification de l’émetteur, défense contre le phishing, relecture avant signature, risque de garde, et quoi faire quand quelque chose tourne mal.
- de: Prüfung von Emittenten, Abwehr von Phishing, Prüfung beim Signieren, Verwahrungsrisiko und was zu tun ist, wenn etwas schiefgeht.
- ja: 発行者の確認、フィッシングへの防御、署名の確認、カストディのリスク、そして何かがうまくいかないときの対処。
- ko: 발행자 확인, 피싱 방어, 서명 검토, 보관 위험, 그리고 문제가 생겼을 때 할 일.
- zh-CN: 发行方核对、钓鱼防御、签名审阅、托管风险，以及出了问题时要做什么。
- hi: जारीकर्ता (issuer) सत्यापन, फ़िशिंग रक्षा, साइनिंग (signing) समीक्षा, कस्टडी (custody) जोखिम, और जब कुछ गलत हो तो क्या करें।
- ar: التحقق من المُصدِر (issuer)، والدفاع ضد التصيّد (phishing)، ومراجعة التوقيع (signing)، ومخاطر الحفظ (custody)، وماذا تفعل عندما يحدث خطأ.
- sv: Emittentverifiering, phishingförsvar, signeringsgranskning, förvaringsrisk och vad du gör när något går fel.

## `meta.trust-lines.description`

- en: A trust line records a relationship between accounts for one currency. “Trust” here does not mean the issuer has been approved as safe.
- pt-BR: Uma trust line registra uma relação entre contas para uma moeda. “Trust” aqui não significa que o emissor foi aprovado como seguro.
- es: Una línea de confianza registra una relación entre cuentas para una moneda. «Confianza» aquí no significa que el emisor haya sido aprobado como seguro.
- fr: Une trust line enregistre une relation entre des comptes pour une devise. « Trust » ici ne signifie pas que l’émetteur a été approuvé comme sûr.
- de: Eine Trust Line zeichnet eine Beziehung zwischen Konten für eine Währung auf. „Trust“ bedeutet hier nicht, dass der Emittent als sicher freigegeben wurde.
- ja: トラストライン（trust line）は、1つの通貨についてアカウント間の関係を記録します。ここでの「トラスト」は、発行者が安全だと承認されたという意味ではありません。
- ko: 트러스트 라인(trust line)은 한 통화에 대해 계정 사이의 관계를 기록합니다. 여기서 “trust”는 발행자가 안전하다고 승인되었다는 뜻이 아닙니다.
- zh-CN: 信任线（trust line）记录的是账户之间针对一种货币的关系。这里的“信任”并不表示该发行方已被认可为安全。
- hi: ट्रस्ट लाइन (trust line) एक मुद्रा के लिए खातों के बीच संबंध दर्ज करती है। यहाँ “Trust” का अर्थ यह नहीं कि जारीकर्ता (issuer) को सुरक्षित मानकर मंज़ूरी मिली है।
- ar: يسجّل خط الثقة (trust line) علاقة بين حسابين لعملة واحدة. «الثقة» هنا لا تعني أن المُصدِر (issuer) قد اعتُمد آمناً.
- sv: En trust line registrerar en relation mellan konton för en valuta. “Trust” betyder här inte att emittenten har godkänts som säker.

## `meta.trust-lines.title`

- en: Trust lines | Builders Hub | XRPL LAYMAN
- pt-BR: Trust lines | Central de Desenvolvedores | XRPL LAYMAN
- es: Líneas de confianza | Centro de desarrolladores | XRPL LAYMAN
- fr: Trust lines | Centre des développeurs | XRPL LAYMAN
- de: Trust Lines | Entwicklerzentrum | XRPL LAYMAN
- ja: トラストライン（trust line） | 開発者ハブ | XRPL LAYMAN
- ko: 트러스트 라인 | 빌더스 허브 | XRPL LAYMAN
- zh-CN: 信任线（trust line） | 开发者中心 | XRPL LAYMAN
- hi: ट्रस्ट लाइनें (trust lines) | बिल्डर्स हब | XRPL LAYMAN
- ar: خطوط الثقة (trust line) | مركز المطوّرين | XRPL LAYMAN
- sv: (same as English)

## `meta.usage.description`

- en: Payments, tags, trustlines, offers, AMMs, NFTs, and how XRPL transactions execute.
- pt-BR: Pagamentos, tags, trustlines, ofertas, AMMs, NFTs e como as transações do XRPL são executadas.
- es: Pagos, etiquetas, líneas de confianza, ofertas, AMM, NFT y cómo se ejecutan las transacciones de XRPL.
- fr: Paiements, tags, trustlines, offres, AMM, NFT, et comment les transactions XRPL s’exécutent.
- de: Zahlungen, Tags, Trustlines, Offers, AMMs, NFTs und wie XRPL-Transaktionen ausgeführt werden.
- ja: 支払い、タグ、トラストライン（trust line）、オファー、AMM、NFT、そしてXRPLのトランザクションがどのように実行されるか。
- ko: 지급, 태그, 트러스트 라인, 오퍼, AMM, NFT, 그리고 XRPL 트랜잭션이 실행되는 방식.
- zh-CN: 支付、标签、信任线（trust line）、挂单（offer）、AMM、NFT，以及 XRPL 交易如何执行。
- hi: भुगतान, टैग, ट्रस्टलाइन (trustline), ऑफ़र (offer), AMM, NFT, और XRPL लेनदेन कैसे निष्पादित होते हैं।
- ar: الدفعات والأوسمة وخطوط الثقة (trust line) والعروض (offer) وAMM وNFT وكيف تُنفَّذ معاملات XRPL.
- sv: Betalningar, taggar, trustlines, erbjudanden, AMM:er, NFT:er och hur XRPL-transaktioner genomförs.

## `meta.wallet.description`

- en: Control, custody, seeds, signing, funding, recovery, and the mistakes that cost people everything.
- pt-BR: Controle, custódia, seeds, assinatura, abastecimento, recuperação e os erros que custam tudo às pessoas.
- es: Control, custodia, semillas, firma, fondeo, recuperación y los errores que le cuestan todo a la gente.
- fr: Contrôle, garde, seeds, signature, approvisionnement, récupération, et les erreurs qui coûtent tout aux gens.
- de: Kontrolle, Verwahrung, Seeds, Signieren, Ausstattung mit Mitteln, Wiederherstellung und die Fehler, die Menschen alles kosten.
- ja: 管理、カストディ、シード（seed）、署名、入金、復旧、そして人からすべてを奪う誤り。
- ko: 제어, 보관, 시드(seed), 서명, 자금, 복구, 그리고 모든 것을 잃게 하는 실수.
- zh-CN: 控制、托管、种子（seed）、签名、注资、恢复，以及那些让人失去一切的错误。
- hi: नियंत्रण, कस्टडी (custody), सीड (seed), साइनिंग (signing), धन जोड़ना, रिकवरी, और वे गलतियाँ जिनसे लोग अपना सब कुछ खो सकते हैं।
- ar: التحكم والحفظ (custody) والبذور (seed) والتوقيع (signing) والتمويل والاستعادة والأخطاء التي تكلف الناس كل شيء.
- sv: Kontroll, förvaring, seeds, signering, finansiering, återställning och de misstag som kostar människor allt.

## `meta.xaman.title`

- en: Xaman flows | Builders Hub | XRPL LAYMAN
- pt-BR: Fluxos do Xaman | Central de Desenvolvedores | XRPL LAYMAN
- es: Flujos de Xaman | Centro de desarrolladores | XRPL LAYMAN
- fr: Parcours Xaman | Centre des développeurs | XRPL LAYMAN
- de: Xaman-Abläufe | Entwicklerzentrum | XRPL LAYMAN
- ja: Xamanの流れ | 開発者ハブ | XRPL LAYMAN
- ko: Xaman 흐름 | 빌더스 허브 | XRPL LAYMAN
- zh-CN: Xaman 流程 | 开发者中心 | XRPL LAYMAN
- hi: Xaman फ़्लो | बिल्डर्स हब | XRPL LAYMAN
- ar: مسارات Xaman | مركز المطوّرين | XRPL LAYMAN
- sv: Xaman-flöden | Builders Hub | XRPL LAYMAN

## `mint-burn-and-offer.04456e16`

- en: Mint, burn and offer
- pt-BR: Mint, burn e oferta
- es: Acuñar, quemar y ofertar
- fr: Mint, burn et offre
- de: Mint, Burn und Offer
- ja: ミント、バーン（burn）、オファー
- ko: 민팅, 소각(burn), 오퍼
- zh-CN: 铸造（mint）、销毁（burn）与挂单（offer）
- hi: मिंट (mint), बर्न (burn) और ऑफ़र (offer)
- ar: السك (mint) والحرق (burn) والعرض (offer)
- sv: Mint, burn och erbjudande

## `mint-creates-the-nft-burn-destroys-i.a7c1145f`

- en: Mint creates the NFT; burn destroys its ledger token; an offer proposes an exchange and can remain unaccepted.
- pt-BR: O mint cria o NFT; o burn destrói o token dele no ledger; uma oferta propõe uma troca e pode continuar sem ser aceita.
- es: Acuñar crea el NFT; quemar destruye su token del ledger; una oferta propone un intercambio y puede quedar sin aceptar.
- fr: Le mint crée le NFT ; le burn détruit son jeton de registre ; une offre propose un échange et peut rester non acceptée.
- de: Mint erzeugt das NFT; Burn zerstört sein Ledger-Token; ein Offer schlägt einen Tausch vor und kann unangenommen bleiben.
- ja: ミントはNFTを作ります。バーン（burn）はそのレジャートークンを破棄します。オファーは交換を提案し、承諾されないまま残ることがあります。
- ko: 민팅(mint)은 NFT를 만듭니다. 소각(burn)은 그 원장 토큰을 파괴합니다. 오퍼는 교환을 제안하며 수락되지 않은 채 남을 수 있습니다.
- zh-CN: 铸造（mint）创建 NFT；销毁（burn）销毁它的账本代币；挂单（offer）提议一次交换，并且可以一直不被接受。
- hi: मिंट (mint) NFT बनाता है; बर्न (burn) उसके लेजर टोकन को नष्ट करता है; ऑफ़र (offer) विनिमय का प्रस्ताव रखता है और बिना स्वीकार हुए रह सकता है।
- ar: السك (mint) ينشئ NFT؛ والحرق (burn) يدمّر رمزه على السجل؛ والعرض (offer) يقترح مبادلة ويمكن أن يبقى غير مقبول.
- sv: Mint skapar NFT:n; burn förstör dess ledger-token; ett erbjudande föreslår ett byte och kan förbli oaccepterat.

## `multisigning.632671a2`

- en: Multisigning
- pt-BR: (same as English)
- es: Multifirma
- fr: (same as English)
- de: (same as English)
- ja: マルチシグ（multisigning）
- ko: 다중 서명
- zh-CN: 多重签名（multisigning）
- hi: मल्टीसाइनिंग (multisigning)
- ar: توقيع متعدد (multisigning)
- sv: (same as English)

## `neb-s-public-page-describes-a-future.2da289c9`

- en: NEB’s public page describes a future trading system. Its preview is not evidence of live feeds or execution.
- pt-BR: A página pública do NEB descreve um sistema futuro de negociação. A prévia dele não é evidência de dados ao vivo nem de execução.
- es: La página pública de NEB describe un sistema de intercambio futuro. Su vista previa no es evidencia de datos en vivo ni de ejecución.
- fr: La page publique de NEB décrit un futur système d’échange. Son aperçu n’est pas une preuve de flux en direct ni d’exécution.
- de: Die öffentliche Seite von NEB beschreibt ein künftiges Handelssystem. Ihre Vorschau ist kein Nachweis für Live-Feeds oder Ausführung.
- ja: NEBの公開ページは、将来の取引システムを説明しています。そのプレビューは、ライブの情報や約定の証拠ではありません。
- ko: NEB의 공개 페이지는 미래의 거래 시스템을 설명합니다. 그 미리보기는 실시간 시세나 체결의 증거가 아닙니다.
- zh-CN: NEB 的公开页面描述的是一个未来的交易系统。它的预览并不是实时数据或成交已经存在的证据。
- hi: NEB का सार्वजनिक पृष्ठ भविष्य की ट्रेडिंग व्यवस्था बताता है। उसका प्रीव्यू लाइव फ़ीड या निष्पादन का साक्ष्य नहीं है।
- ar: تصف صفحة NEB العامة نظام تداول مستقبلي. معاينتها ليست دليلاً على تغذيات حية أو تنفيذ.
- sv: NEB:s publika sida beskriver ett framtida handelssystem. Dess förhandsvisning är inget bevis för liveflöden eller genomförande.

## `never-change-rippling-freeze-or-auth.5af57760`

- en: Never change rippling, freeze or authorization flags just to clear a warning you do not understand. A successful TrustSet is a settings change, not a purchase or a safety endorsement.
- pt-BR: Nunca mude flags de rippling, freeze ou autorização só para limpar um aviso que você não entende. Um TrustSet bem-sucedido é uma mudança de configuração, não uma compra nem um endosso de segurança.
- es: Nunca cambies flags de rippling, congelación o autorización solo para quitar un aviso que no entiendes. Un TrustSet exitoso es un cambio de ajustes, no una compra ni un respaldo de seguridad.
- fr: Ne changez jamais les flags de rippling, de freeze ou d’autorisation seulement pour effacer un avertissement que vous ne comprenez pas. Un TrustSet réussi est un changement de réglages, pas un achat ni une approbation de sûreté.
- de: Ändere Flags für Rippling, Freeze oder Autorisierung niemals nur, um eine Warnung zu beseitigen, die du nicht verstehst. Ein erfolgreiches TrustSet ist eine Einstellungsänderung, kein Kauf und keine Sicherheitsempfehlung.
- ja: 理解していない警告を消すためだけに、リップリング（rippling）、フリーズ（freeze）、認可のフラグ（flags）を変えないでください。成功したTrustSetは設定の変更であり、購入でも安全の推奨でもありません。
- ko: 이해하지 못한 경고를 지우려고 리플링(rippling), 동결(freeze), 승인 플래그를 바꾸지 마세요. 성공한 TrustSet은 설정 변경이지, 구매나 안전 보증이 아닙니다.
- zh-CN: 绝不要只为消掉一个你不理解的警告，就去更改余额流转（rippling）、冻结（freeze）或授权标志。成功的 TrustSet 是一次设置变更，不是购买，也不是安全背书。
- hi: ऐसी चेतावनी हटाने के लिए जिसे आप नहीं समझते, रिपलिंग (rippling), फ़्रीज़ (freeze) या ऑथराइज़ेशन (authorization) फ़्लैग न बदलें। सफल TrustSet सेटिंग बदलाव है, खरीदारी या सुरक्षा समर्थन नहीं।
- ar: لا تغيّر أبداً أعلام التمرير (rippling) أو التجميد (freeze) أو التفويض (authorization) لمجرد إزالة تحذير لا تفهمه. TrustSet الناجح تغيير إعدادات، لا شراء ولا تزكية أمان.
- sv: Ändra aldrig rippling-, freeze- eller auktoriseringsflaggor bara för att rensa en varning du inte förstår. En lyckad TrustSet är en inställningsändring, inte ett köp eller ett säkerhetsgodkännande.

## `never-type-your-seed-into-a-random-w.9a621f43`

- en: Never type your seed into a random website.
- pt-BR: Nunca digite sua seed num site qualquer.
- es: Nunca escribas tu semilla en un sitio web cualquiera.
- fr: Ne tapez jamais votre seed dans un site au hasard.
- de: Gib deinen Seed niemals auf einer zufälligen Website ein.
- ja: 見知らぬウェブサイトに、シード（seed）を入力しないでください。
- ko: 아무 웹사이트에나 시드(seed)를 입력하지 마세요.
- zh-CN: 绝不要把你的种子（seed）输入到一个随便的网站上。
- hi: अपना सीड (seed) किसी भी बेतरतीब वेबसाइट में कभी टाइप न करें।
- ar: لا تكتب بذرتك (seed) في موقع عشوائي.
- sv: Skriv aldrig in din seed på en slumpmässig webbplats.

## `nftokenmint-sets-important-flags-tra.4a3171c3`

- en: NFTokenMint sets important flags. Transferable allows transfers between ordinary holders; without it, issuer-related transfers have special restrictions. Burnable gives the issuer or its authorized party burn authority; owners can burn their own NFTs. A mutable NFT can have its URI updated by the issuer or authorized minter through NFTokenModify. Do not assume every NFT’s metadata pointer is fixed.
- pt-BR: NFTokenMint define flags importantes. Transferable permite transferências entre detentores comuns; sem isso, transferências ligadas ao emissor têm restrições especiais. Burnable dá ao emissor ou à parte autorizada dele autoridade de burn; os donos podem fazer burn dos próprios NFTs. Um NFT mutável pode ter a URI atualizada pelo emissor ou pelo minter autorizado por meio de NFTokenModify. Não presuma que o ponteiro de metadados de todo NFT é fixo.
- es: NFTokenMint fija flags importantes. Transferable permite transferencias entre tenedores comunes; sin eso, las transferencias ligadas al emisor tienen restricciones especiales. Burnable le da al emisor o a su parte autorizada autoridad de quema; los propietarios pueden quemar sus propios NFT. Un NFT mutable puede tener su URI actualizada por el emisor o por el acuñador autorizado mediante NFTokenModify. No supongas que el puntero de metadatos de cada NFT está fijo.
- fr: NFTokenMint fixe des flags importants. Transferable permet les transferts entre détenteurs ordinaires ; sans lui, les transferts liés à l’émetteur ont des restrictions particulières. Burnable autorise l’émetteur ou la partie qu’il a autorisée à détruire le NFT ; les propriétaires peuvent détruire leurs propres NFT. Un NFT mutable peut voir son URI mise à jour par l’émetteur ou le minter autorisé, par NFTokenModify. Ne supposez pas que le pointeur de métadonnées de chaque NFT est fixe.
- de: NFTokenMint setzt wichtige Flags. Transferable erlaubt Übertragungen zwischen gewöhnlichen Inhabern; ohne dieses Flag haben Übertragungen im Zusammenhang mit dem Emittenten besondere Beschränkungen. Burnable gibt dem Emittenten oder seiner autorisierten Stelle die Burn-Befugnis; Eigentümer können ihre eigenen NFTs per Burn entfernen. Bei einem veränderbaren NFT kann der Emittent oder der autorisierte Minter die URI über NFTokenModify aktualisieren. Nimm nicht an, der Metadatenzeiger jedes NFT sei fest.
- ja: NFTokenMintは重要なフラグ（flags）を設定します。Transferableは、通常の保有者同士の移転を許可します。それがない場合、発行者に関係する移転には特別な制限があります。Burnableは、発行者またはその認可された相手にバーン（burn）の権限を与えます。所有者は自分のNFTをバーンできます。変更可能なNFTは、発行者または認可されたミンターがNFTokenModifyを通じてURIを更新できます。すべてのNFTのメタデータ参照が固定だと仮定しないでください。
- ko: NFTokenMint는 중요한 플래그(flags)를 설정합니다. Transferable은 일반 보유자 사이의 전송을 허용합니다. 이것이 없으면 발행자와 관련된 전송에 특별한 제한이 있습니다. Burnable은 발행자 또는 그 권한을 받은 쪽에 소각(burn) 권한을 줍니다. 소유자는 자신의 NFT를 소각할 수 있습니다. 변경 가능한 NFT는 발행자 또는 승인된 민터가 NFTokenModify로 URI를 업데이트할 수 있습니다. 모든 NFT의 메타데이터 포인터가 고정되어 있다고 가정하지 마세요.
- zh-CN: NFTokenMint 会设置重要的标志（flags）。Transferable 允许普通持有人之间转让；没有它时，与发行方相关的转让有特别限制。Burnable 把销毁（burn）权限给予发行方或其授权方；所有者可以销毁自己的 NFT。可变的 NFT 可以由发行方或经授权的铸造者通过 NFTokenModify 更新其 URI。不要假设每一枚 NFT 的元数据指针都是固定的。
- hi: NFTokenMint महत्वपूर्ण फ़्लैग (flags) सेट करता है। Transferable साधारण धारकों के बीच ट्रांसफ़र की अनुमति देता है; इसके बिना जारीकर्ता-संबंधी ट्रांसफ़र पर विशेष प्रतिबंध हैं। Burnable जारीकर्ता (issuer) या उसके अधिकृत पक्ष को बर्न (burn) अथॉरिटी देता है; मालिक अपने NFT बर्न कर सकते हैं। म्यूटेबल (mutable) NFT का URI जारीकर्ता या अधिकृत मिंटर NFTokenModify से अपडेट कर सकता है। यह न मानें कि हर NFT का मेटाडेटा पॉइंटर स्थिर है।
- ar: يضبط NFTokenMint أعلاماً (flags) مهمة. يسمح علم Transferable بالنقل بين الحائزين العاديين؛ ومن دونه تخضع التحويلات المرتبطة بالمُصدِر (issuer) لقيود خاصة. ويمنح علم Burnable المُصدِر أو الطرف المأذون له سلطة الحرق (burn)؛ كما يستطيع المالكون حرق رموز NFT التي يملكونها. ويمكن للمُصدِر أو الجهة المخوّلة بالسك تحديث URI الخاص برمز NFT قابل للتغيير عبر NFTokenModify. لا تفترض أن مؤشر البيانات الوصفية (metadata) لكل NFT ثابت.
- sv: NFTokenMint sätter viktiga flaggor. Transferable tillåter överföringar mellan vanliga innehavare; utan den har emittentrelaterade överföringar särskilda begränsningar. Burnable ger emittenten eller dess auktoriserade part burn-behörighet; ägare kan bränna sina egna NFT:er. En föränderlig NFT kan få sin URI uppdaterad av emittenten eller auktoriserad minter via NFTokenModify. Anta inte att varje NFT:s metadatapekare är fast.

## `nftokenmodify-authority-is-separate.989d0e2a`

- en: NFTokenModify authority is separate from ordinary ownership.
- pt-BR: A autoridade de NFTokenModify é separada da propriedade comum.
- es: La autoridad de NFTokenModify es aparte de la titularidad ordinaria.
- fr: L’autorité NFTokenModify est séparée de la propriété ordinaire.
- de: Die NFTokenModify-Befugnis ist vom gewöhnlichen Eigentum getrennt.
- ja: NFTokenModifyの権限は、通常の所有とは別です。
- ko: NFTokenModify 권한은 일반 소유권과 별개입니다.
- zh-CN: NFTokenModify 权限不同于普通的所有权。
- hi: NFTokenModify अथॉरिटी साधारण स्वामित्व से अलग है।
- ar: سلطة NFTokenModify منفصلة عن الملكية العادية.
- sv: NFTokenModify-behörighet är separat från vanligt ägande.

## `nfts-move-through-mint-offer-accept.c0ce1be3`

- en: NFTs move through mint, offer, accept, transfer, and burn transactions.
- pt-BR: NFTs passam por transações de mint, oferta, aceitação, transferência e burn.
- es: Los NFT se mueven con transacciones de acuñación, oferta, aceptación, transferencia y quema.
- fr: Les NFT passent par des transactions de mint, d’offre, d’acceptation, de transfert et de burn.
- de: NFTs bewegen sich durch Transaktionen für Mint, Offer, Annahme, Übertragung und Burn.
- ja: NFTは、ミント、オファー、承諾、移転、バーン（burn）のトランザクションを通じて動きます。
- ko: NFT는 민팅, 오퍼, 수락, 전송, 소각(burn) 트랜잭션을 통해 움직입니다.
- zh-CN: NFT 经由铸造（mint）、挂单（offer）、接受、转让和销毁（burn）这些交易移动。
- hi: NFT मिंट (mint), ऑफ़र (offer), स्वीकार, ट्रांसफ़र और बर्न (burn) लेनदेन से चलते हैं।
- ar: تتحرك رموز NFT عبر معاملات السك (mint) والعرض (offer) والقبول والنقل والحرق (burn).
- sv: NFT:er rör sig genom mint-, erbjudande-, accept-, överförings- och burn-transaktioner.

## `no-freeze-permanently-gives-up-indiv.bc752856`

- en: No Freeze permanently gives up individual and deep-freeze authority and the ability to clear a global freeze; it is not a general promise that no restriction can ever exist. Blackholing aims to remove usable signing authority. Neither label proves fair distribution, liquidity, backing or safe application code. Inspect actual account settings and every signing route rather than relying on a badge.
- pt-BR: No Freeze abre mão de forma permanente da autoridade de individual freeze e de deep freeze e da capacidade de limpar um global freeze; não é uma promessa geral de que nenhuma restrição possa existir. Blackholing busca remover a autoridade de assinatura utilizável. Nenhum dos dois rótulos prova distribuição justa, liquidez, lastro ou código seguro do aplicativo. Inspecione as configurações reais da conta e cada caminho de assinatura, em vez de confiar num selo.
- es: Activar No Freeze implica renunciar de forma permanente a la autoridad de congelación individual y de deep freeze, y a la capacidad de levantar una congelación global; no es una promesa general de que nunca pueda existir una restricción. El blackholing busca quitar la autoridad de firma utilizable. Ninguna de las dos etiquetas demuestra distribución justa, liquidez, respaldo ni código de aplicación seguro. Inspecciona los ajustes reales de la cuenta y cada vía de firma en lugar de confiar en una insignia.
- fr: No Freeze abandonne de façon permanente l’autorité de freeze individuel et de deep freeze, ainsi que la capacité d’effacer un global freeze ; ce n’est pas une promesse générale qu’aucune restriction ne pourra jamais exister. Le blackholing vise à retirer l’autorité de signature utilisable. Aucune de ces étiquettes ne prouve une distribution équitable, la liquidité, la couverture ou un code d’application sûr. Inspectez les réglages réels du compte et chaque voie de signature, au lieu de vous fier à un badge.
- de: No Freeze gibt dauerhaft die Befugnis für Individual Freeze und Deep Freeze auf sowie die Fähigkeit, einen Global Freeze aufzuheben; es ist kein allgemeines Versprechen, dass niemals eine Beschränkung existieren kann. Blackholing zielt darauf ab, nutzbare Signierbefugnis zu entfernen. Keines der beiden Etiketten beweist faire Verteilung, Liquidität, Deckung oder sicheren Anwendungscode. Prüfe die tatsächlichen Kontoeinstellungen und jeden Signierweg, statt dich auf ein Abzeichen zu verlassen.
- ja: No Freezeは、個別フリーズとディープフリーズの権限、およびグローバルフリーズを解除する能力を永久に手放します。どんな制限も決して存在し得ないという一般的な約束ではありません。ブラックホール化（blackholing）は、使える署名権限を取り除くことを目指します。どちらのラベルも、公正な配布、流動性、裏付け、安全なアプリケーションコードを証明しません。バッジに頼らず、実際のアカウント設定とすべての署名経路を調べてください。
- ko: No Freeze는 개별 동결(individual freeze) 권한과 딥 프리즈(deep freeze) 권한, 그리고 글로벌 프리즈(global freeze)를 해제할 능력을 영구히 포기합니다. 어떤 제한도 영원히 있을 수 없다는 일반 약속은 아닙니다. 블랙홀화(blackholing)는 사용할 수 있는 서명 권한을 제거하려는 것입니다. 어느 이름표도 공정한 배포, 유동성, 담보, 안전한 애플리케이션 코드를 증명하지 않습니다. 배지에 의존하지 말고 실제 계정 설정과 모든 서명 경로를 살펴보세요.
- zh-CN: No Freeze 永久放弃单项冻结（individual freeze）和深度冻结（deep freeze）的权限，以及清除全局冻结（global freeze）的能力；它不是一项“以后任何限制都不可能存在”的笼统承诺。黑洞化（blackholing）旨在移除可用的签名权限。这两个标签都不能证明分配公平、有流动性、有资产支撑或应用代码安全。请检查实际的账户设置和每一条签名途径，而不要依赖一枚徽章。
- hi: No Freeze व्यक्तिगत और डीप-फ़्रीज़ (deep freeze) अथॉरिटी तथा ग्लोबल फ़्रीज़ (global freeze) हटाने की क्षमता स्थायी रूप से छोड़ देता है; यह सामान्य वादा नहीं कि कोई प्रतिबंध कभी नहीं हो सकता। ब्लैकहोलिंग (blackholing) का लक्ष्य उपयोगी साइनिंग अथॉरिटी (signing authority) हटाना है। कोई भी लेबल निष्पक्ष वितरण, तरलता, वित्तीय आधार (backing) या सुरक्षित ऐप्लिकेशन कोड साबित नहीं करता। बैज पर भरोसा करने के बजाय वास्तविक खाता सेटिंग और हर साइनिंग (signing) मार्ग जाँचें।
- ar: يتخلى No Freeze بشكل دائم عن سلطة التجميد الفردي والعميق (freeze) وعن القدرة على إلغاء تجميد عام؛ وهو ليس وعداً عاماً بأنه لا يمكن أن يوجد أي قيد أبداً. يهدف الثقب الأسود (blackholing) إلى إزالة سلطة التوقيع (signing) القابلة للاستخدام. لا تثبت أي من التسميتين توزيعاً عادلاً أو سيولة أو تغطية أو سلامة الشيفرة البرمجية للتطبيق. افحص إعدادات الحساب الفعلية وكل مسار توقيع بدل الاعتماد على شارة.
- sv: No Freeze ger permanent upp individuell och deep-freeze-behörighet och förmågan att rensa en global freeze; det är inte ett allmänt löfte att ingen begränsning någonsin kan finnas. Blackholing syftar till att ta bort användbar signeringsbehörighet. Ingen av etiketterna bevisar rättvis fördelning, likviditet, täckning eller säker applikationskod. Granska faktiska kontoinställningar och varje signeringsväg i stället för att lita på ett märke.

## `no-the-regular-key-remains-a-signing.03e57ab8`

- en: No. The regular key remains a signing route with broad powers. Inspect its presence and the signer list, then document which actions remain possible. Public evidence of account configuration cannot prove how securely somebody stores a secret or whether a private key is truly unknown.
- pt-BR: Não. A regular key continua sendo um caminho de assinatura com poderes amplos. Inspecione a presença dela e a signer list, depois documente quais ações ainda são possíveis. Evidência pública da configuração da conta não pode provar com que segurança alguém guarda um segredo, nem se uma chave privada é de fato desconhecida.
- es: No. La clave regular sigue siendo una vía de firma con poderes amplios. Inspecciona su presencia y la lista de firmantes, y documenta qué acciones siguen siendo posibles. La evidencia pública de la configuración de la cuenta no puede probar con qué seguridad alguien guarda un secreto, ni si una clave privada es de verdad desconocida.
- fr: Non. La regular key reste une voie de signature avec de larges pouvoirs. Inspectez sa présence et la signer list, puis documentez quelles actions restent possibles. Une preuve publique de la configuration du compte ne peut pas prouver avec quelle sûreté quelqu’un conserve un secret, ni si une clé privée est vraiment inconnue.
- de: Nein. Der Regular Key bleibt ein Signierweg mit weitreichenden Befugnissen. Prüfe sein Vorhandensein und die Signer List und dokumentiere dann, welche Aktionen möglich bleiben. Öffentliche Nachweise zur Kontokonfiguration können nicht beweisen, wie sicher jemand ein Geheimnis aufbewahrt oder ob ein Private Key wirklich unbekannt ist.
- ja: いいえ。レギュラーキー（regular key）は、広い権限を持つ署名経路のままです。その存在と署名者リスト（signer list）を調べ、どの操作がまだ可能かを記録してください。アカウント構成の公開証拠は、誰かが秘密をどれだけ安全に保管しているか、秘密鍵が本当に未知かを証明できません。
- ko: 아니요. 레귤러 키(regular key)는 넓은 권한을 가진 서명 경로로 남아 있습니다. 그것의 존재와 서명자 목록(signer list)을 살펴본 다음, 아직 가능한 동작을 문서화하세요. 계정 구성의 공개 증거는 누군가 비밀을 얼마나 안전하게 보관하는지, 또는 개인 키가 정말로 알려지지 않았는지를 증명하지 못합니다.
- zh-CN: 否。常规密钥（regular key）仍然是一条权限宽泛的签名途径。检查它是否存在，以及签名者列表（signer list），然后记下哪些动作仍然可能。账户配置的公开证据，不能证明某人把秘密保管得多安全，也不能证明一把私钥是否真的无人知晓。
- hi: नहीं। रेगुलर की (regular key) व्यापक अधिकारों वाला साइनिंग (signing) मार्ग बनी रहती है। उसकी उपस्थिति और साइनर लिस्ट (signer list) जाँचें, फिर लिखें कि कौन सी कार्रवाइयाँ संभव रहती हैं। खाता कॉन्फ़िगरेशन का सार्वजनिक साक्ष्य यह साबित नहीं कर सकता कि कोई सीक्रेट (secret) कितनी सुरक्षित रखता है या प्राइवेट की (private key) सच में अज्ञात है या नहीं।
- ar: لا. يبقى المفتاح العادي (regular key) مسار توقيع (signing) بصلاحيات واسعة. افحص وجوده وقائمة الموقّعين (signer list)، ثم وثّق الإجراءات التي تبقى ممكنة. دليل عام على إعداد الحساب لا يستطيع إثبات مدى أمان تخزين شخص لسر، أو ما إذا كان مفتاح خاص (private key) مجهولاً حقاً.
- sv: Nej. Regular key förblir en signeringsväg med breda befogenheter. Granska dess närvaro och signer list, dokumentera sedan vilka åtgärder som fortfarande är möjliga. Publika bevis på kontokonfiguration kan inte bevisa hur säkert någon lagrar en hemlighet eller om en privat nyckel verkligen är okänd.

## `no-trustline-exists.e4056ea4`

- en: No trustline exists.
- pt-BR: Não existe trustline.
- es: No existe una línea de confianza.
- fr: Aucune trustline n’existe.
- de: Es besteht keine Trustline.
- ja: トラストライン（trust line）はありません。
- ko: 트러스트 라인이 없습니다.
- zh-CN: 不存在信任线（trust line）。
- hi: कोई ट्रस्टलाइन (trustline) मौजूद नहीं।
- ar: لا يوجد خط ثقة (trust line).
- sv: Ingen trustline finns.

## `no-trustline-needed.3867ff13`

- en: No trustline needed
- pt-BR: Trustline não é necessária
- es: No se necesita línea de confianza
- fr: Aucune trustline nécessaire
- de: Keine Trustline nötig
- ja: トラストライン（trust line）は不要
- ko: 트러스트 라인 불필요
- zh-CN: 不需要信任线（trust line）
- hi: ट्रस्टलाइन (trustline) की ज़रूरत नहीं
- ar: لا يلزم خط ثقة (trust line)
- sv: Ingen trustline behövs

## `official-permission-delegation-guida.680580b1`

- en: Official permission delegation guidance and current warnings
- pt-BR: Orientação oficial de delegação de permissão e avisos atuais
- es: Guía oficial de delegación de permisos y avisos actuales
- fr: Guide officiel de délégation de permissions et avertissements actuels
- de: Offizieller Leitfaden zur Berechtigungsdelegation und aktuelle Warnungen
- ja: 公式の権限委任の案内と、現行の警告
- ko: 공식 권한 위임 안내와 현재 경고
- zh-CN: 官方的权限委托指南和当前警告
- hi: आधिकारिक अनुमति डेलिगेशन (delegation) मार्गदर्शन और वर्तमान चेतावनियाँ
- ar: إرشادات تفويض الصلاحيات الرسمية والتحذيرات الحالية
- sv: Officiell vägledning om behörighetsdelegering och aktuella varningar

## `on-a-read-only-explorer-select-the-i.cdb893fe`

- en: On a read-only explorer, select the intended network and search the full NFTokenID. Locate the current owner, issuer, taxon, flags and URI. Decode flags using the linked transaction reference if the explorer does not explain them. Record the observation time and ledger if available. Treat remote metadata links as untrusted content; do not sign a request to reveal a picture.
- pt-BR: Num explorer somente leitura, selecione a rede pretendida e busque o NFTokenID completo. Localize o dono atual, o emissor, o taxon, as flags e a URI. Decodifique as flags pela referência de transação indicada se o explorer não as explicar. Registre o horário da observação e o ledger, se estiverem disponíveis. Trate links remotos de metadados como conteúdo não confiável; não assine um pedido para revelar uma imagem.
- es: En un explorador de solo lectura, selecciona la red prevista y busca el NFTokenID completo. Localiza el propietario actual, el emisor, el taxon, los flags y la URI. Decodifica los flags con la referencia de transacción enlazada si el explorador no los explica. Anota la hora de observación y el ledger si están disponibles. Trata los enlaces remotos de metadatos como contenido no confiable; no firmes una solicitud para revelar una imagen.
- fr: Sur un explorateur en lecture seule, sélectionnez le réseau prévu et recherchez le NFTokenID complet. Trouvez le propriétaire actuel, l’émetteur, le taxon, les flags et l’URI. Décodez les flags avec la référence de transaction liée si l’explorateur ne les explique pas. Notez l’heure d’observation et le registre, s’ils sont disponibles. Traitez les liens de métadonnées distants comme un contenu non fiable ; ne signez pas une demande pour révéler une image.
- de: Wähl in einem nur lesbaren Explorer das beabsichtigte Netzwerk und such die vollständige NFTokenID. Such den aktuellen Eigentümer, den Emittenten, das Taxon, die Flags und die URI. Decodiere Flags mit der verlinkten Transaktionsreferenz, wenn der Explorer sie nicht erklärt. Notiere den Beobachtungszeitpunkt und das Ledger, falls verfügbar. Behandle externe Metadatenlinks als nicht vertrauenswürdigen Inhalt; signiere keine Anfrage, um ein Bild anzuzeigen.
- ja: 読み取り専用のエクスプローラーで、意図したネットワークを選び、完全なNFTokenIDを検索してください。現在の所有者、発行者、taxon、フラグ（flags）、URIを見つけてください。エクスプローラーが説明しないなら、リンクされたトランザクション参照を使ってフラグを読み解いてください。観察時刻と、分かればレジャーを記録します。遠隔のメタデータリンクは、信頼できない内容として扱ってください。絵を見るためにリクエストへ署名しないでください。
- ko: 읽기 전용 탐색기에서 의도한 네트워크를 고르고 NFTokenID 전체를 검색하세요. 현재 소유자, 발행자, 택손(taxon), 플래그(flags), URI를 찾으세요. 탐색기가 설명하지 않으면 연결된 트랜잭션 참고로 플래그를 해석하세요. 가능하면 관찰 시각과 원장을 적으세요. 원격 메타데이터 링크는 신뢰할 수 없는 콘텐츠로 보세요. 그림을 보여 달라는 요청에 서명하지 마세요.
- zh-CN: 在只读账本浏览器（explorer）上，选择目标网络并搜索完整的 NFTokenID。找到当前所有者、发行方、分类码（taxon）、标志（flags）和 URI。如果浏览器没有解释标志，就用所链接的交易参考来解码。如果有观察时间和账本，请记下来。把远程元数据链接当作不可信的内容；不要为了显示一张图片而去签署请求。
- hi: केवल-पढ़ने वाले एक्सप्लोरर पर इच्छित नेटवर्क चुनें और पूरा NFTokenID खोजें। वर्तमान मालिक, जारीकर्ता (issuer), टैक्सन (taxon), फ़्लैग (flags) और URI ढूँढें। यदि एक्सप्लोरर फ़्लैग न समझाए तो जुड़े लेनदेन संदर्भ से उन्हें पढ़ें। यदि उपलब्ध हो तो अवलोकन समय और लेजर लिखें। दूर के मेटाडेटा लिंक को अविश्वसनीय सामग्री मानें; चित्र दिखाने के लिए अनुरोध साइन न करें।
- ar: في مستكشف للقراءة فقط، اختر الشبكة المقصودة وابحث عن NFTokenID كاملاً. حدّد المالك الحالي والمُصدِر (issuer) والتصنيف (taxon) والأعلام (flags) وURI. فك الأعلام باستخدام مرجع المعاملة المرتبط إذا لم يشرحها المستكشف. سجّل وقت الملاحظة والسجل إن توفرا. عامل روابط البيانات الوصفية (metadata) البعيدة كمحتوى غير موثوق؛ ولا توقّع (signing) طلباً لكشف صورة.
- sv: På en skrivskyddad explorer, välj det avsedda nätverket och sök hela NFTokenID. Hitta aktuell ägare, emittent, taxon, flaggor och URI. Avkoda flaggor med den länkade transaktionsreferensen om explorern inte förklarar dem. Anteckna observationstid och ledger om det finns. Behandla fjärrlänkar till metadata som opålitligt innehåll; signera inte en begäran för att visa en bild.

## `our-fictional-neighborhood-club-want.30fb4b14`

- en: Our fictional neighborhood club wants members to reserve workshop seats with credits. Carry this same project through the course. Labels such as Issuer A are paper labels, not usable addresses. The point is to find missing decisions before anyone creates an asset.
- pt-BR: Nosso clube de bairro fictício quer que os membros reservem vagas de oficina com créditos. Leve este mesmo projeto pelo curso. Rótulos como Issuer A são rótulos de papel, não endereços utilizáveis. O ponto é achar decisões que faltam antes de alguém criar um ativo.
- es: Nuestro club ficticio del barrio quiere que los miembros reserven asientos de taller con créditos. Lleva este mismo proyecto a lo largo del curso. Etiquetas como Issuer A son etiquetas de papel, no direcciones utilizables. El punto es encontrar decisiones faltantes antes de que alguien cree un activo.
- fr: Notre club de quartier fictif veut que les membres réservent des places d’atelier avec des crédits. Portez ce même projet à travers le cours. Des étiquettes comme Issuer A sont des étiquettes de papier, pas des adresses utilisables. Le but est de trouver les décisions manquantes avant que quelqu’un crée un actif.
- de: Unser fiktiver Nachbarschaftsclub will, dass Mitglieder Workshop-Plätze mit Credits reservieren. Trag dasselbe Projekt durch den Kurs. Bezeichnungen wie Issuer A sind Papierbezeichnungen, keine nutzbaren Adressen. Es geht darum, fehlende Entscheidungen zu finden, bevor irgendjemand ein Asset erstellt.
- ja: 架空の近所のクラブは、メンバーがクレジットでワークショップの席を予約できるようにしたいと考えています。この同じプロジェクトをコース全体で使ってください。Issuer Aのようなラベルは紙のラベルであり、使えるアドレスではありません。要点は、誰かが資産を作る前に、欠けている判断を見つけることです。
- ko: 가상의 동네 클럽은 회원이 크레딧으로 워크숍 좌석을 예약하길 원합니다. 이 같은 프로젝트를 과정 내내 이어 가세요. Issuer A 같은 이름표는 종이 위의 이름이지 쓸 수 있는 주소가 아닙니다. 요점은 누군가 자산을 만들기 전에 빠진 결정을 찾는 것입니다.
- zh-CN: 我们这家虚构的邻里俱乐部希望成员用积分预订工坊席位。整个课程都带着这同一个项目。Issuer A 这类标签是纸面上的标签，不是可用的地址。要点是在任何人创建资产之前，找出还没做出的决定。
- hi: हमारा काल्पनिक मोहल्ला क्लब चाहता है कि सदस्य क्रेडिट से वर्कशॉप सीटें आरक्षित करें। इसी प्रोजेक्ट को पूरे पाठ्यक्रम में ले चलें। Issuer A जैसे लेबल कागज़ी लेबल हैं, उपयोग योग्य पते नहीं। उद्देश्य यह है कि कोई परिसंपत्ति बनाए उससे पहले छूटे निर्णय मिलें।
- ar: يريد نادي الحي الخيالي أن يحجز الأعضاء مقاعد الورشة بالأرصدة. احمل هذا المشروع نفسه عبر الدورة. تسميات مثل Issuer A تسميات ورقية، وليست عناوين قابلة للاستخدام. المقصود إيجاد القرارات الناقصة قبل أن ينشئ أي شخص أصلاً.
- sv: Vår fiktiva grannskapsklubb vill att medlemmar reserverar verkstadsplatser med krediter. Ta med samma projekt genom kursen. Etiketter som Issuer A är pappersetiketter, inte användbara adresser. Poängen är att hitta saknade beslut innan någon skapar en tillgång.

## `owned-trustlines.fa5a4cf5`

- en: Owned trustlines
- pt-BR: Trustlines possuídas
- es: Líneas de confianza en propiedad
- fr: Trustlines détenues
- de: Eigene Trustlines
- ja: 所有トラストライン（trust line）
- ko: 소유한 트러스트 라인
- zh-CN: 自有的信任线（trust line）
- hi: स्वामित्व वाली ट्रस्टलाइन (trustlines)
- ar: خطوط ثقة مملوكة (trust line)
- sv: Ägda trustlines

## `ownership-alone-is-not-editing-permi.008cb31b`

- en: Ownership alone is not editing permission. For a mutable NFT, NFTokenModify is limited to the issuer or authorized minter; network amendment and wallet support also matter.
- pt-BR: A propriedade, sozinha, não é permissão de edição. Num NFT mutável, NFTokenModify fica limitado ao emissor ou ao minter autorizado; o amendment da rede e o suporte da carteira também importam.
- es: La titularidad por sí sola no es permiso de edición. En un NFT mutable, NFTokenModify se limita al emisor o al acuñador autorizado; también importan la enmienda de la red y el soporte de la billetera.
- fr: La propriété seule n’est pas une permission de modification. Pour un NFT mutable, NFTokenModify est limité à l’émetteur ou au minter autorisé ; l’amendment du réseau et le support du portefeuille comptent aussi.
- de: Eigentum allein ist keine Bearbeitungsberechtigung. Bei einem veränderbaren NFT ist NFTokenModify auf den Emittenten oder den autorisierten Minter beschränkt; Amendment des Netzwerks und Wallet-Unterstützung zählen ebenfalls.
- ja: 所有だけでは、編集の許可になりません。変更可能なNFTでは、NFTokenModifyは発行者または認可されたミンターに限られます。ネットワークのamendmentとウォレットの対応も関係します。
- ko: 소유만으로 편집 권한이 생기지는 않습니다. 변경 가능한 NFT에서 NFTokenModify는 발행자 또는 승인된 민터로 제한됩니다. 네트워크 아멘드먼트와 지갑 지원도 중요합니다.
- zh-CN: 所有权本身不是编辑权限。对于可变的 NFT，NFTokenModify 仅限于发行方或经授权的铸造者；网络修正案（amendment）和钱包支持也有关系。
- hi: स्वामित्व अकेले संपादन की अनुमति नहीं है। म्यूटेबल (mutable) NFT के लिए NFTokenModify जारीकर्ता (issuer) या अधिकृत मिंटर तक सीमित है; नेटवर्क संशोधन और वॉलेट समर्थन भी मायने रखते हैं।
- ar: الملكية وحدها ليست إذن تحرير. لـ NFT القابل للتغيير، يقتصر NFTokenModify على المُصدِر (issuer) أو الساك المأذون؛ ويهم أيضاً تعديل الشبكة (amendment) ودعم المحفظة.
- sv: Ägande ensamt är inte redigeringsbehörighet. För en föränderlig NFT är NFTokenModify begränsad till emittenten eller auktoriserad minter; nätverkets amendment och plånboksstöd spelar också roll.

## `payment-trustline-offer-nft-offer-or.5e4d07c6`

- en: Payment, trustline, offer, NFT offer, or account setting?
- pt-BR: Pagamento, trustline, oferta, oferta de NFT ou configuração de conta?
- es: ¿Payment, línea de confianza, oferta, oferta de NFT o ajuste de cuenta?
- fr: Payment, trustline, offre, offre NFT ou réglage de compte ?
- de: Payment, Trustline, Offer, NFT-Offer oder Kontoeinstellung?
- ja: Payment、トラストライン（trust line）、オファー、NFTオファー、それともアカウント設定？
- ko: Payment, 트러스트 라인, 오퍼, NFT 오퍼, 또는 계정 설정인가요?
- zh-CN: 是 Payment、信任线（trust line）、挂单（offer）、NFT 挂单，还是账户设置？
- hi: Payment, ट्रस्टलाइन (trustline), ऑफ़र (offer), NFT ऑफ़र, या खाता सेटिंग?
- ar: هل هي Payment، أم خط ثقة (trust line)، أم عرض (offer)، أم عرض NFT، أم إعداد حساب؟
- sv: Payment, trustline, erbjudande, NFT-erbjudande eller kontoinställning?

## `phishing-and-fake-connection-flows.27a92c45`

- en: Phishing and fake connection flows
- pt-BR: Phishing e fluxos falsos de conexão
- es: Suplantación y flujos de conexión falsos
- fr: Phishing et faux parcours de connexion
- de: Phishing und gefälschte Verbindungsabläufe
- ja: フィッシングと、偽の接続の流れ
- ko: 피싱과 가짜 연결 흐름
- zh-CN: 钓鱼和虚假的连接流程
- hi: फ़िशिंग और नकली कनेक्शन प्रवाह
- ar: التصيّد (phishing) ومسارات الاتصال المزيفة
- sv: Phishing och falska anslutningsflöden

## `plan-for-reserves-and-removal.05cef868`

- en: Plan for reserves and removal
- pt-BR: Planeje reservas e remoção
- es: Planea las reservas y la eliminación
- fr: Prévoyez les réserves et le retrait
- de: Plane Reserven und Entfernung
- ja: リザーブ（reserve）と除去を計画する
- ko: 준비금과 제거를 계획하세요
- zh-CN: 为准备金（reserve）和移除做计划
- hi: रिज़र्व (reserve) और हटाने की योजना बनाएँ
- ar: خطّط للاحتياطيات (reserve) والإزالة
- sv: Planera för reserver och borttagning

## `plan-reserve-inspection-separately-f.62e08c92`

- en: Plan reserve inspection separately from the token quantity. Obtain the network current base/incremental reserves and the account relevant owner objects when implementing a real tool. Do not multiply every visible token balance by one fixed XRP charge: trust-line and other object rules have exceptions.
- pt-BR: Planeje a inspeção da reserva separada da quantidade de tokens. Obtenha as reservas base/incremental atuais da rede e os objetos de dono relevantes da conta quando for implementar uma ferramenta real. Não multiplique cada saldo visível de token por uma cobrança fixa de XRP: trust line e outros objetos têm exceções nas regras.
- es: Planea la inspección de la reserva aparte de la cantidad de tokens. Obtén las reservas base e incrementales actuales de la red y los objetos de propietario relevantes de la cuenta cuando implementes una herramienta real. No multipliques cada saldo visible de token por un cargo fijo de XRP: las reglas de las líneas de confianza y de otros objetos tienen excepciones.
- fr: Planifiez l’inspection de la réserve séparément de la quantité de jetons. Obtenez les réserves de base et incrémentales actuelles du réseau, et les objets de propriétaire pertinents du compte, lorsque vous mettez en œuvre un vrai outil. Ne multipliez pas chaque solde de jeton visible par un coût XRP fixe : les règles des trust lines et des autres objets ont des exceptions.
- de: Plane die Reserveprüfung getrennt von der Token-Menge. Hol die aktuellen Basis- und Zusatzreserven des Netzwerks und die relevanten Owner-Objekte des Kontos, wenn du ein echtes Werkzeug umsetzt. Multipliziere nicht jeden sichtbaren Token-Saldo mit einer festen XRP-Belastung: Trust Lines und andere Objektregeln haben Ausnahmen.
- ja: トークン数量とは別に、リザーブ（reserve）の点検を計画してください。実際の道具を実装するときは、ネットワークの現在の基本リザーブと増分リザーブ、およびアカウントに関係する所有者オブジェクトを取得してください。見えるトークン残高のすべてに、固定のXRP料金を掛けないでください。トラストライン（trust line）や他のオブジェクトの規則には例外があります。
- ko: 준비금 점검은 토큰 수량과 따로 계획하세요. 실제 도구를 구현할 때는 네트워크의 현재 기본/증분 준비금과 계정에 관련된 소유 오브젝트를 구하세요. 보이는 토큰 잔액마다 고정된 XRP 비용을 곱하지 마세요. 트러스트 라인과 다른 오브젝트 규칙에는 예외가 있습니다.
- zh-CN: 把准备金（reserve）检查和代币数量分开计划。在实现真正的工具时，取得该网络当前的基础/增量准备金，以及该账户相关的所有者对象。不要把每一个可见的代币余额都乘上一个固定的 XRP 收费：信任线（trust line）和其他对象的规则有例外。
- hi: टोकन मात्रा से अलग रिज़र्व (reserve) जाँच की योजना बनाएँ। वास्तविक उपकरण लागू करते समय नेटवर्क के वर्तमान आधार/वृद्धिशील रिज़र्व और खाते की संबंधित ओनर वस्तुएँ प्राप्त करें। हर दिखते टोकन बैलेंस को एक स्थिर XRP शुल्क से गुणा न करें: ट्रस्ट-लाइन (trust line) और अन्य वस्तु नियमों में अपवाद हैं।
- ar: خطّط لفحص الاحتياطي (reserve) بشكل منفصل عن كمية الرمز. احصل على احتياطي الشبكة الأساسي والتزايدي الحالي وعناصر المالك ذات الصلة بالحساب عند تنفيذ أداة حقيقية. لا تضرب كل رصيد رمز ظاهر برسم XRP ثابت واحد: لقواعد خط الثقة (trust line) والعناصر الأخرى استثناءات.
- sv: Planera reservgranskning separat från tokenmängden. Hämta nätverkets aktuella bas-/stegvisa reserver och kontots relevanta ägarobjekt när du implementerar ett verkligt verktyg. Multiplicera inte varje synligt tokensaldo med ett fast XRP-belopp: regler för trust lines och andra objekt har undantag.

## `prove-mismatched-payments-cannot-unl.c94250d1`

- en: Prove mismatched payments cannot unlock access, duplicates cannot double-credit, expiry and network outages recover, and records survive restart. Review the exact release diff, account authority and fee disclosures; rehearse backup/restore and rollback; assign support and monitoring. One happy-path payment is not full acceptance.
- pt-BR: Prove que pagamentos divergentes não liberam acesso, que duplicatas não geram crédito em dobro, que a recuperação após expiração e queda de rede funciona e que os registros sobrevivem a uma reinicialização. Revise o diff exato do lançamento, a autoridade da conta e as informações divulgadas sobre taxas; ensaie backup/restauração e rollback; atribua responsáveis pelo suporte e pelo monitoramento. Um pagamento bem-sucedido no cenário ideal não basta para a aceitação completa.
- es: Demuestra que los pagos que no coinciden no pueden abrir el acceso, que los duplicados no pueden acreditar dos veces, que el vencimiento y las caídas de red se recuperan, y que los registros sobreviven a un reinicio. Revisa la diferencia exacta de la publicación, la autoridad de la cuenta y la divulgación de costos; ensaya copia de seguridad, restauración y rollback; asigna soporte y monitoreo. Un pago exitoso en un caso sin fallos no basta para la aceptación completa.
- fr: Prouvez que des paiements qui ne correspondent pas ne peuvent pas débloquer l’accès, que les doublons ne peuvent pas créditer deux fois, que la reprise est possible après une expiration ou une panne de réseau, et que les enregistrements survivent au redémarrage. Examinez le diff exact de publication, l’autorité du compte et les divulgations de frais ; répétez la sauvegarde, la restauration et le retour arrière ; assignez l’assistance et la surveillance. Un paiement de parcours nominal ne vaut pas une acceptation complète.
- de: Weise nach, dass nicht passende Zahlungen keinen Zugang freischalten, Duplikate nicht zu doppelten Gutschriften führen, sich der Ablauf nach einem Fristablauf oder Netzwerkausfall wieder aufnehmen lässt und Datensätze einen Neustart überstehen. Prüfe die genauen Änderungen der Veröffentlichung, die Kontobefugnisse und die Gebührenoffenlegung; übe Sicherung, Wiederherstellung und Rollback; lege Verantwortliche für Support und Überwachung fest. Eine einzelne erfolgreiche Zahlung im Normalfall reicht nicht für eine vollständige Abnahme.
- ja: 一致しない支払いはアクセスを開けず、重複は二重に付与できず、期限切れとネットワーク障害は復旧し、記録は再起動を生き延びることを示してください。正確な公開差分、アカウント権限、手数料の開示を確認し、バックアップと復元、ロールバックをリハーサルし、サポートと監視を割り当ててください。順調な経路の支払い1回は、完全な受け入れではありません。
- ko: 맞지 않는 지급은 접근을 열 수 없고, 중복은 두 번 적립될 수 없으며, 만료와 네트워크 장애는 복구되고, 기록은 재시작 뒤에도 남는다는 것을 증명하세요. 정확한 출시 diff, 계정 권한, 수수료 공시를 검토하세요. 백업/복원과 롤백을 연습하세요. 지원과 모니터링을 지정하세요. 정상 경로 지급 하나가 전체 승인은 아닙니다.
- zh-CN: 证明不匹配的支付不能解锁访问，重复项不能重复入账，过期和网络中断可以恢复，并且记录能在重启后保留。审阅确切的发布差异、账户权限和费用披露；演练备份/恢复和回滚（rollback）；指定支持和监控。一次顺利路径上的付款并不是完整验收。
- hi: साबित करें कि बेमेल भुगतान पहुँच नहीं खोल सकते, डुप्लिकेट दोहरा क्रेडिट नहीं दे सकते, समाप्ति और नेटवर्क रुकावट से उबरा जा सकता है, और रिकॉर्ड रीस्टार्ट के बाद बचते हैं। सटीक रिलीज़ अंतर, खाता अथॉरिटी और फ़ीस खुलासा देखें; बैकअप/रिस्टोर और रोलबैक (rollback) का अभ्यास करें; सहायता और निगरानी तय करें। एक सफल-पथ भुगतान पूरी स्वीकृति नहीं है।
- ar: أثبت أن المدفوعات غير المطابقة لا تتيح الوصول، وأن تكرار الطلبات لا يضيف الرصيد مرتين، وأن النظام يتعافى من انتهاء الصلاحية وانقطاع الشبكة، وأن السجلات تبقى محفوظة بعد إعادة التشغيل. راجع التغييرات الدقيقة في الإصدار وسلطة الحساب والإفصاح عن الرسوم؛ وتدرّب على النسخ الاحتياطي والاستعادة والتراجع (rollback)؛ وحدّد المسؤولين عن الدعم والمراقبة. نجاح دفعة واحدة في المسار المعتاد لا يعني اجتياز اختبارات القبول كاملة.
- sv: Bevisa att felmatchade betalningar inte kan låsa upp åtkomst, att dubbletter inte kan kreditera två gånger, att utgång och nätverksavbrott återhämtar sig, och att poster överlever omstart. Granska den exakta release-diffen, kontobehörighet och avgiftsredovisning; öva säkerhetskopiering/återställning och rollback; tilldela support och övervakning. En betalning på den lyckade huvudvägen är inte full acceptans.

## `quorum.fdaafe2d`

- en: Quorum
- pt-BR: Quórum
- es: Quórum
- fr: (same as English)
- de: (same as English)
- ja: クォーラム（quorum）
- ko: 서명 가중치 충족 기준(quorum)
- zh-CN: 签名权重门槛（quorum）
- hi: कोरम (quorum)
- ar: نصاب (quorum)
- sv: (same as English)

## `read-balance-limit-issuer-controls-a.88aa5ddc`

- en: {s1} Read balance, limit, issuer controls and reserve implications without confusing a settings change with receiving money.
- pt-BR: {s1} Leia saldo, limite, controles do emissor e efeitos na reserva sem confundir uma mudança de configuração com recebimento de dinheiro.
- es: {s1} Lee saldo, límite, controles del emisor e implicaciones de reserva sin confundir un cambio de ajustes con recibir dinero.
- fr: {s1} Lisez le solde, la limite, les contrôles de l’émetteur et les conséquences pour la réserve, sans confondre un changement de réglages avec la réception d’argent.
- de: {s1} Lies Saldo, Limit, Emittentenkontrollen und Folgen für die Reserve, ohne eine Einstellungsänderung mit dem Empfang von Geld zu verwechseln.
- ja: {s1} 設定の変更を、お金を受け取ることと混同せずに、残高、上限、発行者の制御、リザーブ（reserve）への影響を読みます。
- ko: {s1} 설정 변경을 돈을 받는 것과 혼동하지 말고, 잔액, 한도, 발행자 제어, 준비금의 영향을 읽으세요.
- zh-CN: {s1}阅读余额、限额、发行方控制和准备金（reserve）影响，不要把设置变更和收到钱混在一起。
- hi: {s1} बैलेंस, लिमिट (limit), जारीकर्ता (issuer) नियंत्रण और रिज़र्व (reserve) प्रभाव पढ़ें, सेटिंग बदलाव को पैसा पाने से न मिलाएँ।
- ar: {s1} اقرأ الرصيد والحد وضوابط المُصدِر (issuer) وآثار الاحتياطي (reserve) من غير الخلط بين تغيير إعداد واستلام مال.
- sv: {s1} Läs saldo, limit, emittentkontroller och reservföljder utan att blanda ihop en inställningsändring med att ta emot pengar.

## `record-the-network-nftokenid-issuer.20050e5d`

- en: Record the network, NFTokenID, issuer, current owner and taxon. A taxon groups related NFTs from an issuer; it is not proof of rarity or a promise that a collection is finished. Ownership and minting are different roles.
- pt-BR: Registre a rede, o NFTokenID, o emissor, o dono atual e o taxon. Um taxon agrupa NFTs relacionados de um emissor; não é prova de raridade nem promessa de que uma coleção está terminada. Propriedade e mint são papéis diferentes.
- es: Registra la red, el NFTokenID, el emisor, el propietario actual y el taxon. Un taxon agrupa NFT relacionados de un emisor; no es prueba de rareza ni una promesa de que una colección esté terminada. La titularidad y la acuñación son roles distintos.
- fr: Notez le réseau, le NFTokenID, l’émetteur, le propriétaire actuel et le taxon. Un taxon regroupe des NFT liés d’un émetteur ; ce n’est pas une preuve de rareté ni une promesse qu’une collection est terminée. La propriété et le mint sont des rôles différents.
- de: Notiere das Netzwerk, die NFTokenID, den Emittenten, den aktuellen Eigentümer und das Taxon. Ein Taxon gruppiert verwandte NFTs eines Emittenten; es ist kein Beweis für Seltenheit und kein Versprechen, dass eine Sammlung abgeschlossen ist. Eigentum und Minting sind verschiedene Rollen.
- ja: ネットワーク、NFTokenID、発行者、現在の所有者、taxonを記録してください。taxonは、発行者からの関連するNFTをグループ化します。希少性の証明でも、コレクションが完成したという約束でもありません。所有とミントは別の役割です。
- ko: 네트워크, NFTokenID, 발행자, 현재 소유자, 택손(taxon)을 기록하세요. 택손은 발행자의 관련 NFT를 묶습니다. 희소성의 증거나 컬렉션이 끝났다는 약속이 아닙니다. 소유와 민팅은 다른 역할입니다.
- zh-CN: 记下网络、NFTokenID、发行方、当前所有者和分类码（taxon）。分类码把同一发行方的相关 NFT 归为一组；它不是稀有度的证明，也不是收藏已完成的承诺。所有权和铸造是不同的角色。
- hi: नेटवर्क, NFTokenID, जारीकर्ता (issuer), वर्तमान मालिक और टैक्सन (taxon) लिखें। टैक्सन (taxon) एक जारीकर्ता के संबंधित NFT का समूह है; वह दुर्लभता का प्रमाण या यह वादा नहीं कि संग्रह पूरा हो गया। स्वामित्व और मिंटिंग अलग भूमिकाएँ हैं।
- ar: سجّل الشبكة وNFTokenID والمُصدِر (issuer) والمالك الحالي والتصنيف (taxon). يجمع التصنيف رموز NFT المرتبطة من مُصدِر؛ وهو ليس برهان ندرة ولا وعداً بأن المجموعة اكتملت. الملكية والسك (mint) دوران مختلفان.
- sv: Anteckna nätverket, NFTokenID, emittent, aktuell ägare och taxon. En taxon grupperar relaterade NFT:er från en emittent; den är inte bevis på sällsynthet eller ett löfte att en samling är färdig. Ägande och minting är olika roller.

## `redemption.843604af`

- en: Redemption
- pt-BR: Resgate
- es: Canje
- fr: Rachat
- de: Einlösung
- ja: 償還
- ko: 상환
- zh-CN: 赎回
- hi: रिडेम्पशन (redemption)
- ar: استرداد (redemption)
- sv: Inlösen

## `regular-key.26e205f4`

- en: Regular Key
- pt-BR: Regular key
- es: Clave regular
- fr: (same as English)
- de: (same as English)
- ja: レギュラーキー（regular key）
- ko: 레귤러 키
- zh-CN: 常规密钥（regular key）
- hi: रेगुलर की (regular key)
- ar: مفتاح عادي (regular key)
- sv: (same as English)

## `regular-key.77459c09`

- en: Regular key
- pt-BR: (same as English)
- es: Clave regular
- fr: (same as English)
- de: Regular Key
- ja: レギュラーキー（regular key）
- ko: 레귤러 키
- zh-CN: 常规密钥（regular key）
- hi: रेगुलर की (regular key)
- ar: مفتاح عادي (regular key)
- sv: (same as English)

## `regular-keys-and-multisigning.5d237b3f`

- en: Regular keys and multisigning
- pt-BR: Regular keys e multisigning
- es: Claves regulares y multifirma
- fr: Regular keys et multisigning
- de: Regular Keys und Multisigning
- ja: レギュラーキー（regular key）とマルチシグ（multisigning）
- ko: 레귤러 키와 다중 서명
- zh-CN: 常规密钥（regular key）与多重签名（multisigning）
- hi: रेगुलर की (regular key) और मल्टीसाइनिंग (multisigning)
- ar: المفاتيح العادية (regular key) والتوقيع المتعدد (multisigning)
- sv: Regular keys och multisigning

## `regular-keys.33fe0531`

- en: Regular Keys
- pt-BR: Regular keys
- es: Claves regulares
- fr: (same as English)
- de: (same as English)
- ja: レギュラーキー（regular key）
- ko: 레귤러 키
- zh-CN: 常规密钥（regular key）
- hi: रेगुलर की (regular keys)
- ar: مفاتيح عادية (regular key)
- sv: (same as English)

## `rehearse-an-uncertain-transaction-a.dd025fa6`

- en: Rehearse an uncertain transaction: a hash exists but a lookup cannot find it. Keep the original intent and bounded expiry evidence. Ask whether the queried server has the required history and has passed the relevant ledger boundary before concluding non-inclusion. Do not issue a fresh payment merely because one lookup was empty.
- pt-BR: Ensaie uma transação incerta: existe um hash, mas uma consulta não o encontra. Guarde a intenção original e a evidência de expiração limitada. Pergunte se o servidor consultado tem o histórico exigido e se já passou do limite relevante de ledger antes de concluir que não houve inclusão. Não emita um pagamento novo só porque uma consulta veio vazia.
- es: Ensaya una transacción incierta: existe un hash, pero una búsqueda no lo encuentra. Conserva la intención original y la evidencia de vencimiento acotado. Pregunta si el servidor consultado tiene el historial exigido y si ya pasó el límite de ledger relevante antes de concluir que no se incluyó. No emitas un pago nuevo solo porque una búsqueda salió vacía.
- fr: Simulez le traitement d’une transaction au résultat incertain : un hash existe, mais une recherche ne le trouve pas. Gardez l’intention d’origine et la preuve d’expiration bornée. Demandez si le serveur interrogé a l’historique exigé et a dépassé la borne de registre concernée, avant de conclure à la non-inclusion. N’émettez pas un nouveau paiement seulement parce qu’une recherche était vide.
- de: Spiele den Fall einer Transaktion mit unklarem Ausgang durch: Ein Hash existiert, aber die Abfrage findet die Transaktion nicht. Bewahre die ursprüngliche Absicht und die Nachweise für die festgelegte Ablaufgrenze auf. Prüfe vor dem Schluss, dass die Transaktion nicht aufgenommen wurde, ob der abgefragte Server über die nötige Historie verfügt und die relevante Ledger-Grenze überschritten hat. Löse nicht bloß deshalb eine neue Zahlung aus, weil eine einzelne Abfrage keinen Treffer geliefert hat.
- ja: 不確実なトランザクションをリハーサルしてください。ハッシュはあるが、照会では見つかりません。元の意図と、有効期限の上限を示す証拠を残してください。含まれなかったと結論する前に、照会したサーバーが必要な履歴を持ち、関係するレジャーの境界を過ぎたかを尋ねてください。1回の照会が空だったことだけを理由に、新しい支払いを出さないでください。
- ko: 불확실한 트랜잭션을 연습하세요. 해시는 있지만 조회가 찾지 못합니다. 원래 의도와 제한된 만료 증거를 유지하세요. 미포함이라고 결론 내리기 전에, 조회한 서버가 필요한 이력을 가지고 있고 관련 원장 경계를 지났는지 묻으세요. 조회 하나가 비었다는 이유만으로 새 지급을 내지 마세요.
- zh-CN: 演练一笔不确定的交易：哈希存在，但查询找不到它。保留原来的意图和有界限的到期证据。在得出“未被纳入”的结论之前，先问所查询的服务器是否有所需的历史，以及是否已经过了相关的账本边界。不要仅仅因为一次查询是空的，就发出一笔新的支付。
- hi: अनिश्चित लेनदेन का अभ्यास करें: हैश मौजूद है पर लुकअप उसे नहीं पाता। मूल इरादा और समाप्ति की निर्धारित सीमा का साक्ष्य रखें। गैर-शामिल होने का निष्कर्ष निकालने से पहले पूछें कि पूछे गए सर्वर के पास ज़रूरी इतिहास है और वह संबंधित लेजर सीमा पार कर चुका है या नहीं। केवल एक खाली लुकअप के कारण नया भुगतान न भेजें।
- ar: تدرّب على معاملة غير مؤكدة: توجد تجزئة لكن البحث لا يجدها. أبقِ القصد الأصلي ودليل انتهاء الصلاحية المحدود. اسأل هل لدى الخادم المستعلَم التاريخ المطلوب وهل تجاوز حد السجل المعني قبل أن تستنتج عدم الإدراج. لا تصدر دفعة جديدة لمجرد أن بحثاً واحداً كان فارغاً.
- sv: Öva en osäker transaktion: en hash finns men en sökning kan inte hitta den. Behåll den ursprungliga avsikten och beviset för begränsad utgång. Fråga om den tillfrågade servern har den historik som krävs och har passerat den relevanta ledger-gränsen innan du drar slutsatsen att den inte togs med. Utfärda inte en ny betalning bara för att en sökning var tom.

## `repays-with-loanpay-each-payment-cov.702af75a`

- en: Repays with LoanPay. Each payment covers principal, interest and fees.
- pt-BR: Paga com LoanPay. Cada pagamento cobre principal, juros e tarifas.
- es: Paga con LoanPay. Cada pago cubre principal, intereses y comisiones.
- fr: Rembourse avec LoanPay. Chaque paiement couvre principal, intérêts et frais.
- de: Zahlt mit LoanPay zurück. Jede Zahlung deckt Tilgung, Zinsen und Gebühren.
- ja: LoanPayで返済します。各返済は元本、利息、手数料をカバーします。
- ko: LoanPay로 상환합니다. 각 상환은 원금, 이자, 수수료를 포함합니다.
- zh-CN: 用 LoanPay 还款。每次还款包含本金、利息和费用。
- hi: LoanPay से चुकाता है। हर भुगतान में मूलधन, ब्याज और फ़ीस शामिल होती है।
- ar: يسدد عبر LoanPay. تغطي كل دفعة أصل المبلغ والفائدة والرسوم.
- sv: Återbetalar med LoanPay. Varje betalning täcker kapital, ränta och avgifter.

## `reserve-calculator.67176307`

- en: Reserve calculator
- pt-BR: Calculadora de reserva
- es: Calculadora de reserva
- fr: Calculateur de réserve
- de: Reserverechner
- ja: リザーブ（reserve）計算機
- ko: 준비금 계산기
- zh-CN: 准备金（reserve）计算器
- hi: रिज़र्व (reserve) कैलकुलेटर
- ar: حاسبة الاحتياطي (reserve)
- sv: Reservkalkylator

## `reserve.187579e3`

- en: Reserve
- pt-BR: Reserva
- es: Reserva
- fr: Réserve
- de: (same as English)
- ja: リザーブ（reserve）
- ko: 준비금
- zh-CN: 准备金（reserve）
- hi: रिज़र्व (reserve)
- ar: احتياطي (reserve)
- sv: Reserv

## `reserves.5ac63fc4`

- en: Reserves
- pt-BR: Reservas
- es: Reservas
- fr: Réserves
- de: Reserven
- ja: リザーブ（reserve）
- ko: 준비금
- zh-CN: 准备金（reserve）
- hi: रिज़र्व (reserves)
- ar: احتياطيات (reserve)
- sv: Reserver

## `review-regular-key-and-signer-list-s.f0f0de49`

- en: Review regular-key and signer-list settings.
- pt-BR: Revise as configurações de regular key e de signer list.
- es: Revisa los ajustes de la clave regular y de la lista de firmantes.
- fr: Examinez les réglages de regular key et de signer list.
- de: Prüfe die Einstellungen von Regular Key und Signer List.
- ja: レギュラーキー（regular key）と署名者リスト（signer list）の設定を見直す。
- ko: 레귤러 키(regular key)와 서명자 목록(signer list) 설정을 검토하세요.
- zh-CN: 审阅常规密钥（regular key）和签名者列表（signer list）设置。
- hi: रेगुलर-की (regular key) और साइनर-लिस्ट (signer list) सेटिंग की समीक्षा करें।
- ar: راجع إعدادات المفتاح العادي (regular key) وقائمة الموقّعين (signer list).
- sv: Granska inställningar för regular key och signer list.

## `rotate-regular-keys-or-signer-lists.e8c00579`

- en: Rotate regular keys or signer lists when appropriate.
- pt-BR: Troque regular keys ou signer lists quando for adequado.
- es: Rota claves regulares o listas de firmantes cuando corresponda.
- fr: Renouvelez les regular keys ou modifiez les signer lists lorsque c’est approprié.
- de: Tausch Regular Keys oder Signer Lists, wenn es passt.
- ja: 適切なときに、レギュラーキー（regular key）または署名者リスト（signer list）をローテーションする。
- ko: 적절할 때 레귤러 키(regular key) 또는 서명자 목록(signer list)을 교체하세요.
- zh-CN: 在适当的时候轮换常规密钥（regular key）或签名者列表（signer list）。
- hi: उचित होने पर रेगुलर की (regular key) या साइनर लिस्ट (signer list) बदलें।
- ar: دوّر المفاتيح العادية (regular key) أو قوائم الموقّعين (signer list) عندما يناسب ذلك.
- sv: Byt ut regular keys eller signer lists när det är lämpligt.

## `save-a-one-page-asset-specification.286034dc`

- en: Save a one-page asset specification with purpose, chosen standard, network, identity, redemption terms, supply calculation and open authority questions. In lesson 2 you will add a separate collectible; do not treat the credit and collectible as the same asset.
- pt-BR: Salve uma especificação de uma página do ativo, com propósito, padrão escolhido, rede, identidade, termos de resgate, cálculo de suprimento e perguntas abertas de autoridade. Na lição 2 você vai acrescentar um colecionável separado; não trate o crédito e o colecionável como o mesmo ativo.
- es: Guarda una especificación del activo de una página, con propósito, estándar elegido, red, identidad, términos de canje, cálculo del suministro y preguntas abiertas de autoridad. En la lección 2 agregarás un coleccionable aparte; no trates el crédito y el coleccionable como el mismo activo.
- fr: Enregistrez une spécification d’actif d’une page, avec le but, le standard choisi, le réseau, l’identité, les conditions de rachat, le calcul de l’offre de jetons et les questions d’autorité ouvertes. Dans la leçon 2, vous ajouterez un objet de collection séparé ; ne traitez pas le crédit et l’objet de collection comme le même actif.
- de: Speichere eine einseitige Asset-Spezifikation mit Zweck, gewähltem Standard, Netzwerk, Identität, Einlösebedingungen, Supply-Rechnung und offenen Befugnisfragen. In Lektion 2 ergänzt du ein separates Sammlerstück; behandle Credit und Sammlerstück nicht als dasselbe Asset.
- ja: 目的、選んだ標準、ネットワーク、識別情報、償還条件、供給の計算、未解決の権限の質問を入れた、1ページの資産仕様を保存してください。レッスン2では別の収集品を加えます。クレジットと収集品を同じ資産として扱わないでください。
- ko: 목적, 고른 표준, 네트워크, 정체성, 상환 조건, 공급량 계산, 열린 권한 질문을 담은 한 장짜리 자산 명세를 저장하세요. 레슨 2에서 별도의 수집품을 추가합니다. 크레딧과 수집품을 같은 자산으로 다루지 마세요.
- zh-CN: 保存一页资产规格，写上用途、所选标准、网络、身份、赎回条款、供应量计算和尚未解决的权限问题。在第 2 课你会加上一件单独的收藏品；不要把积分和收藏品当成同一项资产。
- hi: उद्देश्य, चुना मानक, नेटवर्क, पहचान, रिडेम्पशन (redemption) शर्तें, आपूर्ति गणना और खुले अथॉरिटी प्रश्नों वाला एक-पृष्ठ परिसंपत्ति विनिर्देश सहेजें। पाठ 2 में आप अलग संग्रहणीय वस्तु जोड़ेंगे; क्रेडिट और संग्रहणीय वस्तु को एक ही परिसंपत्ति न मानें।
- ar: احفظ مواصفة أصل من صفحة واحدة فيها الغرض والمعيار المختار والشبكة والهوية وشروط الاسترداد (redemption) وحساب المعروض وأسئلة السلطة المفتوحة. في الدرس 2 ستضيف مقتنى منفصلاً؛ لا تعامل الرصيد والمقتنى كأصل واحد.
- sv: Spara en ensidig tillgångsspecifikation med syfte, vald standard, nätverk, identitet, inlösenvillkor, utbudsberäkning och öppna behörighetsfrågor. I lektion 2 lägger du till ett separat samlarobjekt; behandla inte krediten och samlarobjektet som samma tillgång.

## `save-the-authority-map-and-plain-eng.f68c90c5`

- en: Save the authority map and plain-English control disclosure. Have another person explain how the regular key changes the two-of-three example. If they cannot, improve the explanation before proceeding to the signing-flow lesson.
- pt-BR: Salve o mapa de autoridade e a divulgação dos controles em linguagem simples. Peça a outra pessoa que explique como a regular key muda o exemplo de dois de três. Se ela não conseguir, melhore a explicação antes de seguir para a lição do fluxo de assinatura.
- es: Guarda el mapa de autoridad y la divulgación de controles en lenguaje claro. Pide a otra persona que explique cómo la clave regular cambia el ejemplo de dos de tres. Si no puede, mejora la explicación antes de pasar a la lección del flujo de firma.
- fr: Enregistrez la carte d’autorité et la divulgation des contrôles en langage clair. Faites expliquer par une autre personne comment la regular key change l’exemple de deux sur trois. Si elle ne le peut pas, améliorez l’explication avant de passer à la leçon sur le parcours de signature.
- de: Speichere die Befugniskarte und die Kontrolloffenlegung in einfacher Sprache. Lass eine andere Person erklären, wie der Regular Key das Beispiel zwei von drei verändert. Wenn sie das nicht kann, verbessere die Erklärung, bevor du zur Lektion über den Signierablauf gehst.
- ja: 権限マップと、平易な言葉の制御の開示を保存してください。レギュラーキー（regular key）が3人中2人の署名を必要とする例をどう変えるかを、別の人に説明してもらってください。説明できないなら、署名の流れのレッスンへ進む前に、説明を改善してください。
- ko: 권한 지도와 쉬운 말로 된 제어 공시를 저장하세요. 다른 사람에게 레귤러 키(regular key)가 3명 중 2명 예시를 어떻게 바꾸는지 설명하게 하세요. 설명하지 못하면, 서명 흐름 레슨으로 가기 전에 설명을 고치세요.
- zh-CN: 保存权限图和白话的控制披露。请另一个人解释常规密钥（regular key）如何改变这个三取二的例子。如果他们说不清，就先改进说明，再进入签名流程那一课。
- hi: अथॉरिटी का नक्शा और सरल भाषा में नियंत्रणों का खुलासा सहेजें। किसी दूसरे व्यक्ति से समझाने को कहें कि रेगुलर की (regular key) तीन-में-से-दो वाले उदाहरण को कैसे बदलती है। यदि वे न समझा सकें, तो साइनिंग-फ़्लो (signing) पाठ पर जाने से पहले स्पष्टीकरण सुधारें।
- ar: احفظ خريطة السلطة وإفصاح الضوابط بلغة مبسطة. اطلب من شخص آخر أن يشرح كيف يغيّر المفتاح العادي (regular key) مثال اثنين من ثلاثة. إذا لم يستطع، حسّن الشرح قبل الانتقال إلى درس مسار التوقيع (signing).
- sv: Spara behörighetskartan och kontrollredovisningen på enkel svenska. Låt en annan person förklara hur regular key ändrar två-av-tre-exemplet. Om de inte kan, förbättra förklaringen innan du går vidare till lektionen om signeringsflöde.

## `scammers-can-trick-you-into-authoriz.82c7e021`

- en: Scammers can trick you into authorizing the transaction yourself.
- pt-BR: Golpistas podem induzir você a autorizar a transação.
- es: Los estafadores pueden engañarte para que autorices tú mismo la transacción.
- fr: Des arnaqueurs peuvent vous pousser à autoriser vous-même la transaction.
- de: Betrüger können dich dazu bringen, die Transaktion selbst zu autorisieren.
- ja: 詐欺師は、あなた自身にトランザクションを認可させることができます。
- ko: 사기꾼은 당신이 직접 트랜잭션을 승인하도록 속일 수 있습니다.
- zh-CN: 骗子可以诱使你自己去授权这笔交易。
- hi: ठग आपसे स्वयं लेनदेन अधिकृत करवा सकते हैं।
- ar: يستطيع المحتالون خداعك لتأذن بالمعاملة بنفسك.
- sv: Bedragare kan lura dig att själv auktorisera transaktionen.

## `secret-seed.e3cdd578`

- en: Secret seed
- pt-BR: Seed secreta
- es: Semilla secreta
- fr: Seed secret
- de: Geheimer Seed
- ja: 秘密のシード（seed）
- ko: 비밀 시드(seed)
- zh-CN: 秘密种子（seed）
- hi: गुप्त सीड (secret seed)
- ar: بذرة سرية (seed)
- sv: Hemlig seed

## `seed-shared.43114c2d`

- en: Seed shared:
- pt-BR: Seed compartilhada:
- es: Semilla compartida:
- fr: Seed partagé :
- de: Seed geteilt:
- ja: シード（seed）の共有：
- ko: 시드(seed) 공유됨:
- zh-CN: 种子（seed）已共享：
- hi: सीड साझा (seed shared):
- ar: بذرة (seed) مُشاركة:
- sv: Seed delad:

## `seed.32fe9f5b`

- en: Seed
- pt-BR: (same as English)
- es: Semilla
- fr: (same as English)
- de: (same as English)
- ja: シード（seed）
- ko: 시드(seed)
- zh-CN: 种子（seed）
- hi: सीड (seed)
- ar: بذرة (seed)
- sv: (same as English)

## `seeds-keys-and-signatures.5b661568`

- en: Seeds, keys, and signatures
- pt-BR: Seeds, chaves e assinaturas
- es: Semillas, claves y firmas
- fr: Seeds, clés et signatures
- de: Seeds, Schlüssel und Signaturen
- ja: シード（seed）、鍵、署名
- ko: 시드, 키, 서명
- zh-CN: 种子（seed）、密钥与签名
- hi: सीड (seed), की (keys) और सिग्नेचर (signature)
- ar: البذور (seed) والمفاتيح والتواقيع (signing)
- sv: Seeds, nycklar och signaturer

## `separate-a-balance-restriction-from.9ab9e330`

- en: Separate a balance restriction from clawback or NFT burning. Ask for the exact asset standard and control being used.
- pt-BR: Separe uma restrição de saldo de clawback ou de burn de NFT. Peça o padrão exato do ativo e o controle que está sendo usado.
- es: Separa una restricción de saldo del clawback o de la quema de NFT. Pide el estándar exacto del activo y el control que se está usando.
- fr: Séparez une restriction de solde du clawback ou du burn de NFT. Demandez le standard d’actif exact et le contrôle utilisé.
- de: Trenn eine Saldobeschränkung von Clawback oder NFT-Burn. Frag nach dem genauen Asset-Standard und der Kontrolle, die genutzt wird.
- ja: 残高の制限を、クローバック（clawback）やNFTのバーン（burn）と分けてください。使われている正確な資産標準と制御を尋ねてください。
- ko: 잔액 제한을 클로백(clawback)이나 NFT 소각(burn)과 구분하세요. 쓰이는 정확한 자산 표준과 제어를 묻으세요.
- zh-CN: 把余额限制与追回（clawback）或 NFT 销毁（burn）分开。询问正在使用的确切资产标准和控制。
- hi: बैलेंस प्रतिबंध को क्लॉबैक (clawback) या NFT बर्न (burn) से अलग करें। सटीक परिसंपत्ति मानक और इस्तेमाल हो रहा नियंत्रण पूछें।
- ar: افصل قيد الرصيد عن السحب (clawback) أو حرق NFT (burn). اطلب معيار الأصل والضابط المستخدمين بالضبط.
- sv: Skilj en saldobegränsning från clawback eller NFT-bränning. Fråga efter den exakta tillgångsstandarden och den kontroll som används.

## `separate-freeze-authorization-clawba.254e71c0`

- en: Separate freeze, authorization, clawback and signing authority in your disclosure.
- pt-BR: Separe freeze, autorização, clawback e autoridade de assinatura na sua divulgação.
- es: Separa congelación, autorización, clawback y autoridad de firma en tu divulgación.
- fr: Séparez freeze, autorisation, clawback et autorité de signature dans votre divulgation.
- de: Trenn Freeze, Autorisierung, Clawback und Signierbefugnis in deiner Offenlegung.
- ja: 開示の中で、フリーズ（freeze）、認可、クローバック（clawback）、署名権限を分けてください。
- ko: 공시에서 동결(freeze), 승인, 클로백(clawback), 서명 권한을 나누세요.
- zh-CN: 在披露里把冻结（freeze）、授权、追回（clawback）和签名权限分开。
- hi: अपने खुलासे में फ़्रीज़ (freeze), ऑथराइज़ेशन (authorization), क्लॉबैक (clawback) और साइनिंग अथॉरिटी (signing authority) अलग करें।
- ar: افصل في إفصاحك التجميد (freeze) والتفويض (authorization) والسحب (clawback) وسلطة التوقيع (signing).
- sv: Skilj freeze, auktorisering, clawback och signeringsbehörighet åt i din redovisning.

## `separate-product-revenue-from-xrpl-n.48a70ebe`

- en: Separate product revenue from XRPL network fees.
- pt-BR: Separe a receita do produto das taxas de rede do XRPL.
- es: Separa los ingresos del producto de los costos de red de XRPL.
- fr: Séparez le revenu du produit des frais du réseau XRPL.
- de: Trenn Produktumsatz von XRPL-Netzwerkgebühren.
- ja: プロダクトの収益を、XRPLのネットワーク手数料と分ける。
- ko: 제품 수익과 XRPL 네트워크 비용을 나누세요.
- zh-CN: 把产品收入和 XRPL 网络费用分开。
- hi: उत्पाद राजस्व को XRPL नेटवर्क फ़ीस से अलग करें।
- ar: افصل إيراد المنتج عن رسوم شبكة XRPL.
- sv: Separera produktintäkter från XRPL-nätverksavgifter.

## `separate-recovery-layers-reverting-a.e8e2e17b`

- en: Separate recovery layers. Reverting a page can hide a bad button; restoring a database can lose newer legitimate receipts; neither reverses ledger transfers. Document backup boundaries, restore verification and how reconciliation preserves transactions after the backup point.
- pt-BR: Separe as camadas de recuperação. Reverter uma página pode esconder um botão ruim; restaurar um banco de dados pode perder recibos legítimos mais novos; nenhum dos dois reverte transferências do ledger. Documente os limites do backup, a verificação da restauração e como a reconciliação preserva transações posteriores ao ponto do backup.
- es: Separa las capas de recuperación. Revertir una página puede ocultar un botón malo; restaurar una base de datos puede perder comprobantes legítimos más nuevos; ninguna de las dos revierte transferencias del ledger. Documenta los límites de la copia de seguridad, la verificación de la restauración y cómo la conciliación conserva las transacciones posteriores al punto de la copia.
- fr: Séparez les couches de récupération. Rétablir une version précédente d’une page peut cacher un mauvais bouton ; restaurer une base de données peut perdre des reçus légitimes plus récents ; ni l’un ni l’autre n’annule des transferts de registre. Documentez les limites des sauvegardes, la vérification de restauration, et comment le rapprochement conserve les transactions après le point de sauvegarde.
- de: Trenn die Wiederherstellungsebenen. Eine Seite zurückzusetzen kann eine schlechte Schaltfläche verbergen; eine Datenbank wiederherzustellen kann neuere rechtmäßige Belege verlieren; keines von beiden macht Ledger-Übertragungen rückgängig. Dokumentiere Sicherungsgrenzen, die Prüfung der Wiederherstellung und wie der Abgleich Transaktionen nach dem Sicherungszeitpunkt erhält.
- ja: 復旧の層を分けてください。ページを戻すと、悪いボタンを隠せます。データベースを復元すると、より新しい正当な領収を失うことがあります。どちらもレジャーの移転は取り消しません。バックアップの境界、復元の確認、バックアップ時点よりあとのトランザクションを照合がどう残すかを記録してください。
- ko: 복구 층을 나누세요. 페이지를 되돌리면 나쁜 버튼을 숨길 수 있습니다. 데이터베이스를 복원하면 더 새로운 정당한 영수증을 잃을 수 있습니다. 둘 다 원장 전송을 되돌리지는 않습니다. 백업의 경계, 복원 확인, 백업 시점 이후의 트랜잭션을 대조가 어떻게 보존하는지를 문서화하세요.
- zh-CN: 把恢复的各层分开。退回一个页面可以藏起一个坏按钮；恢复数据库可能丢失更新的正当收据；两者都不会撤销账本转让。写下备份边界、恢复核对，以及对账如何保留备份点之后的交易。
- hi: रिकवरी परतें अलग करें। पेज को पुराने संस्करण पर लौटाने से खराब बटन छिप सकता है; डेटाबेस रिस्टोर करने से नई वैध रसीदें खो सकती हैं; दोनों में से कोई लेजर ट्रांसफ़र नहीं उलटता। बैकअप सीमाएँ, रिस्टोर सत्यापन और यह लिखें कि मिलान (reconciliation) बैकअप बिंदु के बाद के लेनदेन कैसे बचाता है।
- ar: افصل طبقات الاستعادة. إرجاع صفحة قد يخفي زراً سيئاً؛ واستعادة قاعدة بيانات قد تفقد إيصالات مشروعة أحدث؛ ولا يعكس أي منهما نقل السجل. وثّق حدود النسخ الاحتياطي والتحقق من الاستعادة وكيف تحفظ المطابقة (reconciliation) المعاملات بعد نقطة النسخ.
- sv: Separera återställningslager. Att återställa en sida kan dölja en dålig knapp; att återställa en databas kan förlora nyare legitima kvitton; ingetdera vänder ledger-överföringar. Dokumentera säkerhetskopians gränser, verifiering av återställning och hur avstämning bevarar transaktioner efter säkerhetskopians punkt.

## `settings-that-can-control-whether-th.33debda7`

- en: Settings that can control whether the NFT is transferable and whether the issuer can burn it.
- pt-BR: Configurações que podem controlar se o NFT é transferível e se o emissor pode fazer o burn dele.
- es: Ajustes que pueden controlar si el NFT es transferible y si el emisor puede quemarlo.
- fr: Réglages qui peuvent déterminer si le NFT est transférable et si l’émetteur peut le détruire.
- de: Einstellungen, die steuern können, ob das NFT übertragbar ist und ob der Emittent es per Burn entfernen kann.
- ja: NFTが移転可能か、発行者がそれをバーン（burn）できるかを制御し得る設定です。
- ko: NFT를 전송할 수 있는지, 발행자가 그것을 소각(burn)할 수 있는지를 제어할 수 있는 설정입니다.
- zh-CN: 可以控制该 NFT 能否转让、以及发行方能否销毁（burn）它的设置。
- hi: वे सेटिंग जो नियंत्रित कर सकती हैं कि NFT ट्रांसफ़र हो सकता है या नहीं और जारीकर्ता (issuer) उसे बर्न (burn) कर सकता है या नहीं।
- ar: إعدادات يمكن أن تتحكم في ما إذا كان NFT قابلاً للنقل وما إذا كان المُصدِر (issuer) يستطيع حرقه (burn).
- sv: Inställningar som kan styra om NFT:n är överförbar och om emittenten kan bränna den.

## `signer-list.166a4390`

- en: Signer List
- pt-BR: Signer list
- es: Lista de firmantes
- fr: (same as English)
- de: (same as English)
- ja: 署名者リスト（signer list）
- ko: 서명자 목록(signer list)
- zh-CN: 签名者列表（signer list）
- hi: साइनर लिस्ट (signer list)
- ar: قائمة موقّعين (signer list)
- sv: (same as English)

## `simple-slippage-visual.076d9ff0`

- en: Simple slippage visual
- pt-BR: Visual simples de slippage
- es: Visual simple de deslizamiento
- fr: Visuel simple du slippage
- de: Einfache Slippage-Darstellung
- ja: 簡単なスリッページの図
- ko: 단순한 슬리피지 그림
- zh-CN: 简单的滑点示意
- hi: सरल स्लिपेज (slippage) दृश्य
- ar: عرض بسيط للانزلاق (slippage)
- sv: Enkel slippage-visualisering

## `slippage-and-pool-depth.e68d4e14`

- en: Slippage and pool depth
- pt-BR: Slippage e profundidade do pool
- es: Deslizamiento y profundidad del pool
- fr: Slippage et profondeur du pool
- de: Slippage und Pooltiefe
- ja: スリッページとプールの深さ
- ko: 슬리피지와 풀 깊이
- zh-CN: 滑点与池的深度
- hi: स्लिपेज (slippage) और पूल गहराई
- ar: الانزلاق (slippage) وعمق المجمع
- sv: Slippage och pooldjup

## `slippage.98bc091b`

- en: Slippage
- pt-BR: (same as English)
- es: Deslizamiento
- fr: (same as English)
- de: (same as English)
- ja: スリッページ
- ko: 슬리피지
- zh-CN: 滑点
- hi: स्लिपेज (slippage)
- ar: انزلاق (slippage)
- sv: (same as English)

## `someone-asks-for-your-seed.d7298656`

- en: {s1} Someone asks for your seed.
- pt-BR: {s1} Alguém pede a sua seed.
- es: {s1} Alguien pide tu semilla.
- fr: {s1} Quelqu’un demande votre seed.
- de: {s1} Jemand fragt nach deinem Seed.
- ja: {s1} 誰かがシード（seed）を求めてきます。
- ko: {s1} 누군가 시드(seed)를 요구합니다.
- zh-CN: {s1} 有人向你索取种子（seed）。
- hi: {s1} कोई आपका सीड (seed) माँगता है।
- ar: {s1} يطلب أحدهم بذرتك (seed).
- sv: {s1} Någon ber om din seed.

## `start-here-be-able-to-distinguish-a.8a3a6b4c`

- en: Start here. Be able to distinguish a public account address from a private signing secret. If that is unfamiliar, read Wallet Basics first. You need only a notebook; no account, funds or coding tools.
- pt-BR: Comece aqui. Consiga distinguir um endereço público de conta de um segredo privado de assinatura. Se isso for novidade, leia primeiro as noções básicas de carteira. Você só precisa de um caderno; sem conta, fundos ou ferramentas de código.
- es: Empieza aquí. Debes poder distinguir una dirección pública de cuenta de un secreto privado de firma. Si eso no te resulta familiar, lee primero Conceptos básicos de la billetera. Solo necesitas un cuaderno; ni cuenta, ni fondos, ni herramientas de código.
- fr: Commencez ici. Sachez distinguer une adresse de compte publique d’un secret de signature privé. Si cela ne vous est pas familier, lisez d’abord les bases du portefeuille. Il vous faut seulement un cahier ; pas de compte, de fonds ni d’outils de code.
- de: Beginne hier. Du solltest eine öffentliche Kontoadresse von einem privaten Signiergeheimnis unterscheiden können. Wenn dir das unbekannt ist, lies zuerst die Wallet-Grundlagen. Du brauchst nur ein Notizbuch; kein Konto, keine Mittel und keine Programmierwerkzeuge.
- ja: ここから始めてください。公開のアカウントアドレスと、非公開の署名の秘密を区別できるようになってください。それが不慣れなら、まずウォレットの基本を読んでください。必要なのはノートだけです。アカウントも、資金も、コーディングの道具も不要です。
- ko: 여기서 시작하세요. 공개 계정 주소와 비공개 서명 비밀을 구분할 수 있어야 합니다. 낯설다면 먼저 지갑 기초를 읽으세요. 노트만 있으면 됩니다. 계정, 자금, 코딩 도구는 필요 없습니다.
- zh-CN: 从这里开始。要能分清公开的账户地址和私密的签名秘密。如果不熟悉，请先阅读钱包基础。你只需要一个笔记本；不需要账户、资金或编程工具。
- hi: यहीं से शुरू करें। सार्वजनिक खाता पते को निजी साइनिंग सीक्रेट (signing secret) से अलग पहचान सकें। यदि यह अपरिचित हो, तो पहले वॉलेट बेसिक्स पढ़ें। आपको केवल नोटबुक चाहिए; खाता, धन या कोडिंग उपकरण नहीं।
- ar: ابدأ هنا. كن قادراً على تمييز عنوان حساب عام من سر توقيع (signing) خاص. إذا كان ذلك غير مألوف، اقرأ أساسيات المحفظة أولاً. تحتاج دفتراً فقط؛ لا حساب ولا أموال ولا أدوات برمجة.
- sv: Börja här. Du ska kunna skilja en publik kontoadress från en privat signeringshemlighet. Om det är obekant, läs Wallet Basics först. Du behöver bara ett anteckningsblock; inget konto, inga medel och inga kodverktyg.

## `technical-references-checked-3-octob.9bab9f8c`

- en: Technical references checked 3 October 2026. Network amendments, wallet support and reserve rules can change. Check current documentation before implementing real transactions.
- pt-BR: Referências técnicas conferidas em 3 de outubro de 2026. Amendments da rede, suporte de carteira e regras de reserva podem mudar. Confira a documentação atual antes de implementar transações reais.
- es: Referencias técnicas revisadas el 3 de octubre de 2026. Las enmiendas de la red, el soporte de las billeteras y las reglas de reserva pueden cambiar. Revisa la documentación actual antes de implementar transacciones reales.
- fr: Références techniques vérifiées le 3 octobre 2026. Les amendments du réseau, le support des portefeuilles et les règles de réserve peuvent changer. Vérifiez la documentation actuelle avant de mettre en œuvre de vraies transactions.
- de: Technische Referenzen geprüft am 3. Oktober 2026. Netzwerk-Amendments, Wallet-Unterstützung und Reserveregeln können sich ändern. Prüfe die aktuelle Dokumentation, bevor du echte Transaktionen umsetzt.
- ja: 技術参照の確認日は2026年10月3日です。ネットワークのamendment、ウォレットの対応、リザーブ（reserve）の規則は変わることがあります。実際のトランザクションを実装する前に、現行の文書を確認してください。
- ko: 기술 참고 확인일: 2026년 10월 3일. 네트워크 아멘드먼트, 지갑 지원, 준비금 규칙은 바뀔 수 있습니다. 실제 트랜잭션을 구현하기 전에 현재 문서를 확인하세요.
- zh-CN: 技术参考核对于 2026 年 10 月 3 日。网络修正案（amendment）、钱包支持和准备金（reserve）规则都可能改变。在实现真实交易之前，请查看当前文档。
- hi: तकनीकी संदर्भ 3 अक्टूबर 2026 को जाँचे गए। नेटवर्क संशोधन, वॉलेट समर्थन और रिज़र्व (reserve) नियम बदल सकते हैं। वास्तविक लेनदेन लागू करने से पहले वर्तमान दस्तावेज़ जाँचें।
- ar: فُحصت المراجع التقنية في 3 أكتوبر 2026. يمكن أن تتغير تعديلات الشبكة (amendment) ودعم المحفظة وقواعد الاحتياطي (reserve). تحقق من الوثائق الحالية قبل تنفيذ معاملات حقيقية.
- sv: Tekniska referenser kontrollerade 3 oktober 2026. Nätverkets amendments, plånboksstöd och reservregler kan ändras. Kontrollera aktuell dokumentation innan du implementerar verkliga transaktioner.

## `the-club-calls-this-collectible-perm.688a760e`

- en: The club calls this collectible permanent, but the sample explicitly permits URI changes and issuer-authorized burning. Rewrite the claim as: a transferable collectible with disclosed issuer controls and externally hosted content. State the preservation plan and license separately. A clearer promise is more useful than a permanence badge.
- pt-BR: O clube chama este colecionável de permanente, mas o exemplo permite explicitamente mudanças de URI e burn autorizado pelo emissor. Reescreva a afirmação assim: um colecionável transferível, com controles do emissor divulgados e conteúdo hospedado fora. Declare à parte o plano de preservação e a licença. Uma promessa mais clara é mais útil do que um selo de permanência.
- es: El club llama permanente a este coleccionable, pero el ejemplo permite de forma explícita cambios de URI y quema autorizada por el emisor. Reescribe la afirmación así: un coleccionable transferible, con controles del emisor divulgados y contenido alojado fuera. Indica aparte el plan de preservación y la licencia. Una promesa más clara sirve más que una insignia de permanencia.
- fr: Le club appelle cet objet de collection permanent, mais l’exemple permet explicitement les changements d’URI et le burn autorisé par l’émetteur. Réécrivez l’affirmation ainsi : un objet de collection transférable, avec des contrôles d’émetteur divulgués et un contenu hébergé à l’extérieur. Énoncez séparément le plan de conservation et la licence. Une promesse plus claire est plus utile qu’un badge de permanence.
- de: Der Club nennt dieses Sammlerstück dauerhaft, aber das Beispiel erlaubt ausdrücklich URI-Änderungen und vom Emittenten autorisierten Burn. Formuliere die Behauptung um: ein übertragbares Sammlerstück mit offengelegten Emittentenkontrollen und extern gehostetem Inhalt. Nenn den Erhaltungsplan und die Lizenz getrennt. Ein klareres Versprechen ist nützlicher als ein Dauerhaftigkeitsabzeichen.
- ja: クラブはこの収集品を永久と呼んでいますが、例はURIの変更と、発行者が認可したバーン（burn）を明示的に許しています。主張を次のように書き直してください。開示された発行者の制御と、外部でホストされた内容を持つ、移転可能な収集品です。保存計画とライセンスは別に述べてください。より明確な約束は、永久のバッジより役に立ちます。
- ko: 클럽은 이 수집품을 영구적이라고 부르지만, 예시에는 URI 변경과 발행자가 승인한 소각(burn)이 명시되어 있습니다. 주장을 이렇게 다시 쓰세요. 공시된 발행자 제어와 외부에 호스팅된 콘텐츠가 있는, 전송 가능한 수집품. 보존 계획과 라이선스는 따로 적으세요. 더 분명한 약속이 영구 배지보다 쓸모 있습니다.
- zh-CN: 俱乐部把这件收藏品称为永久的，但示例明确允许更改 URI，以及经发行方授权的销毁（burn）。把这个说法改写成：一件可转让的收藏品，发行方控制已披露，内容托管在外部。保存计划和许可要分开写明。更清楚的承诺，比一枚“永久”徽章更有用。
- hi: क्लब इस संग्रहणीय वस्तु को स्थायी कहता है, पर नमूना URI बदलाव और जारीकर्ता-अधिकृत बर्न (burn) की स्पष्ट अनुमति देता है। दावे को ऐसे लिखें: बताए गए जारीकर्ता (issuer) नियंत्रण और बाहर होस्ट की गई सामग्री वाली ट्रांसफ़र योग्य संग्रहणीय वस्तु। संरक्षण योजना और लाइसेंस अलग बताएँ। स्पष्ट वादा स्थायित्व बैज से अधिक उपयोगी है।
- ar: يصف النادي هذا المقتنى بأنه دائم، لكن المثال يسمح صراحة بتغييرات URI وبحرق (burn) يأذن به المُصدِر (issuer). أعد كتابة الادعاء هكذا: مقتنى قابل للنقل مع ضوابط مُصدِر مفصح عنها ومحتوى مستضاف خارجياً. اذكر خطة الحفظ والترخيص بشكل منفصل. الوعد الأوضح أنفع من شارة الدوام.
- sv: Klubben kallar det här samlarobjektet permanent, men exemplet tillåter uttryckligen URI-ändringar och emittentauktoriserad bränning. Skriv om påståendet som: ett överförbart samlarobjekt med redovisade emittentkontroller och externt hostat innehåll. Ange bevarandeplanen och licensen separat. Ett tydligare löfte är mer användbart än ett permanentmärke.

## `the-club-now-proposes-an-optional-co.3e0bfebc`

- en: The club now proposes an optional commemorative NFT. It is separate from the credits. Use this fictional record: network Testnet; NFT identity Record N; issuer Issuer A; owner Member B; transferable yes; burnable yes; mutable yes; transfer-fee field 1,000; URI an HTTPS metadata page. These are descriptive fields, not transaction JSON.
- pt-BR: O clube agora propõe um NFT comemorativo opcional. Ele é separado dos créditos. Use este registro fictício: rede Testnet; identidade do NFT Record N; emissor Issuer A; dono Member B; transferível sim; burnable sim; mutável sim; campo de taxa de transferência 1.000; URI uma página HTTPS de metadados. Estes são campos descritivos, não JSON de transação.
- es: El club ahora propone un NFT conmemorativo opcional. Es aparte de los créditos. Usa este registro ficticio: red Testnet; identidad del NFT Record N; emisor Issuer A; propietario Member B; transferable sí; burnable sí; mutable sí; campo de comisión de transferencia 1000; URI una página de metadatos HTTPS. Son campos descriptivos, no un JSON de transacción.
- fr: Le club propose maintenant un NFT commémoratif facultatif. Il est séparé des crédits. Utilisez cet enregistrement fictif : réseau Testnet ; identité du NFT Record N ; émetteur Issuer A ; propriétaire Member B ; transférable oui ; burnable oui ; mutable oui ; champ de frais de transfert 1 000 ; URI une page de métadonnées HTTPS. Ce sont des champs descriptifs, pas du JSON de transaction.
- de: Der Club schlägt jetzt ein optionales Erinnerungs-NFT vor. Es ist von den Credits getrennt. Nutze diesen fiktiven Datensatz: Netzwerk Testnet; NFT-Identität Record N; Emittent Issuer A; Eigentümer Member B; transferable ja; burnable ja; mutable ja; Transfergebühr-Feld 1.000; URI eine HTTPS-Metadatenseite. Das sind beschreibende Felder, kein Transaktions-JSON.
- ja: クラブは今、任意の記念NFTを提案しています。クレジットとは別です。この架空の記録を使ってください。ネットワークはTestnet、NFTの識別情報はRecord N、発行者はIssuer A、所有者はMember B、移転可能ははい、バーン（burn）可能ははい、変更可能ははい、移転手数料欄は1,000、URIはHTTPSのメタデータページです。これらは説明の欄であり、トランザクションJSONではありません。
- ko: 클럽이 이제 선택적인 기념 NFT를 제안합니다. 크레딧과는 별개입니다. 이 가상 기록을 사용하세요. 네트워크 Testnet, NFT 정체성 Record N, 발행자 Issuer A, 소유자 Member B, transferable 예, burnable 예, mutable 예, 전송 수수료 필드 1,000, URI는 HTTPS 메타데이터 페이지. 이것은 설명 필드이지 트랜잭션 JSON이 아닙니다.
- zh-CN: 俱乐部现在提议一枚可选的纪念 NFT。它和积分是分开的。使用这条虚构记录：网络 Testnet；NFT 身份 Record N；发行方 Issuer A；所有者 Member B；可转让：是；可销毁（burn）：是；可变：是；转让费字段 1,000；URI 为一个 HTTPS 元数据页面。这些是描述字段，不是交易 JSON。
- hi: क्लब अब एक वैकल्पिक स्मारक NFT प्रस्तावित करता है। वह क्रेडिट से अलग है। यह काल्पनिक रिकॉर्ड इस्तेमाल करें: नेटवर्क Testnet; NFT पहचान Record N; जारीकर्ता Issuer A; मालिक Member B; ट्रांसफ़रेबल हाँ; बर्न करने योग्य (burnable) हाँ; म्यूटेबल (mutable) हाँ; ट्रांसफ़र-फ़ीस फ़ील्ड 1,000; URI एक HTTPS मेटाडेटा पृष्ठ। ये वर्णनात्मक फ़ील्ड हैं, लेनदेन JSON नहीं।
- ar: يقترح النادي الآن NFT تذكارياً اختيارياً. إنه منفصل عن الأرصدة. استخدم هذا السجل الخيالي: الشبكة Testnet؛ هوية NFT هي Record N؛ المُصدِر Issuer A؛ المالك Member B؛ قابل للنقل نعم؛ قابل للحرق (burn) نعم؛ قابل للتغيير نعم؛ حقل رسم النقل 1,000؛ URI صفحة بيانات وصفية (metadata) عبر HTTPS. هذه حقول وصفية، وليست JSON معاملة.
- sv: Klubben föreslår nu en valfri minnes-NFT. Den är separat från krediterna. Använd den här fiktiva posten: nätverk Testnet; NFT-identitet Record N; emittent Issuer A; ägare Member B; överförbar ja; brännbar ja; föränderlig ja; överföringsavgiftsfält 1 000; URI en HTTPS-metadatasida. Detta är beskrivande fält, inte transaktions-JSON.

## `the-minimum-combined-signer-weight-n.8c1f333f`

- en: The minimum combined signer weight needed for a multi-signed transaction.
- pt-BR: O peso combinado mínimo de signatários necessário para uma transação com várias assinaturas.
- es: El peso combinado mínimo de firmantes necesario para una transacción de multifirma.
- fr: Le poids combiné minimum des signataires, nécessaire pour une transaction multi-signée.
- de: Das mindestens nötige kombinierte Signer-Gewicht für eine mehrfach signierte Transaktion.
- ja: マルチシグのトランザクションに必要な、署名者の重みの合計の最小です。
- ko: 다중 서명 트랜잭션에 필요한 최소 합산 서명자 가중치입니다.
- zh-CN: 一笔多重签名交易所需的最低合计签名者权重。
- hi: मल्टी-साइन लेनदेन के लिए ज़रूरी न्यूनतम संयुक्त साइनर वेट (signer weight)।
- ar: الحد الأدنى لمجموع أوزان الموقّعين اللازم لمعاملة متعددة التوقيع (multisigning).
- sv: Den minsta kombinerade signeringsvikt som behövs för en multisignerad transaktion.

## `the-network-fee-goes-to-validators-x.e7651eb0`

- en: {s1} The network fee goes to validators.{br2}{s3} XRPL transaction costs are destroyed.
- pt-BR: {s1} A taxa da rede vai para os validadores.{br2}{s3} Os custos de transação do XRPL são destruídos.
- es: {s1} La comisión de la red va a los validadores.{br2}{s3} Los costos de transacción de XRPL se destruyen.
- fr: {s1} Les frais du réseau vont aux validateurs.{br2}{s3} Les coûts de transaction XRPL sont détruits.
- de: {s1} Die Netzwerkgebühr geht an die Validatoren.{br2}{s3} XRPL-Transaktionskosten werden vernichtet.
- ja: {s1} ネットワーク手数料はバリデータへ行く。{br2}{s3} XRPLのトランザクションコストは破棄されます。
- ko: {s1} 네트워크 수수료는 검증자에게 갑니다.{br2}{s3} XRPL 트랜잭션 비용은 파괴됩니다.
- zh-CN: {s1} 网络费用付给验证者。{br2}{s3}XRPL 的交易费用会被销毁。
- hi: {s1} नेटवर्क फ़ीस वैलिडेटरों को जाती है।{br2}{s3} XRPL लेनदेन लागत नष्ट होती है।
- ar: {s1} رسم الشبكة يذهب إلى المدققين (validators).{br2}{s3} تُدمَّر تكاليف معاملات XRPL.
- sv: {s1} Nätverksavgiften går till validatorer.{br2}{s3} XRPL-transaktionskostnader förstörs.

## `the-screenshot-does-not-identify-the.90d66079`

- en: The screenshot does not identify the NFT. Obtain its network and NFTokenID, inspect issuer and owner, then inspect flags and URI. Mutable metadata and external hosting require a disclosure and preservation plan. Ledger ownership does not automatically transfer copyright or prove permanent image availability.
- pt-BR: A captura de tela não identifica o NFT. Obtenha a rede e o NFTokenID, inspecione emissor e dono e depois inspecione flags e URI. Metadados mutáveis e hospedagem externa exigem uma divulgação e um plano de preservação. A propriedade no ledger não transfere automaticamente direitos autorais nem prova que a imagem fica disponível para sempre.
- es: La captura no identifica el NFT. Obtén su red y su NFTokenID, inspecciona emisor y propietario, y luego inspecciona flags y URI. Los metadatos mutables y el alojamiento externo exigen una divulgación y un plan de preservación. La titularidad en el ledger no transfiere automáticamente los derechos de autor ni demuestra que la imagen siga disponible para siempre.
- fr: La capture d’écran n’identifie pas le NFT. Obtenez son réseau et son NFTokenID, inspectez l’émetteur et le propriétaire, puis inspectez les flags et l’URI. Des métadonnées mutables et un hébergement externe exigent une divulgation et un plan de conservation. La propriété sur le registre ne transfère pas automatiquement le droit d’auteur et ne prouve pas que l’image reste disponible en permanence.
- de: Der Screenshot identifiziert das NFT nicht. Beschaffe sein Netzwerk und seine NFTokenID, prüfe Emittent und Eigentümer und prüfe dann Flags und URI. Veränderbare Metadaten und externes Hosting brauchen eine Offenlegung und einen Erhaltungsplan. Eigentum im Ledger überträgt nicht automatisch das Urheberrecht und beweist keine dauerhafte Verfügbarkeit des Bildes.
- ja: スクリーンショットはNFTを識別しません。そのネットワークとNFTokenIDを取得し、発行者と所有者を調べ、その後フラグ（flags）とURIを調べてください。変更可能なメタデータと外部ホスティングには、開示と保存計画が必要です。レジャー上の所有は、著作権を自動的に移さず、画像が永久に利用できることも証明しません。
- ko: 스크린샷은 NFT를 식별하지 못합니다. 네트워크와 NFTokenID를 구하고, 발행자와 소유자를 살펴본 다음 플래그(flags)와 URI를 살펴보세요. 변경 가능한 메타데이터와 외부 호스팅에는 공시와 보존 계획이 필요합니다. 원장 소유가 저작권을 자동으로 옮기거나 이미지가 영구히 남아 있음을 증명하지는 않습니다.
- zh-CN: 这张截图并不能标识这枚 NFT。取得它的网络和 NFTokenID，检查发行方和所有者，然后检查标志（flags）和 URI。可变的元数据和外部托管需要一份披露和保存计划。账本所有权不会自动转移版权，也不能证明图片永久可用。
- hi: स्क्रीनशॉट NFT की पहचान नहीं करता। उसका नेटवर्क और NFTokenID प्राप्त करें, जारीकर्ता (issuer) और मालिक जाँचें, फिर फ़्लैग (flags) और URI जाँचें। म्यूटेबल (mutable) मेटाडेटा और बाहरी होस्टिंग के लिए खुलासा और संरक्षण योजना चाहिए। लेजर स्वामित्व अपने आप कॉपीराइट ट्रांसफ़र नहीं करता और स्थायी छवि उपलब्धता साबित नहीं करता।
- ar: لقطة الشاشة لا تحدّد NFT. احصل على شبكته وNFTokenID، وافحص المُصدِر (issuer) والمالك، ثم افحص الأعلام (flags) وURI. البيانات الوصفية (metadata) القابلة للتغيير والاستضافة الخارجية تحتاجان إفصاحاً وخطة حفظ. ملكية السجل لا تنقل حقوق النشر تلقائياً ولا تثبت بقاء الصورة بشكل دائم.
- sv: Skärmdumpen identifierar inte NFT:n. Hämta dess nätverk och NFTokenID, granska emittent och ägare, granska sedan flaggor och URI. Föränderlig metadata och extern hosting kräver redovisning och en bevarandeplan. Ledger-ägande överför inte automatiskt upphovsrätt och bevisar inte permanent bildtillgänglighet.

## `the-secret-authority-that-proves-you.94c08ea2`

- en: The secret authority that proves you control the account. Whoever controls the keys controls the account.
- pt-BR: A autoridade secreta que prova que você controla a conta. Quem controla as chaves controla a conta.
- es: La autoridad secreta que demuestra que controlas la cuenta. Quien controla las claves controla la cuenta.
- fr: L’autorité secrète qui prouve que vous contrôlez le compte. Qui contrôle les clés contrôle le compte.
- de: Die geheime Befugnis, die beweist, dass du das Konto kontrollierst. Wer die Schlüssel kontrolliert, kontrolliert das Konto.
- ja: アカウントを支配していることを証明する秘密の権限です。鍵を支配する人が、アカウントを支配します。
- ko: 계정을 통제한다는 것을 증명하는 비밀 권한입니다. 키를 통제하는 쪽이 계정을 통제합니다.
- zh-CN: 证明你控制该账户的秘密权限。谁控制密钥，谁就控制账户。
- hi: वह गुप्त अथॉरिटी जो साबित करती है कि आप खाता नियंत्रित करते हैं। जिसके पास की (keys) हैं, उसके पास खाता है।
- ar: السلطة السرية التي تثبت أنك تتحكم في الحساب. من يتحكم في المفاتيح يتحكم في الحساب.
- sv: Den hemliga behörighet som bevisar att du styr kontot. Den som styr nycklarna styr kontot.

## `the-server-side-part-of-an-applicati.d228df9c`

- en: The server-side part of an application where secrets and authoritative order checks belong.
- pt-BR: A parte do aplicativo que fica no servidor, onde devem estar os segredos e as conferências oficiais do pedido.
- es: La parte de servidor de una aplicación, donde corresponden los secretos y las revisiones autoritativas del pedido.
- fr: La partie serveur d’une application, là où les secrets et les vérifications de commande qui font autorité doivent se trouver.
- de: Der serverseitige Teil einer Anwendung, in den Geheimnisse und die maßgeblichen Bestellprüfungen gehören.
- ja: 秘密と、正規の注文確認が属する、アプリケーションのサーバー側です。
- ko: 비밀과 기준이 되는 주문 확인이 있어야 할, 애플리케이션의 서버 쪽입니다.
- zh-CN: 应用中存放秘密和权威订单检查的服务器端部分。
- hi: ऐप्लिकेशन का सर्वर-पक्ष, जहाँ सीक्रेट (secret) और आधिकारिक ऑर्डर जाँच रहती हैं।
- ar: جزء التطبيق على الخادم حيث تنتمي الأسرار وفحوص الطلب المعتمدة.
- sv: Den serversidiga delen av en applikation där hemligheter och auktoritativa orderkontroller hör hemma.

## `the-share-of-the-broker-s-total-debt.ff3778fe`

- en: The share of the broker’s total debt that must be covered. Below it, the broker can’t make new loans or receive fees.
- pt-BR: A parte da dívida total do broker que precisa estar coberta. Abaixo dela, o broker não pode fazer novos empréstimos nem receber tarifas.
- es: La parte de la deuda total del broker que debe estar cubierta. Por debajo, el broker no puede hacer préstamos nuevos ni recibir comisiones.
- fr: La part de la dette totale du broker qui doit être couverte. En dessous, le broker ne peut ni accorder de nouveaux prêts ni recevoir de frais.
- de: Der Anteil an der Gesamtschuld des Brokers, der gedeckt sein muss. Darunter kann der Broker keine neuen Kredite vergeben und keine Gebühren erhalten.
- ja: ブローカーの債務総額のうち、カバーされていなければならない割合。これを下回ると、ブローカーは新規ローンを出せず、手数料も受け取れません。
- ko: 브로커의 총부채 중 보전되어야 하는 비율. 이보다 낮으면 브로커는 새 대출을 내거나 수수료를 받을 수 없습니다.
- zh-CN: 经纪人总债务中必须被覆盖的比例。低于这个比例，经纪人不能发放新贷款，也不能收取费用。
- hi: ब्रोकर के कुल कर्ज़ का वह हिस्सा जो कवर होना ज़रूरी है। इससे नीचे होने पर ब्रोकर नए लोन नहीं दे सकता और फ़ीस नहीं ले सकता।
- ar: الجزء من إجمالي دين الوسيط الذي يجب تغطيته. وتحته لا يستطيع الوسيط منح قروض جديدة ولا تلقي الرسوم.
- sv: Andelen av brokerns totala skuld som måste täckas. Under den kan brokern inte ge nya lån eller ta emot avgifter.

## `the-website-says-nobody-can-alter-th.18cab641`

- en: The website says nobody can alter the asset because master signing is disabled. Your map shows a regular key. Replace the claim with an accurate statement of the enabled routes and remaining capabilities. You do not have enough evidence to claim nobody knows a key, or to certify the team storage practices.
- pt-BR: O site diz que ninguém pode alterar o ativo porque o master signing está desativado. Seu mapa mostra uma regular key. Substitua a afirmação por um relato preciso dos caminhos ativados e das capacidades que permanecem. Você não tem evidência suficiente para afirmar que ninguém conhece uma chave, nem para certificar as práticas de armazenamento da equipe.
- es: El sitio dice que nadie puede alterar el activo porque la firma maestra está desactivada. Tu mapa muestra una clave regular. Reemplaza la afirmación por un enunciado preciso de las vías habilitadas y de las capacidades que quedan. No tienes evidencia suficiente para afirmar que nadie conoce una clave, ni para certificar las prácticas de almacenamiento del equipo.
- fr: Le site dit que personne ne peut modifier l’actif parce que la signature master est désactivée. Votre carte montre une regular key. Remplacez l’affirmation par un énoncé exact des voies activées et des capacités qui restent. Vous n’avez pas assez de preuves pour affirmer que personne ne connaît une clé, ni pour certifier les pratiques de stockage de l’équipe.
- de: Die Website sagt, niemand könne das Asset ändern, weil Master-Signieren deaktiviert ist. Deine Karte zeigt einen Regular Key. Ersetze die Behauptung durch eine genaue Aussage über die aktivierten Wege und die verbleibenden Fähigkeiten. Du hast nicht genug Nachweise, um zu behaupten, niemand kenne einen Schlüssel, oder um die Aufbewahrungspraxis des Teams zu bescheinigen.
- ja: ウェブサイトは、マスター署名が無効なので誰も資産を変えられないと言います。あなたの地図にはレギュラーキー（regular key）があります。その主張を、有効な経路と残る能力の正確な記述に置き換えてください。誰も鍵を知らないと主張したり、チームの秘密情報の保管方法を認定したりするには、証拠が不十分です。
- ko: 웹사이트는 마스터 서명이 꺼져 있으니 아무도 자산을 바꿀 수 없다고 말합니다. 당신의 지도에는 레귤러 키(regular key)가 있습니다. 그 주장을, 켜진 경로와 남은 능력을 정확히 말한 것으로 바꾸세요. 아무도 키를 모른다고 주장하거나 팀의 보관 관행을 인증할 증거는 충분하지 않습니다.
- zh-CN: 网站说，因为主密钥签名已禁用，所以没有人能改动这项资产。你的图上有一把常规密钥（regular key）。用对已启用途径和剩余能力的准确陈述替换这个说法。你没有足够的证据声称没有人知道一把密钥，也不能认证团队的保管做法。
- hi: वेबसाइट कहती है कि मास्टर साइनिंग (master signing) बंद होने से कोई परिसंपत्ति नहीं बदल सकता। आपका नक्शा रेगुलर की (regular key) दिखाता है। दावे को चालू मार्गों और बची क्षमताओं के सटीक कथन से बदलें। यह दावा करने के लिए पर्याप्त साक्ष्य नहीं कि कोई की (key) नहीं जानता, या टीम की भंडारण प्रथाएँ प्रमाणित करने के लिए।
- ar: يقول الموقع إن لا أحد يستطيع تغيير الأصل لأن التوقيع بالمفتاح الرئيسي (master key) معطّل. تُظهر خريطتك مفتاحاً عادياً (regular key). استبدل الادعاء ببيان دقيق للمسارات المفعّلة والقدرات المتبقية. ليس لديك دليل كافٍ لتدّعي أن لا أحد يعرف مفتاحاً، أو لتشهد على ممارسات تخزين الفريق.
- sv: Webbplatsen säger att ingen kan ändra tillgången för att mastersignering är inaktiverad. Din karta visar en regular key. Ersätt påståendet med ett korrekt uttalande om de aktiverade vägarna och kvarvarande förmågor. Du har inte tillräckliga bevis för att påstå att ingen känner till en nyckel, eller för att intyga teamets lagringsrutiner.

## `think-of-xrpl-as-the-shared-database.0c61a794`

- en: Think of XRPL as the shared database underneath the apps. Xaman, exchanges, explorers, games, and marketplaces are interfaces. The ledger’s the record they’re reading and writing to.
- pt-BR: Pense no XRPL como o banco de dados compartilhado por baixo dos aplicativos. Xaman, corretoras, explorers, jogos e marketplaces são interfaces. O ledger é o registro que eles leem e no qual escrevem.
- es: Piensa en XRPL como la base de datos compartida que está debajo de las apps. Xaman, los exchanges, los exploradores, los juegos y los mercados son interfaces. El ledger es el registro que leen y en el que escriben.
- fr: Voyez XRPL comme la base de données partagée sous les applications. Xaman, les plateformes d’échange, les explorateurs, les jeux et les places de marché sont des interfaces. Le registre est l’enregistrement qu’ils lisent et dans lequel ils écrivent.
- de: Stell dir XRPL als die gemeinsame Datenbank unter den Apps vor. Xaman, Börsen, Explorer, Spiele und Marktplätze sind Oberflächen. Das Ledger ist der Datensatz, den sie lesen und in den sie schreiben.
- ja: XRPLを、アプリの下にある共有データベースだと考えてください。Xaman、取引所、エクスプローラー、ゲーム、マーケットプレイスは画面です。レジャーが、それらが読み書きしている記録です。
- ko: XRPL을 앱 아래의 공유 데이터베이스로 생각하세요. Xaman, 거래소, 탐색기, 게임, 마켓플레이스는 인터페이스입니다. 원장이 그들이 읽고 쓰는 기록입니다.
- zh-CN: 把 XRPL 想成应用底下的共享数据库。Xaman、交易所、账本浏览器（explorer）、游戏和市场都是界面。账本才是它们正在读取和写入的记录。
- hi: XRPL को ऐप के नीचे साझा डेटाबेस मानें। Xaman, एक्सचेंज, एक्सप्लोरर, गेम और मार्केटप्लेस इंटरफ़ेस हैं। लेजर वह रिकॉर्ड है जिसे वे पढ़ और लिख रहे हैं।
- ar: فكّر في XRPL كقاعدة البيانات المشتركة تحت التطبيقات. Xaman والمنصات والمستكشفون والألعاب والأسواق واجهات. السجل هو القيد الذي تقرأه هذه الواجهات وتكتب إليه.
- sv: Tänk på XRPL som den delade databasen under apparna. Xaman, börser, explorers, spel och marknadsplatser är gränssnitt. Ledger är den post de läser från och skriver till.

## `this-is-an-inspection-exercise-not-a.3723d0c3`

- en: This is an inspection exercise, not a blackholing recipe. Do not disable keys, set irreversible flags or remove signers while following this lesson.
- pt-BR: Este é um exercício de inspeção, não uma receita de blackholing. Não desative chaves, não defina flags irreversíveis nem remova signatários enquanto segue esta lição.
- es: Este es un ejercicio de inspección, no una receta de blackholing. No desactives claves, no pongas flags irreversibles ni quites firmantes mientras sigues esta lección.
- fr: C’est un exercice d’inspection, pas une recette de blackholing. Ne désactivez pas de clés, ne posez pas de flags irréversibles et ne retirez pas de signataires en suivant cette leçon.
- de: Das ist eine Prüfübung, kein Blackholing-Rezept. Deaktiviere keine Schlüssel, setze keine unumkehrbaren Flags und entferne keine Signer, während du dieser Lektion folgst.
- ja: これは点検の演習であり、ブラックホール化（blackholing）の手順書ではありません。このレッスンに従いながら、鍵を無効にしたり、取り消せないフラグ（flags）を設定したり、署名者を外したりしないでください。
- ko: 이것은 점검 연습이지 블랙홀화(blackholing) 실행 안내이 아닙니다. 이 레슨을 따라가며 키를 끄거나, 되돌릴 수 없는 플래그를 설정하거나, 서명자를 제거하지 마세요.
- zh-CN: 这是一次检查练习，不是黑洞化（blackholing）的做法。跟随这一课时，不要禁用密钥、设置不可逆标志（flags），或移除签名者。
- hi: यह जाँच अभ्यास है, ब्लैकहोलिंग (blackholing) की विधि नहीं। इस पाठ का पालन करते हुए न तो की (keys) बंद करें, न अपरिवर्तनीय फ़्लैग (flags) सेट करें, न साइनर (signer) हटाएँ।
- ar: هذا تمرين فحص، لا وصفة للثقب الأسود (blackholing). لا تعطّل المفاتيح ولا تضبط أعلاماً (flags) لا رجعة فيها ولا تُزِل الموقّعين أثناء اتباع هذا الدرس.
- sv: Detta är en granskningsövning, inte ett blackholing-recept. Inaktivera inte nycklar, sätt inte oåterkalleliga flaggor och ta inte bort signerare medan du följer den här lektionen.

## `this-lesson-follows-the-classic-trus.fc252c0f`

- en: This lesson follows the classic trust-line token model. XRPL also has Multi-Purpose Tokens (MPTs), with different identifiers and capabilities. Choose the standard deliberately and check the intended network and wallet support before following a tutorial. These lessons do not create either kind of token.
- pt-BR: Esta lição segue o modelo clássico de token de trust line. O XRPL também tem Multi-Purpose Tokens (MPTs), com identificadores e capacidades diferentes. Escolha o padrão deliberadamente e confira a rede pretendida e o suporte da carteira antes de seguir um tutorial. Estas lições não criam nenhum dos dois tipos de token.
- es: Esta lección sigue el modelo clásico de token de línea de confianza. XRPL también tiene Multi-Purpose Tokens (MPTs), con identificadores y capacidades distintos. Elige el estándar de forma deliberada y comprueba la red prevista y el soporte de la billetera antes de seguir un tutorial. Estas lecciones no crean ninguno de los dos tipos de token.
- fr: Cette leçon suit le modèle classique du jeton de trust line. XRPL a aussi les Multi-Purpose Tokens (MPTs), avec des identifiants et des capacités différents. Choisissez le standard délibérément, et vérifiez le réseau prévu et le support du portefeuille avant de suivre un tutoriel. Ces leçons ne créent ni l’un ni l’autre type de jeton.
- de: Diese Lektion folgt dem klassischen Trust-Line-Token-Modell. XRPL hat auch Multi-Purpose Tokens (MPTs), mit anderen Kennungen und Fähigkeiten. Wähl den Standard bewusst und prüfe das beabsichtigte Netzwerk und die Wallet-Unterstützung, bevor du einem Tutorial folgst. Diese Lektionen erstellen keine der beiden Token-Arten.
- ja: このレッスンは、従来のトラストライン（trust line）トークンのモデルに従います。XRPLには、識別子と機能が異なるMulti-Purpose Tokens（MPTs）もあります。標準は意図して選び、チュートリアルに従う前に、意図したネットワークとウォレットの対応を確認してください。これらのレッスンは、どちらの種類のトークンも作りません。
- ko: 이 레슨은 고전적인 트러스트 라인 토큰 모델을 따릅니다. XRPL에는 식별자와 능력이 다른 Multi-Purpose Tokens(MPTs)도 있습니다. 표준을 의도적으로 고르고, 튜토리얼을 따르기 전에 의도한 네트워크와 지갑 지원을 확인하세요. 이 레슨들은 어느 종류의 토큰도 만들지 않습니다.
- zh-CN: 这一课遵循经典的信任线（trust line）代币模型。XRPL 还有多用途代币（MPTs），标识和能力都不同。请有意选择标准，并在跟随教程之前检查目标网络和钱包支持。这些课不会创建其中任何一种代币。
- hi: यह पाठ क्लासिक ट्रस्ट-लाइन (trust line) टोकन मॉडल का पालन करता है। XRPL में Multi-Purpose Tokens (MPTs) भी हैं, जिनके पहचानकर्ता और क्षमताएँ अलग हैं। मानक जानबूझकर चुनें और ट्यूटोरियल से पहले इच्छित नेटवर्क तथा वॉलेट समर्थन जाँचें। ये पाठ दोनों में से किसी प्रकार का टोकन नहीं बनाते।
- ar: يتبع هذا الدرس نموذج رمز خط الثقة (trust line) الكلاسيكي. لدى XRPL أيضاً رموز متعددة الأغراض (MPTs)، بمعرّفات وقدرات مختلفة. اختر المعيار عمداً وتحقق من الشبكة المقصودة ودعم المحفظة قبل اتباع درس. هذه الدروس لا تنشئ أياً من نوعي الرمز.
- sv: Den här lektionen följer den klassiska trust-line-tokenmodellen. XRPL har också Multi-Purpose Tokens (MPT:er), med andra identifierare och förmågor. Välj standarden medvetet och kontrollera det avsedda nätverket och plånboksstödet innan du följer en handledning. De här lektionerna skapar ingen av de två tokensorterna.

## `total-balance-is-not-the-same-as-xrp.cd4ebe84`

- en: Total balance is not the same as XRP available above reserve and fee needs. Check the exact result and current reserve rules before changing unrelated settings.
- pt-BR: O saldo total não é o mesmo que o XRP disponível acima da reserva e das necessidades de taxa. Confira o resultado exato e as regras atuais de reserva antes de mudar configurações sem relação.
- es: El saldo total no es lo mismo que el XRP disponible por encima de la reserva y de lo que exige el costo. Revisa el resultado exacto y las reglas actuales de reserva antes de cambiar ajustes que no tienen que ver.
- fr: Le solde total n’est pas la même chose que le XRP disponible au-dessus des besoins de réserve et de frais. Vérifiez le résultat exact et les règles de réserve actuelles avant de changer des réglages sans lien.
- de: Der Gesamtsaldo ist nicht dasselbe wie XRP, das über Reserve- und Gebührenbedarf hinaus verfügbar ist. Prüfe das genaue Ergebnis und die aktuellen Reserveregeln, bevor du unabhängige Einstellungen änderst.
- ja: 合計残高は、リザーブ（reserve）と手数料の必要を上回って使えるXRPと同じではありません。無関係な設定を変える前に、正確な結果と現在のリザーブ規則を確認してください。
- ko: 총잔액은 준비금과 수수료에 필요한 양을 뺀 뒤 쓸 수 있는 XRP와 같지 않습니다. 관계없는 설정을 바꾸기 전에 정확한 결과와 현재 준비금 규칙을 확인하세요.
- zh-CN: 总余额并不等于扣除准备金（reserve）和费用需要之后可用的 XRP。在更改无关的设置之前，请检查确切结果和当前准备金规则。
- hi: कुल बैलेंस उस XRP के समान नहीं जो रिज़र्व (reserve) और फ़ीस ज़रूरतों के ऊपर उपलब्ध है। असंबंधित सेटिंग बदलने से पहले सटीक परिणाम और वर्तमान रिज़र्व नियम जाँचें।
- ar: الرصيد الكلي ليس نفسه XRP المتاح فوق حاجات الاحتياطي (reserve) والرسم. تحقق من النتيجة بالضبط وقواعد الاحتياطي الحالية قبل تغيير إعدادات غير ذات صلة.
- sv: Totalsaldot är inte samma sak som XRP som finns tillgängligt över reserv- och avgiftsbehov. Kontrollera det exakta resultatet och aktuella reservregler innan du ändrar orelaterade inställningar.

## `transfer-fee.3a7f5395`

- en: Transfer Fee
- pt-BR: Taxa de transferência
- es: Comisión de transferencia
- fr: Frais de transfert
- de: Transfergebühr
- ja: 移転手数料
- ko: 전송 수수료
- zh-CN: 转让费
- hi: ट्रांसफ़र फ़ीस (transfer fee)
- ar: رسم النقل
- sv: Överföringsavgift

## `trust-line.ecacf5fe`

- en: Trust line
- pt-BR: (same as English)
- es: Línea de confianza
- fr: (same as English)
- de: Trust Line
- ja: トラストライン（trust line）
- ko: 트러스트 라인
- zh-CN: 信任线（trust line）
- hi: ट्रस्ट लाइन (trust line)
- ar: خط ثقة (trust line)
- sv: (same as English)

## `trust-lines.145a705b`

- en: Trust lines
- pt-BR: (same as English)
- es: Líneas de confianza
- fr: (same as English)
- de: Trust Lines
- ja: トラストライン（trust line）
- ko: 트러스트 라인
- zh-CN: 信任线（trust line）
- hi: ट्रस्ट लाइनें (trust lines)
- ar: خطوط الثقة (trust line)
- sv: (same as English)

## `trust-lines.d4c063e8`

- en: Trust lines:
- pt-BR: (same as English)
- es: Líneas de confianza:
- fr: Trust lines :
- de: Trust Lines:
- ja: トラストライン（trust line）：
- ko: 트러스트 라인:
- zh-CN: 信任线（trust line）：
- hi: ट्रस्ट लाइनें (trust lines):
- ar: خطوط الثقة (trust line):
- sv: (same as English)

## `trust-lines.fdb24683`

- en: {s1}Trust lines
- pt-BR: (same as English)
- es: {s1}Líneas de confianza
- fr: (same as English)
- de: {s1}Trust Lines
- ja: {s1}トラストライン（trust line）
- ko: {s1}트러스트 라인
- zh-CN: {s1}信任线（trust line）
- hi: {s1}ट्रस्ट लाइनें (trust lines)
- ar: {s1}خطوط الثقة (trust line)
- sv: (same as English)

## `trustline-usually-required.cb68ce8d`

- en: Trustline usually required
- pt-BR: Trustline geralmente necessária
- es: Suele requerirse una línea de confianza
- fr: Trustline en général exigée
- de: Trustline gewöhnlich nötig
- ja: 通常はトラストライン（trust line）が必要
- ko: 보통 트러스트 라인이 필요합니다
- zh-CN: 通常需要信任线（trust line）
- hi: ट्रस्टलाइन (trustline) आमतौर पर ज़रूरी
- ar: خط الثقة (trust line) مطلوب عادة
- sv: Trustline krävs oftast

## `trustline-visualizer.1fb70a8d`

- en: Trustline visualizer
- pt-BR: Visualizador de trustline
- es: Visualizador de línea de confianza
- fr: Visualiseur de trustline
- de: Trustline-Darstellung
- ja: トラストライン（trust line）の可視化
- ko: 트러스트 라인 시각화
- zh-CN: 信任线（trust line）示意
- hi: ट्रस्टलाइन (trustline) विज़ुअलाइज़र
- ar: عارض خط الثقة (trust line)
- sv: Trustline-visualisering

## `trustline.9ba9cbe8`

- en: Trustline
- pt-BR: (same as English)
- es: Línea de confianza
- fr: (same as English)
- de: (same as English)
- ja: トラストライン（trust line）
- ko: 트러스트 라인
- zh-CN: 信任线（trust line）
- hi: ट्रस्टलाइन (trustline)
- ar: خط ثقة (trust line)
- sv: (same as English)

## `trustlines.57b2be31`

- en: Trustlines
- pt-BR: (same as English)
- es: Líneas de confianza
- fr: (same as English)
- de: (same as English)
- ja: トラストライン（trust line）
- ko: 트러스트 라인
- zh-CN: 信任线（trust line）
- hi: ट्रस्टलाइनें (trustlines)
- ar: خطوط الثقة (trust line)
- sv: (same as English)

## `trustset-creates-or-modifies-a-trust.a6fb1a7c`

- en: TrustSet creates or modifies a trust-line relationship. Its LimitAmount identifies the currency, the counterparty issuer and the limit. Native XRP does not use trust lines. This lesson covers trust-line tokens, not MPT authorization.
- pt-BR: TrustSet cria ou modifica uma relação de trust line. O LimitAmount dele identifica a moeda, o emissor contraparte e o limite. O XRP nativo não usa trust lines. Esta lição cobre tokens de trust line, não autorização de MPT.
- es: TrustSet crea o modifica una relación de línea de confianza. Su LimitAmount identifica la moneda, el emisor contraparte y el límite. El XRP nativo no usa líneas de confianza. Esta lección cubre tokens de línea de confianza, no la autorización de MPT.
- fr: TrustSet crée ou modifie une relation de trust line. Son LimitAmount identifie la devise, l’émetteur contrepartie et la limite. Le XRP natif n’utilise pas de trust lines. Cette leçon couvre les jetons de trust line, pas l’autorisation MPT.
- de: TrustSet erstellt oder ändert eine Trust-Line-Beziehung. Sein LimitAmount nennt die Währung, den Gegenpartei-Emittenten und das Limit. Natives XRP nutzt keine Trust Lines. Diese Lektion behandelt Trust-Line-Token, nicht die MPT-Autorisierung.
- ja: TrustSetは、トラストライン（trust line）の関係を作るか変更します。そのLimitAmountは、通貨、相手の発行者、上限を識別します。ネイティブのXRPはトラストラインを使いません。このレッスンが扱うのはトラストライントークンであり、MPTの認可ではありません。
- ko: TrustSet은 트러스트 라인(trust line) 관계를 만들거나 수정합니다. LimitAmount가 통화, 상대 발행자, 한도를 식별합니다. 네이티브 XRP는 트러스트 라인을 쓰지 않습니다. 이 레슨은 트러스트 라인 토큰을 다루며, MPT 승인이 아닙니다.
- zh-CN: TrustSet 创建或修改一条信任线（trust line）关系。它的 LimitAmount 标识货币、对方发行方和限额。原生 XRP 不使用信任线（trust line）。这一课讲的是信任线代币，不是 MPT 授权。
- hi: TrustSet ट्रस्ट-लाइन (trust line) संबंध बनाता या बदलता है। उसका LimitAmount मुद्रा, प्रतिपक्ष जारीकर्ता (issuer) और लिमिट (limit) पहचानता है। मूल XRP ट्रस्ट लाइन का उपयोग नहीं करता। यह पाठ ट्रस्ट-लाइन टोकन कवर करता है, MPT ऑथराइज़ेशन (authorization) नहीं।
- ar: ينشئ TrustSet علاقة خط ثقة (trust line) أو يعدّلها. يحدّد LimitAmount العملة والمُصدِر (issuer) المقابل والحد. لا يستخدم XRP الأصلي خطوط الثقة. يغطي هذا الدرس رموز خط الثقة، لا تفويض MPT.
- sv: TrustSet skapar eller ändrar en trust-line-relation. Dess LimitAmount identifierar valutan, motparts-emittenten och limiten. Native XRP använder inte trust lines. Den här lektionen täcker trust-line-tokens, inte MPT-auktorisering.

## `two-of-three-signers-exist-alongside.90b1f87d`

- en: Two-of-three signers exist alongside an enabled regular key. Is every action forced through two people?
- pt-BR: Há signatários em esquema dois de três junto com uma regular key ativada. Toda ação é forçada a passar por duas pessoas?
- es: Hay firmantes de dos de tres junto a una clave regular habilitada. ¿Cada acción está obligada a pasar por dos personas?
- fr: Un dispositif exigeant deux signataires sur trois coexiste avec une regular key activée. Chaque action doit-elle obligatoirement être autorisée par deux personnes ?
- de: Neben einer Signierkonfiguration, die zwei von drei Signaturen erfordert, besteht ein aktivierter Regular Key. Müssen deshalb wirklich alle Aktionen von zwei Personen autorisiert werden?
- ja: 3人中2人の署名を必要とする設定と、有効なレギュラーキー（regular key）が併存しています。すべての操作に必ず2人が必要ですか？
- ko: 서명자 3명 중 2명의 서명이 필요한 구성과 활성화된 레귤러 키(regular key)가 함께 있습니다. 모든 동작에 반드시 두 사람의 서명이 필요한가요?
- zh-CN: 三取二的签名者旁边还有一把已启用的常规密钥（regular key）。是不是每一个动作都被强制经过两个人？
- hi: तीन में से दो साइनरों (signer) की आवश्यकता वाली व्यवस्था के साथ एक चालू रेगुलर की (regular key) भी मौजूद है। क्या हर कार्रवाई के लिए दो लोगों की मंज़ूरी अनिवार्य है?
- ar: توجد قائمة اثنين من ثلاثة إلى جانب مفتاح عادي (regular key) مفعّل. هل تُفرض كل عملية عبر شخصين؟
- sv: Två-av-tre-signerare finns tillsammans med en aktiverad regular key. Tvingas varje åtgärd genom två personer?

## `usage.slippage.copy`

- en: Trade size is {pct}% of the selected pool side before a {fee}% fee.
- pt-BR: O tamanho da operação é {pct}% do lado selecionado do pool antes de uma taxa de {fee}%.
- es: El tamaño de la operación es el {pct}% del lado del pool seleccionado antes de una comisión del {fee}%.
- fr: La taille de l’échange représente {pct}% de la réserve de l’actif sélectionné dans le pool, avant des frais de {fee}%.
- de: Vor Anwendung der Gebühr von {fee}% entspricht die Handelsgröße {pct}% des Guthabens auf der gewählten Poolseite.
- ja: 手数料 {fee}% を適用する前の取引量は、選択したプール側の資産残高の {pct}% です。
- ko: 거래 크기는 {fee}% 수수료 전, 선택한 풀 한쪽의 {pct}%입니다.
- zh-CN: 交易规模是所选池一侧的 {pct}%，这是在 {fee}% 费用之前。
- hi: ट्रेड का आकार चुने गए पूल पक्ष का {pct}% है, {fee}% फ़ीस से पहले।
- ar: حجم الصفقة يساوي {pct}% من جانب المجمع المختار قبل رسم {fee}%.
- sv: Affärsstorleken är {pct} % av den valda poolsidan före en avgift på {fee} %.

## `use-separate-test-accounts-and-a-non.d2a66d3c`

- en: Use separate test accounts and a non-production network. Rehearse rejected signatures, expiry, insufficient funds/reserve, wrong network, unavailable RPC and duplicate callbacks. Keep secrets outside frontend assets and logs. Verify current wallet support and amendment availability for the actual network; a documentation page is not evidence of activation everywhere.
- pt-BR: Use contas de teste separadas e uma rede que não seja de produção. Ensaie assinaturas rejeitadas, expiração, fundos/reserva insuficientes, rede errada, RPC indisponível e callbacks duplicados. Mantenha segredos fora dos arquivos de frontend e dos logs. Verifique o suporte atual da carteira e a disponibilidade do amendment para a rede real; uma página de documentação não é evidência de ativação em todo lugar.
- es: Usa cuentas de prueba separadas y una red que no sea de producción. Ensaya firmas rechazadas, vencimiento, fondos o reserva insuficientes, red incorrecta, RPC no disponible y callbacks duplicados. Mantén los secretos fuera de los archivos del frontend y de los registros. Verifica el soporte actual de la billetera y la disponibilidad de la enmienda en la red real; una página de documentación no es evidencia de activación en todas partes.
- fr: Utilisez des comptes de test séparés et un réseau hors production. Répétez les signatures refusées, l’expiration, les fonds ou la réserve insuffisants, le mauvais réseau, un RPC indisponible et les callbacks en double. Gardez les secrets hors des fichiers d’interface et des journaux. Vérifiez le support actuel du portefeuille et la disponibilité de l’amendment pour le réseau réel ; une page de documentation n’est pas une preuve d’activation partout.
- de: Nutze getrennte Testkonten und ein Netzwerk, das nicht der Produktion dient. Probiere abgelehnte Signaturen, Ablauf, unzureichende Mittel oder Reserve, falsches Netzwerk, nicht verfügbares RPC und doppelte Callbacks. Halt Geheimnisse außerhalb von Frontend-Dateien und Protokollen. Prüfe die aktuelle Wallet-Unterstützung und die Amendment-Verfügbarkeit für das tatsächliche Netzwerk; eine Dokumentationsseite ist kein Nachweis für Aktivierung überall.
- ja: 別のテストアカウントと、本番以外のネットワークを使ってください。拒否された署名、期限切れ、資金またはリザーブ（reserve）の不足、誤ったネットワーク、利用できないRPC、重複コールバックをリハーサルします。秘密はフロントエンドの資産とログの外に置いてください。実際のネットワークについて、現行のウォレット対応とamendmentの可用性を確認してください。文書のページは、どこでも有効になった証拠ではありません。
- ko: 별도의 테스트 계정과 비운영 네트워크를 사용하세요. 거절된 서명, 만료, 부족한 자금/준비금, 잘못된 네트워크, 이용할 수 없는 RPC, 중복 콜백을 연습하세요. 비밀은 프론트엔드 자산과 로그 밖에 두세요. 실제 네트워크에 대해 현재 지갑 지원과 아멘드먼트 이용 가능 여부를 확인하세요. 문서 페이지는 모든 곳에서 활성화되었다는 증거가 아닙니다.
- zh-CN: 使用单独的测试账户和非生产网络。演练被拒绝的签名、过期、资金/准备金（reserve）不足、错误网络、RPC 不可用和重复回调（callback）。把秘密留在前端资源和日志之外。核对实际网络上当前的钱包支持和修正案（amendment）可用性；一个文档页面并不是处处都已激活的证据。
- hi: अलग परीक्षण खाते और गैर-उत्पादन नेटवर्क इस्तेमाल करें। अस्वीकृत सिग्नेचर (signature), समाप्ति, अपर्याप्त धन/रिज़र्व (reserve), गलत नेटवर्क, अनुपलब्ध RPC और दोहरे कॉलबैक (callback) का अभ्यास करें। सीक्रेट (secret) फ़्रंटएंड एसेट और लॉग से बाहर रखें। वास्तविक नेटवर्क के लिए वर्तमान वॉलेट समर्थन और संशोधन उपलब्धता सत्यापित करें; दस्तावेज़ पृष्ठ हर जगह सक्रियण का साक्ष्य नहीं है।
- ar: استخدم حسابات اختبار منفصلة وشبكة غير إنتاجية. تدرّب على التواقيع المرفوضة وانتهاء الصلاحية ونقص الأموال أو الاحتياطي (reserve) والشبكة الخاطئة وRPC غير المتاح والإشعارات الراجعة (callback) المكررة. أبقِ الأسرار خارج ملفات الواجهة الأمامية وسجلات التشغيل. تحقق من دعم المحفظة الحالي وتوفر التعديل (amendment) للشبكة الفعلية؛ وصفحة الوثائق ليست دليلاً على التفعيل في كل مكان.
- sv: Använd separata testkonton och ett nätverk som inte är produktion. Öva avvisade signaturer, utgång, otillräckliga medel/reserv, fel nätverk, otillgänglig RPC och duplicerade callbacks. Håll hemligheter utanför frontend-tillgångar och loggar. Verifiera aktuellt plånboksstöd och amendment-tillgänglighet för det faktiska nätverket; en dokumentationssida är inte bevis för aktivering överallt.

## `use-the-exact-asset-identity-from-le.4fd4d9d1`

- en: Use the exact asset identity from lesson 1. A trust line belongs to the classic fungible-token model; this is not an NFT purchase or native XRP setup. No signing is needed for this worksheet.
- pt-BR: Use a identidade exata do ativo da lição 1. Uma trust line pertence ao modelo clássico de token fungível; isto não é uma compra de NFT nem uma configuração de XRP nativo. Esta ficha não exige assinatura.
- es: Usa la identidad exacta del activo de la lección 1. Una línea de confianza pertenece al modelo clásico de token fungible; esto no es una compra de NFT ni una configuración de XRP nativo. Esta hoja no necesita firma.
- fr: Utilisez l’identité d’actif exacte de la leçon 1. Une trust line appartient au modèle classique du jeton fongible ; ce n’est pas un achat de NFT ni un montage de XRP natif. Aucune signature n’est nécessaire pour cette feuille.
- de: Nutze die genaue Asset-Identität aus Lektion 1. Eine Trust Line gehört zum klassischen Modell fungibler Token; das ist kein NFT-Kauf und kein Aufbau für natives XRP. Für dieses Arbeitsblatt ist kein Signieren nötig.
- ja: レッスン1の正確な資産の識別情報を使ってください。トラストライン（trust line）は、従来の代替可能トークンのモデルに属します。これはNFTの購入でも、ネイティブXRPの設定でもありません。このワークシートに署名は不要です。
- ko: 레슨 1의 정확한 자산 정체성을 사용하세요. 트러스트 라인(trust line)은 고전적인 대체 가능 토큰 모델에 속합니다. 이것은 NFT 구매나 네이티브 XRP 설정이 아닙니다. 이 작업지에는 서명이 필요 없습니다.
- zh-CN: 使用第 1 课的确切资产身份。信任线（trust line）属于经典的同质化代币模型；这不是购买 NFT，也不是原生 XRP 的设置。这份工作表不需要签名。
- hi: पाठ 1 की सटीक परिसंपत्ति पहचान इस्तेमाल करें। ट्रस्ट लाइन (trust line) क्लासिक फ़ंजिबल (fungible) टोकन मॉडल की है; यह NFT खरीद या मूल XRP सेटअप नहीं है। इस वर्कशीट के लिए साइनिंग (signing) की ज़रूरत नहीं।
- ar: استخدم هوية الأصل بالضبط من الدرس 1. ينتمي خط الثقة (trust line) إلى نموذج الرمز القابل للاستبدال (fungible) الكلاسيكي؛ وهذا ليس شراء NFT ولا إعداد XRP أصلي. لا يلزم توقيع (signing) لورقة العمل هذه.
- sv: Använd den exakta tillgångsidentiteten från lektion 1. En trust line hör till den klassiska fungibla tokenmodellen; detta är inte ett NFT-köp eller en native XRP-uppsättning. Ingen signering behövs för det här arbetsbladet.

## `used-for-reserves-and-transaction-co.64cd2832`

- en: Used for reserves and transaction costs
- pt-BR: Usado para reservas e custos de transação
- es: Se usa para reservas y costos de transacción
- fr: Utilisé pour les réserves et les coûts de transaction
- de: Genutzt für Reserven und Transaktionskosten
- ja: リザーブ（reserve）とトランザクションコストに使われる
- ko: 준비금과 트랜잭션 비용에 사용됩니다
- zh-CN: 用于准备金（reserve）和交易费用
- hi: रिज़र्व (reserve) और लेनदेन लागत के लिए इस्तेमाल
- ar: يُستخدم للاحتياطيات (reserve) وتكاليف المعاملات
- sv: Används för reserver och transaktionskostnader

## `what-a-trustline-doesn-t-mean.c56a66d8`

- en: What a trustline doesn’t mean
- pt-BR: O que uma trustline não significa
- es: Qué no significa una línea de confianza
- fr: Ce qu’une trustline ne signifie pas
- de: Was eine Trustline nicht bedeutet
- ja: トラストライン（trust line）が意味しないこと
- ko: 트러스트 라인(trust line)이 뜻하지 않는 것
- zh-CN: 信任线（trust line）所不表示的含义
- hi: ट्रस्टलाइन (trustline) का अर्थ क्या नहीं है
- ar: ما لا يعنيه خط الثقة (trust line)
- sv: Vad en trustline inte betyder

## `what-does-a-destination-tag-do.850bd82c`

- en: What does a destination tag do?
- pt-BR: O que uma destination tag faz?
- es: ¿Qué hace una etiqueta de destino?
- fr: Que fait un destination tag ?
- de: Was tut ein Destination Tag?
- ja: 宛先タグ（destination tag）は何をしますか？
- ko: 목적지 태그(destination tag)는 무엇을 하나요?
- zh-CN: 目的地标签（destination tag）做什么？
- hi: डेस्टिनेशन टैग (destination tag) क्या करता है?
- ar: ماذا يفعل وسم الوجهة (destination tag)؟
- sv: Vad gör en destination tag?

## `what-s-a-trustline.b2cf3ed9`

- en: What’s a trustline?
- pt-BR: O que é uma trustline?
- es: ¿Qué es una línea de confianza?
- fr: Qu’est-ce qu’une trustline ?
- de: Was ist eine Trustline?
- ja: トラストライン（trust line）とは何ですか？
- ko: 트러스트 라인(trust line)이란 무엇인가요?
- zh-CN: 什么是信任线（trust line）？
- hi: ट्रस्टलाइन (trustline) क्या है?
- ar: ما خط الثقة (trust line)؟
- sv: Vad är en trustline?

## `where-the-network-supports-permissio.1ed55fc2`

- en: Where the network supports permission delegation, an account can authorize another account to perform specified actions. A delegate is not the same as a regular key or a signer on the owner account. Include existing delegation records and their exact permissions in a real authority review; a map containing only three key routes may be incomplete. Check current amendment support and the official permission-specific warnings before using this feature. This course does not configure delegation.
- pt-BR: Onde a rede aceita delegação de permissão, uma conta pode autorizar outra conta a executar ações especificadas. Um delegado não é o mesmo que uma regular key nem um signatário na conta dona. Inclua registros de delegação existentes e as permissões exatas deles numa revisão real de autoridade; um mapa só com três caminhos de chave pode estar incompleto. Confira o suporte atual de amendment e os avisos oficiais específicos da permissão antes de usar este recurso. Este curso não configura delegação.
- es: Donde la red soporta la delegación de permisos, una cuenta puede autorizar a otra cuenta a hacer acciones especificadas. Un delegado no es lo mismo que una clave regular ni que un firmante de la cuenta propietaria. Incluye los registros de delegación existentes y sus permisos exactos en una revisión real de autoridad; un mapa con solo tres vías de clave puede estar incompleto. Revisa el soporte actual de la enmienda y los avisos oficiales propios de cada permiso antes de usar esta función. Este curso no configura la delegación.
- fr: Là où le réseau prend en charge la délégation de permissions, un compte peut autoriser un autre compte à effectuer des actions précisées. Un délégué n’est pas la même chose qu’une regular key, ni qu’un signataire sur le compte propriétaire. Incluez les enregistrements de délégation existants et leurs permissions exactes dans un vrai examen d’autorité ; une carte qui ne contient que trois voies de clés peut être incomplète. Vérifiez le support actuel de l’amendment et les avertissements officiels propres aux permissions avant d’utiliser cette fonction. Ce cours ne configure pas la délégation.
- de: Wo das Netzwerk die Delegation von Berechtigungen unterstützt, kann ein Konto ein anderes Konto autorisieren, festgelegte Aktionen auszuführen. Ein Delegate ist nicht dasselbe wie ein Regular Key oder ein Signer auf dem Eigentümerkonto. Nimm bestehende Delegationsdatensätze und ihre genauen Berechtigungen in eine echte Befugnisprüfung auf; eine Karte mit nur drei Schlüsselwegen kann unvollständig sein. Prüfe die aktuelle Amendment-Unterstützung und die offiziellen Warnungen zu den einzelnen Berechtigungen, bevor du diese Funktion nutzt. Dieser Kurs richtet keine Delegation ein.
- ja: ネットワークが権限の委任に対応している場合、アカウントは別のアカウントに、指定した操作を行うことを認可できます。委任先は、レギュラーキー（regular key）とも、所有者アカウントの署名者とも同じではありません。実際の権限の確認には、既存の委任記録とその正確な権限を含めてください。3つの鍵の経路だけを含む地図は、不完全かもしれません。この機能を使う前に、現行のamendment対応と、公式の権限ごとの警告を確認してください。このコースは委任を設定しません。
- ko: 네트워크가 권한 위임을 지원하면, 계정이 다른 계정에 지정된 동작을 승인할 수 있습니다. 위임받은 계정(delegate)은 레귤러 키(regular key)나 소유자 계정의 서명자와 같지 않습니다. 실제 권한 검토에는 기존 위임 기록과 그 정확한 권한을 넣으세요. 키 경로 세 개만 있는 지도는 불완전할 수 있습니다. 이 기능을 쓰기 전에 현재 아멘드먼트 지원과 공식 권한별 경고를 확인하세요. 이 과정은 위임을 구성하지 않습니다.
- zh-CN: 在网络支持权限委托的地方，一个账户可以授权另一个账户执行指定的动作。受委托账户（delegate）不同于常规密钥（regular key），也不同于所有者账户上的签名者。在真正的权限审查中，要纳入已有的委托记录及其确切权限；一张只含三条密钥途径的图可能是不完整的。使用这项功能之前，请检查当前的修正案（amendment）支持，以及官方针对具体权限的警告。这门课不配置委托。
- hi: जहाँ नेटवर्क अनुमति डेलिगेशन (delegation) का समर्थन करे, एक खाता दूसरे खाते को निर्दिष्ट कार्रवाइयाँ करने के लिए अधिकृत कर सकता है। डेलिगेट (delegate) रेगुलर की (regular key) या मालिक खाते का साइनर (signer) नहीं है। वास्तविक अथॉरिटी समीक्षा में मौजूदा डेलिगेशन रिकॉर्ड और उनकी सटीक अनुमतियाँ शामिल करें; केवल तीन की (key) मार्गों वाला नक्शा अधूरा हो सकता है। इस सुविधा से पहले वर्तमान संशोधन समर्थन और आधिकारिक अनुमति-विशिष्ट चेतावनियाँ जाँचें। यह पाठ्यक्रम डेलिगेशन कॉन्फ़िगर नहीं करता।
- ar: حيث تدعم الشبكة تفويض الصلاحيات، يستطيع حساب أن يأذن لحساب آخر بتنفيذ إجراءات محددة. المفوَّض ليس نفسه المفتاح العادي (regular key) ولا موقّعاً على حساب المالك. أدرج سجلات التفويض القائمة وصلاحياتها بالضبط في مراجعة سلطة حقيقية؛ وقد تكون خريطة فيها ثلاثة مسارات مفاتيح فقط ناقصة. تحقق من دعم التعديل (amendment) الحالي والتحذيرات الرسمية الخاصة بالصلاحية قبل استخدام هذه الميزة. هذه الدورة لا تضبط التفويض.
- sv: Där nätverket stöder behörighetsdelegering kan ett konto auktorisera ett annat konto att utföra angivna åtgärder. En delegat är inte samma sak som en regular key eller en signerare på ägarkontot. Ta med befintliga delegeringsposter och deras exakta behörigheter i en verklig behörighetsgranskning; en karta som bara innehåller tre nyckelvägar kan vara ofullständig. Kontrollera aktuellt amendment-stöd och de officiella behörighetsspecifika varningarna innan du använder den här funktionen. Den här kursen konfigurerar inte delegering.

## `why-some-xrp-stays-reserved.bb60d0fd`

- en: Why some $XRP stays reserved
- pt-BR: Por que parte do $XRP fica reservada
- es: Por qué parte del $XRP queda en reserva
- fr: Pourquoi une partie du $XRP reste réservée
- de: Warum ein Teil von $XRP reserviert bleibt
- ja: 一部の$XRPがリザーブ（reserve）に残る理由
- ko: 일부 $XRP가 준비금으로 남는 이유
- zh-CN: 为什么有一部分 $XRP 会保持被准备金占用
- hi: कुछ $XRP रिज़र्व (reserve) क्यों रहता है
- ar: لماذا يبقى بعض $XRP محجوزاً (reserve)
- sv: Varför en del $XRP förblir reserverat

## `withdrawal-freeze.01e58e5e`

- en: Withdrawal freeze
- pt-BR: Freeze de saque
- es: Congelación de retiros
- fr: Gel des retraits
- de: Auszahlungssperre
- ja: 出金のフリーズ（withdrawal freeze）
- ko: 출금 동결(withdrawal freeze)
- zh-CN: 提现冻结（withdrawal freeze）
- hi: निकासी फ़्रीज़ (withdrawal freeze)
- ar: تجميد السحب (withdrawal freeze)
- sv: Uttagsfrysning

## `write-a-departure-plan-resolve-the-h.e40c2a02`

- en: Write a departure plan: resolve the held balance through a deliberate redemption or transfer decision, then inspect non-default line settings on both sides. Setting the limit to zero alone is not proof the line disappeared. There can still be a balance or other state keeping it present.
- pt-BR: Escreva um plano de saída: resolva o saldo guardado por uma decisão deliberada de resgate ou de transferência e depois inspecione configurações fora do padrão da linha dos dois lados. Definir o limite como zero, sozinho, não prova que a linha sumiu. Ainda pode haver um saldo ou outro estado mantendo ela presente.
- es: Escribe un plan de salida: resuelve el saldo que mantienes con una decisión deliberada de canje o de transferencia, y luego inspecciona los ajustes de línea que no son los predeterminados en los dos lados. Poner el límite en cero, por sí solo, no prueba que la línea haya desaparecido. Todavía puede haber un saldo u otro estado que la mantenga presente.
- fr: Écrivez un plan de départ : résolvez le solde détenu par une décision délibérée de rachat ou de transfert, puis inspectez les réglages de ligne non par défaut des deux côtés. Mettre la limite à zéro seul ne prouve pas que la ligne a disparu. Il peut encore y avoir un solde ou un autre état qui la maintient.
- de: Schreib einen Abgangsplan: löse den gehaltenen Saldo durch eine bewusste Entscheidung zur Einlösung oder Übertragung auf und prüfe dann Trust-Line-Einstellungen, die vom Standardzustand abweichen, auf beiden Seiten. Das Limit allein auf null zu setzen ist kein Beweis, dass die Linie verschwunden ist. Es kann weiterhin einen Saldo oder einen anderen Zustand geben, der sie bestehen lässt.
- ja: 退出計画を書いてください。保有残高を、意図した償還または移転の判断で解消し、その後、両側の既定でないライン設定を調べます。上限をゼロにするだけでは、ラインが消えた証明にはなりません。残高や、他の状態が、まだそれを残していることがあります。
- ko: 떠나는 계획을 쓰세요. 의도적인 상환 또는 전송 결정으로 보유 잔액을 해소한 다음, 양쪽의 기본이 아닌 라인 설정을 살펴보세요. 한도를 0으로 설정한 것만으로 라인이 사라졌다는 증거는 아닙니다. 잔액이나 다른 상태가 라인을 남겨 둘 수 있습니다.
- zh-CN: 写一份离开计划：通过一次有意的赎回或转让决定来处理所持余额，然后检查双方的非默认线设置。单把限额设为零，并不能证明这条线已经消失。仍可能有余额或其他状态使它继续存在。
- hi: प्रस्थान योजना लिखें: रखे बैलेंस को जानबूझकर रिडेम्पशन (redemption) या ट्रांसफ़र निर्णय से सुलझाएँ, फिर दोनों पक्षों की गैर-डिफ़ॉल्ट लाइन सेटिंग जाँचें। अकेले लिमिट (limit) शून्य करना इस बात का प्रमाण नहीं कि लाइन गायब हो गई। बैलेंस या अन्य अवस्था उसे अभी भी रख सकती है।
- ar: اكتب خطة مغادرة: حل الرصيد المحتفَظ به عبر قرار استرداد (redemption) أو نقل متعمد، ثم افحص إعدادات الخط غير الافتراضية على الجانبين. ضبط الحد على صفر وحده ليس برهاناً على أن الخط اختفى. قد يبقى رصيد أو حالة أخرى تبقيه موجوداً.
- sv: Skriv en avvecklingsplan: hantera det innehavda saldot genom ett medvetet inlösen- eller överföringsbeslut, granska sedan icke-standardinställningar på linjen på båda sidor. Att sätta limiten till noll ensamt är inget bevis för att linjen försvann. Det kan fortfarande finnas ett saldo eller annat tillstånd som håller den kvar.

## `write-a-one-page-release-contract-us.4be7eeff`

- en: Write a one-page release contract: user outcome, scope, identities, controls, fees and limitations.
- pt-BR: Escreva um contrato de lançamento de uma página: resultado para o usuário, escopo, identidades, controles, taxas e limitações.
- es: Escribe un contrato de publicación de una página: resultado para el usuario, alcance, identidades, controles, costos y limitaciones.
- fr: Écrivez un contrat de publication d’une page : résultat pour l’utilisateur, périmètre, identités, contrôles, frais et limites.
- de: Schreib einen einseitigen Veröffentlichungsvertrag: Ergebnis für Nutzer, Umfang, Identitäten, Kontrollen, Gebühren und Grenzen.
- ja: 1ページの公開契約を書いてください。利用者の結果、範囲、識別情報、制御、手数料、限界です。
- ko: 한 장짜리 출시 계약을 쓰세요. 사용자 결과, 범위, 정체성, 제어, 수수료, 한계입니다.
- zh-CN: 写一页发布约定：用户结果、范围、身份、控制、费用和限制。
- hi: एक-पृष्ठ रिलीज़ अनुबंध लिखें: उपयोगकर्ता परिणाम, दायरा, पहचान, नियंत्रण, फ़ीस और सीमाएँ।
- ar: اكتب عقد إصدار من صفحة واحدة: نتيجة المستخدم، والنطاق، والهويات، والضوابط، والرسوم، والقيود.
- sv: Skriv ett ensidigt releasekontrakt: användarutfall, omfattning, identiteter, kontroller, avgifter och begränsningar.

## `write-a-redemption-promise-one-credi.303df116`

- en: Write a redemption promise: one credit reserves one eligible seat, subject to the written booking terms. Decide cancellations, expiry, refunds, support and what happens if the club closes. The token protocol does not write or enforce those business terms for you.
- pt-BR: Escreva uma promessa de resgate: um crédito reserva uma vaga elegível, sujeito aos termos escritos do agendamento. Decida cancelamentos, expiração, reembolsos, suporte e o que acontece se o clube fechar. O protocolo do token não escreve nem aplica esses termos de negócio por você.
- es: Escribe una promesa de canje: un crédito aparta un asiento elegible, sujeto a los términos escritos de la reserva. Decide cancelaciones, vencimiento, reembolsos, soporte y qué pasa si el club cierra. El protocolo del token no escribe ni hace cumplir esos términos de negocio por ti.
- fr: Écrivez une promesse de rachat : un crédit réserve une place éligible, selon les conditions de réservation écrites. Décidez les annulations, l’expiration, les remboursements, l’assistance, et ce qui se passe si le club ferme. Le protocole du jeton n’écrit pas ces conditions métier pour vous, et ne les applique pas.
- de: Schreib ein Einlöseversprechen: Ein Credit reserviert einen dafür vorgesehenen Platz gemäß den schriftlichen Buchungsbedingungen. Lege Regeln für Stornierungen, Ablauf, Erstattungen, Support und den Fall fest, dass der Club schließt. Das Token-Protokoll formuliert diese Geschäftsbedingungen nicht für dich und setzt sie auch nicht durch.
- ja: 償還の約束を書いてください。1クレジットは、書かれた予約条件のもとで、対象となる席を1つ予約します。取消、期限、返金、サポート、クラブが閉じたときの扱いを決めてください。トークンの仕組みは、それらの事業条件をあなたのために書いたり、強制したりはしません。
- ko: 상환 약속을 쓰세요. 크레딧 하나는 적힌 예약 조건에 따라 자격 있는 좌석 하나를 예약합니다. 취소, 만료, 환불, 지원, 클럽이 문을 닫으면 어떻게 되는지를 정하세요. 토큰 프로토콜이 그 사업 조건을 대신 쓰거나 집행하지는 않습니다.
- zh-CN: 写一条赎回承诺：一积分预订一个符合条件的席位，并受书面预约条款约束。决定取消、到期、退款、支持和俱乐部关闭时会发生什么。代币协议不会替你写下或强制执行那些业务条款。
- hi: रिडेम्पशन (redemption) वादा लिखें: एक क्रेडिट एक योग्य सीट आरक्षित करता है, लिखित बुकिंग शर्तों के अधीन। रद्दीकरण, समाप्ति, रिफ़ंड, सहायता और यह तय करें कि क्लब बंद हो तो क्या होगा। टोकन प्रोटोकॉल वे व्यावसायिक शर्तें आपके लिए नहीं लिखता या लागू नहीं करता।
- ar: اكتب وعد استرداد (redemption): رصيد واحد يحجز مقعداً مؤهلاً واحداً، وفق شروط الحجز المكتوبة. قرر الإلغاء وانتهاء الصلاحية والمبالغ المعادة والدعم وما يحدث إذا أُغلق النادي. بروتوكول الرمز لا يكتب تلك الشروط التجارية ولا ينفذها لك.
- sv: Skriv ett inlösenlöfte: en kredit reserverar en berättigad plats, med förbehåll för de skriftliga bokningsvillkoren. Bestäm avbokningar, utgång, återbetalningar, support och vad som händer om klubben stänger. Tokenprotokollet skriver eller tillämpar inte de affärsvillkoren åt dig.

## `write-a-user-disclosure-with-three-c.e47148cd`

- en: Write a user disclosure with three columns: capability, present evidence and operating policy. Example: regular key present / observed account field / club says two staff approve its use. Label the last column as policy, not a protocol guarantee.
- pt-BR: Escreva uma divulgação para o usuário com três colunas: capacidade, evidência presente e política operacional. Exemplo: regular key presente / campo da conta observado / o clube diz que dois funcionários aprovam o uso. Rotule a última coluna como política, não como garantia do protocolo.
- es: Escribe una divulgación para el usuario con tres columnas: capacidad, evidencia presente y política de operación. Ejemplo: clave regular presente / campo de cuenta observado / el club dice que dos personas del equipo aprueban su uso. Etiqueta la última columna como política, no como garantía del protocolo.
- fr: Écrivez une divulgation utilisateur avec trois colonnes : capacité, preuve présente et politique de fonctionnement. Exemple : regular key présente / champ de compte observé / le club dit que deux membres du personnel approuvent son usage. Étiquetez la dernière colonne comme politique, pas comme garantie du protocole.
- de: Schreib eine Nutzeroffenlegung mit drei Spalten: Fähigkeit, vorhandener Nachweis und Betriebsrichtlinie. Beispiel: Regular Key vorhanden / beobachtetes Kontofeld / der Club sagt, zwei Mitarbeitende genehmigen seine Nutzung. Kennzeichne die letzte Spalte als Richtlinie, nicht als Protokollgarantie.
- ja: 3つの列で利用者向けの開示を書いてください。能力、現在の証拠、運用方針です。例：レギュラーキー（regular key）がある / 観測したアカウント欄 / クラブは2人のスタッフがその使用を承認すると言う。最後の列は方針であり、プロトコルの保証ではないとラベルしてください。
- ko: 능력, 현재 증거, 운영 정책의 세 열로 사용자 공시를 쓰세요. 예: 레귤러 키(regular key) 있음 / 관찰된 계정 필드 / 클럽은 직원 두 명이 그 사용을 승인한다고 말함. 마지막 열은 정책이라고 표시하세요. 프로토콜 보장이 아닙니다.
- zh-CN: 写一份三列的用户披露：能力、现有证据和运营政策。例如：常规密钥（regular key）存在 / 观察到的账户字段 / 俱乐部说两名工作人员批准其使用。把最后一列标为政策，而不是协议保证。
- hi: तीन कॉलम वाला उपयोगकर्ता खुलासा लिखें: क्षमता, मौजूद साक्ष्य और संचालन नीति। उदाहरण: रेगुलर की (regular key) मौजूद / देखा गया खाता फ़ील्ड / क्लब कहता है कि दो कर्मचारी इसके उपयोग को मंज़ूर करते हैं। अंतिम कॉलम को नीति लिखें, प्रोटोकॉल गारंटी नहीं।
- ar: اكتب إفصاحاً للمستخدم بثلاثة أعمدة: القدرة، والدليل الحاضر، وسياسة التشغيل. مثال: المفتاح العادي (regular key) حاضر / حقل حساب ملحوظ / يقول النادي إن موظفين اثنين يوافقان على استخدامه. سمِّ العمود الأخير سياسة، لا ضمان بروتوكول.
- sv: Skriv en användarredovisning med tre kolumner: förmåga, aktuellt bevis och driftpolicy. Exempel: regular key finns / observerat kontofält / klubben säger att två i personalen godkänner dess användning. Märk den sista kolumnen som policy, inte som en protokollgaranti.

## `write-down-the-problem-intended-user.45e28e9c`

- en: Write down the problem, intended user and smallest useful outcome. Publish exact asset identities, account roles, remaining issuer authority, product fees and network costs. Distinguish a prototype, a test-network rehearsal and a working Mainnet feature. Avoid promising profit, permanent availability or a security guarantee you cannot establish.
- pt-BR: Escreva o problema, o usuário pretendido e o menor resultado útil. Publique identidades exatas de ativo, papéis das contas, autoridade do emissor que permanece, taxas do produto e custos de rede. Separe um protótipo, um ensaio em rede de teste e um recurso funcionando na Mainnet. Evite prometer lucro, disponibilidade permanente ou uma garantia de segurança que você não consegue estabelecer.
- es: Escribe el problema, el usuario previsto y el resultado útil más pequeño. Publica las identidades exactas de los activos, los roles de cuenta, la autoridad del emisor que queda, los costos del producto y los costos de red. Distingue un prototipo, un ensayo en red de prueba y una función de Mainnet que funciona. Evita prometer ganancias, disponibilidad permanente o una garantía de seguridad que no puedas establecer.
- fr: Écrivez le problème, l’utilisateur prévu et le plus petit résultat utile. Publiez les identités d’actif exactes, les rôles des comptes, l’autorité d’émetteur qui reste, les frais du produit et les coûts du réseau. Distinguez un prototype, une répétition sur réseau de test et une fonction Mainnet qui fonctionne. Évitez de promettre un profit, une disponibilité permanente ou une garantie de sécurité que vous ne pouvez pas établir.
- de: Schreib das Problem, die beabsichtigten Nutzer und das kleinste nützliche Ergebnis auf. Veröffentliche genaue Asset-Identitäten, Kontorollen, verbleibende Emittentenbefugnis, Produktgebühren und Netzwerkkosten. Unterscheide einen Prototyp, eine Probe im Testnetzwerk und eine funktionierende Mainnet-Funktion. Versprich keinen Gewinn, keine dauerhafte Verfügbarkeit und keine Sicherheitsgarantie, die du nicht belegen kannst.
- ja: 問題、想定する利用者、役に立つ最小の結果を書いてください。正確な資産の識別情報、アカウントの役割、残る発行者の権限、プロダクトの手数料、ネットワークの費用を公開します。試作、テストネットワークのリハーサル、動くMainnetの機能を区別してください。確立できない利益、永久の可用性、セキュリティの保証を約束しないでください。
- ko: 문제, 의도한 사용자, 가장 작고 쓸모 있는 결과를 적으세요. 정확한 자산 정체성, 계정 역할, 남은 발행자 권한, 제품 수수료, 네트워크 비용을 공개하세요. 프로토타입, 테스트 네트워크 연습, 동작하는 Mainnet 기능을 구분하세요. 확립할 수 없는 이익, 영구적 이용 가능, 보안 보장을 약속하지 마세요.
- zh-CN: 写下问题、预期用户和最小的有用结果。公布确切的资产身份、账户角色、仍然保留的发行方权限、产品费用和网络成本。区分原型、测试网络演练和可用的 Mainnet 功能。不要承诺你无法确立的利润、永久可用或安全保证。
- hi: समस्या, इच्छित उपयोगकर्ता और सबसे छोटा उपयोगी परिणाम लिखें। सटीक परिसंपत्ति पहचान, खाता भूमिकाएँ, बची जारीकर्ता (issuer) अथॉरिटी, उत्पाद फ़ीस और नेटवर्क लागत प्रकाशित करें। प्रोटोटाइप, परीक्षण-नेटवर्क अभ्यास और काम करती Mainnet सुविधा अलग पहचानें। लाभ, स्थायी उपलब्धता या ऐसी सुरक्षा गारंटी का वादा न करें जिसे आप स्थापित नहीं कर सकते।
- ar: اكتب المشكلة والمستخدم المقصود وأصغر نتيجة مفيدة. انشر هويات الأصول بالضبط وأدوار الحسابات وسلطة المُصدِر (issuer) المتبقية ورسوم المنتج وتكاليف الشبكة. ميّز النموذج الأولي وتدريب شبكة الاختبار وميزة Mainnet العاملة. تجنب الوعد بربح أو توفر دائم أو ضمان أمان لا تستطيع إثباته.
- sv: Skriv ned problemet, den avsedda användaren och det minsta användbara utfallet. Publicera exakta tillgångsidentiteter, kontoroller, kvarvarande emittentbehörighet, produktavgifter och nätverkskostnader. Skilj en prototyp, en testnätverksövning och en fungerande Mainnet-funktion åt. Undvik att lova vinst, permanent tillgänglighet eller en säkerhetsgaranti du inte kan belägga.

## `write-recovery-scenarios-on-paper-on.cab7e62d`

- en: Write recovery scenarios on paper: one signer unavailable; two unavailable; one compromised; the regular-key custodian absent. State which actions remain possible and who decides to pause operations. A private off-ledger promise to require two approvals is not the same as ledger enforcement.
- pt-BR: Escreva no papel cenários de recuperação: um signatário indisponível; dois indisponíveis; um comprometido; o custodiante da regular key ausente. Declare quais ações continuam possíveis e quem decide pausar as operações. Uma promessa privada, fora do ledger, de exigir duas aprovações não é o mesmo que uma exigência imposta pelo ledger.
- es: Escribe en papel escenarios de recuperación: un firmante no disponible; dos no disponibles; uno comprometido; ausente quien custodia la clave regular. Indica qué acciones siguen siendo posibles y quién decide pausar las operaciones. Una promesa privada, fuera del ledger, de exigir dos aprobaciones no equivale a una exigencia impuesta por el ledger.
- fr: Écrivez sur papier des scénarios de récupération : un signataire indisponible ; deux indisponibles ; un compromis ; le gardien de la regular key absent. Dites quelles actions restent possibles et qui décide de suspendre les opérations. Une promesse privée, hors registre, d’exiger deux approbations n’est pas la même chose qu’une application par le registre.
- de: Schreib Wiederherstellungsszenarien auf Papier: ein Signer nicht verfügbar; zwei nicht verfügbar; einer kompromittiert; die verwahrende Person des Regular Key abwesend. Sag, welche Aktionen möglich bleiben und wer entscheidet, den Betrieb anzuhalten. Ein privates Versprechen außerhalb des Ledgers, zwei Genehmigungen zu verlangen, ist nicht dasselbe wie Durchsetzung im Ledger.
- ja: 紙の上で復旧のシナリオを書いてください。署名者1人が不在、2人が不在、1人の署名権限が侵害された、レギュラーキー（regular key）の保管者が不在です。どの操作がまだ可能か、運用を止める判断を誰がするかを述べてください。レジャーの外で2人の承認を要する私的な約束は、レジャーによる強制と同じではありません。
- ko: 종이 위에 복구 시나리오를 쓰세요. 서명자 한 명 사용 불가, 두 명 사용 불가, 한 명의 서명 수단에 보안 침해 발생, 레귤러 키(regular key) 보관자 부재. 어떤 동작이 아직 가능한지, 누가 운영 중지를 결정하는지 적으세요. 원장 밖에서 승인 두 개를 요구하겠다는 사적 약속은 원장의 집행과 같지 않습니다.
- zh-CN: 在纸上写下恢复情景：一位签名者不可用；两位不可用；一位签名者的安全已遭破坏；常规密钥（regular key）的保管人不在。说明哪些动作仍然可能，以及谁决定暂停运营。账本之外、要求两人批准的私人承诺，并不等于账本上的强制执行。
- hi: कागज़ पर रिकवरी परिदृश्य लिखें: एक साइनर (signer) अनुपलब्ध; दो अनुपलब्ध; एक साइनर की सुरक्षा भंग हुई; रेगुलर-की (regular key) संरक्षक अनुपस्थित। लिखें कि कौन सी कार्रवाइयाँ संभव रहती हैं और संचालन रोकने का निर्णय कौन करता है। दो मंज़ूरियों की निजी, लेजर-बाहरी प्रतिज्ञा लेजर प्रवर्तन के समान नहीं है।
- ar: اكتب سيناريوهات استعادة على الورق: موقّع واحد غير متاح؛ واثنان غير متاحين؛ وواحد مخترق؛ وحافظ المفتاح العادي (regular key) غائب. اذكر الإجراءات التي تبقى ممكنة ومن يقرر إيقاف العمليات. وعد خاص خارج السجل باشتراط موافقتين ليس نفسه إنفاذ السجل.
- sv: Skriv återställningsscenarier på papper: en signerare otillgänglig; två otillgängliga; en komprometterad; regular-key-förvararen frånvarande. Ange vilka åtgärder som fortfarande är möjliga och vem som beslutar att pausa driften. Ett privat löfte utanför ledger om att kräva två godkännanden är inte samma sak som ledger-tillämpning.

## `write-the-purpose-exact-asset-identi.636d0341`

- en: {s1} write the purpose, exact asset identity, redemption promise and supply questions.
- pt-BR: {s1} escreva o propósito, a identidade exata do ativo, a promessa de resgate e as perguntas de suprimento.
- es: {s1} escribe el propósito, la identidad exacta del activo, la promesa de canje y las preguntas de suministro.
- fr: {s1} écrivez le but, l’identité exacte de l’actif, la promesse de rachat et les questions relatives à l’offre de jetons.
- de: {s1} schreib den Zweck, die genaue Asset-Identität, das Einlöseversprechen und die Supply-Fragen.
- ja: {s1} 目的、正確な資産の識別情報、償還の約束、供給の質問を書きます。
- ko: {s1} 목적, 정확한 자산 정체성, 상환 약속, 공급량 질문을 적으세요.
- zh-CN: {s1}写下用途、确切的资产身份、赎回承诺和供应量问题。
- hi: {s1} उद्देश्य, सटीक परिसंपत्ति पहचान, रिडेम्पशन (redemption) का वादा और आपूर्ति के प्रश्न लिखें।
- ar: {s1} اكتب الغرض وهوية الأصل بالضبط ووعد الاسترداد (redemption) وأسئلة المعروض.
- sv: {s1} skriv syftet, den exakta tillgångsidentiteten, inlösenlöftet och utbudsfrågorna.

## `xaman-credential-boundaries.55db3d97`

- en: Xaman credential boundaries
- pt-BR: Limites de credencial do Xaman
- es: Límites de credenciales de Xaman
- fr: Limites des identifiants Xaman
- de: Grenzen für die Verwendung von Xaman-Zugangsdaten
- ja: Xamanの資格情報の境界
- ko: Xaman 자격 증명 경계
- zh-CN: Xaman 凭证边界
- hi: Xaman क्रेडेंशियल सीमाएँ
- ar: حدود استخدام بيانات اعتماد Xaman
- sv: Xaman-gränser för inloggningsuppgifter

## `xaman-flows.2d4dd6fc`

- en: Xaman flows
- pt-BR: Fluxos do Xaman
- es: Flujos de Xaman
- fr: Parcours Xaman
- de: Xaman-Abläufe
- ja: Xamanの流れ
- ko: Xaman 흐름
- zh-CN: Xaman 流程
- hi: Xaman फ़्लो
- ar: مسارات Xaman
- sv: Xaman-flöden

## `xaman-flows.811c9129`

- en: Xaman flows:
- pt-BR: Fluxos do Xaman:
- es: Flujos de Xaman:
- fr: Parcours Xaman :
- de: Xaman-Abläufe:
- ja: Xamanの流れ：
- ko: Xaman 흐름:
- zh-CN: Xaman 流程：
- hi: Xaman फ़्लो:
- ar: مسارات Xaman:
- sv: Xaman-flöden:

## `xaman-flows.c8a29412`

- en: {s1}Xaman flows
- pt-BR: {s1}Fluxos do Xaman
- es: {s1}Flujos de Xaman
- fr: {s1}Parcours Xaman
- de: {s1}Xaman-Abläufe
- ja: {s1}Xamanの流れ
- ko: {s1}Xaman 흐름
- zh-CN: {s1}Xaman 流程
- hi: {s1}Xaman फ़्लो
- ar: {s1}مسارات Xaman
- sv: {s1}Xaman-flöden

## `xaman-implementation-checklist.b10f39bc`

- en: Xaman implementation checklist
- pt-BR: Lista de verificação de implementação do Xaman
- es: Lista de implementación de Xaman
- fr: Liste de contrôle de mise en œuvre Xaman
- de: Xaman-Umsetzungscheckliste
- ja: Xaman実装チェックリスト
- ko: Xaman 구현 점검 목록
- zh-CN: Xaman 实现清单
- hi: Xaman कार्यान्वयन चेकलिस्ट
- ar: قائمة فحص تنفيذ Xaman
- sv: Xaman-implementationschecklista

## `xaman-implementation-checks.cc5808c1`

- en: Xaman implementation checks
- pt-BR: Conferências de implementação do Xaman
- es: Revisiones de implementación de Xaman
- fr: Vérifications de mise en œuvre Xaman
- de: Xaman-Umsetzungsprüfungen
- ja: Xaman実装の確認
- ko: Xaman 구현 확인
- zh-CN: Xaman 实现检查
- hi: Xaman कार्यान्वयन जाँच
- ar: فحوص تنفيذ Xaman
- sv: Xaman-implementationskontroller

## `xaman-payload-concepts.1ddf0450`

- en: Xaman payload concepts
- pt-BR: Conceitos de payload do Xaman
- es: Conceptos de payload de Xaman
- fr: Notions de payload Xaman
- de: Xaman-Payload-Begriffe
- ja: Xamanペイロードの概念
- ko: Xaman 페이로드 개념
- zh-CN: Xaman 载荷（payload）概念
- hi: Xaman पेलोड (payload) अवधारणाएँ
- ar: مفاهيم حمولة Xaman (payload)
- sv: Xaman-payloadbegrepp

## `xrp-is-native-trust-lines-describe-i.d8c8105e`

- en: XRP is native; trust lines describe issued currencies.
- pt-BR: XRP é nativo; trust lines descrevem moedas emitidas.
- es: XRP es nativo; las líneas de confianza describen monedas emitidas.
- fr: XRP est natif ; les trust lines décrivent les devises émises.
- de: XRP ist nativ; Trust Lines beschreiben emittierte Währungen.
- ja: XRPはネイティブです。トラストライン（trust line）は発行通貨を説明します。
- ko: XRP는 네이티브입니다. 트러스트 라인(trust line)은 발행 통화를 설명합니다.
- zh-CN: XRP 是原生的；信任线（trust line）描述的是发行货币。
- hi: XRP मूल है; ट्रस्ट लाइनें (trust lines) जारी मुद्राओं का वर्णन करती हैं।
- ar: XRP أصلي؛ وتصف خطوط الثقة (trust line) العملات المُصدَرة.
- sv: XRP är native; trust lines beskriver emitterade valutor.

## `xrp-that-must-remain-available-to-su.dfbf0556`

- en: XRP that must remain available to support an account and relevant ledger objects; it is different from a transaction fee.
- pt-BR: XRP que precisa continuar disponível para sustentar uma conta e os objetos relevantes do ledger; é diferente de uma taxa de transação.
- es: XRP que debe seguir disponible para sostener una cuenta y los objetos relevantes del ledger; es distinto de un costo de transacción.
- fr: Du XRP qui doit rester disponible pour prendre en charge un compte et les objets du registre concernés ; il ne s’agit pas de frais de transaction.
- de: XRP, das verfügbar bleiben muss, um ein Konto und relevante Ledger-Objekte zu tragen; es ist etwas anderes als eine Transaktionsgebühr.
- ja: アカウントと関係するレジャーオブジェクトを支えるために、利用できるまま残さなければならないXRPです。トランザクション手数料とは違います。
- ko: 계정과 관련 원장 오브젝트를 유지하기 위해 남아 있어야 하는 XRP입니다. 트랜잭션 수수료와는 다릅니다.
- zh-CN: 必须保持可用、以支撑一个账户和相关账本对象的 XRP；它不同于交易费用。
- hi: खाते और संबंधित लेजर वस्तुओं की आवश्यक रिज़र्व शर्तें पूरी करने के लिए उपलब्ध रखा जाने वाला XRP; यह लेनदेन फ़ीस से अलग है।
- ar: XRP يجب أن يبقى متاحاً لدعم حساب وعناصر السجل ذات الصلة؛ وهو مختلف عن رسم المعاملة.
- sv: XRP som måste förbli tillgängligt för att stödja ett konto och relevanta ledger-objekt; det skiljer sig från en transaktionsavgift.

## `xrpl-lets-accounts-separate-everyday.ce4f8952`

- en: XRPL lets accounts separate everyday signing from the master key and require multiple signers.
- pt-BR: O XRPL permite que contas separem a assinatura do dia a dia da master key e exijam vários signatários.
- es: XRPL permite que las cuentas separen la firma cotidiana de la clave maestra y exijan varios firmantes.
- fr: XRPL permet aux comptes de séparer la signature quotidienne de la master key, et d’exiger plusieurs signataires.
- de: XRPL lässt Konten das alltägliche Signieren vom Master Key trennen und mehrere Signer verlangen.
- ja: XRPLは、アカウントが日常の署名をマスターキー（master key）から分け、複数の署名者を必要とすることを可能にします。
- ko: XRPL은 계정이 일상 서명을 마스터 키(master key)와 나누고, 여러 서명자를 요구할 수 있게 합니다.
- zh-CN: XRPL 让账户可以把日常签名与主密钥（master key）分开，并要求多名签名者。
- hi: XRPL खातों को रोज़ की साइनिंग (signing) को मास्टर की (master key) से अलग करने और कई साइनर (signer) माँगने देता है।
- ar: تتيح XRPL للحسابات فصل التوقيع (signing) اليومي عن المفتاح الرئيسي (master key) واشتراط عدة موقّعين.
- sv: XRPL låter konton skilja vardaglig signering från master key och kräva flera signerare.

## `xrpl-s-dex-uses-offers-to-exchange-o.3578c8fc`

- en: XRPL’s DEX uses offers to exchange one asset for another.
- pt-BR: O DEX do XRPL usa ofertas para trocar um ativo por outro.
- es: El DEX de XRPL usa ofertas para cambiar un activo por otro.
- fr: Le DEX de XRPL utilise des offres pour échanger un actif contre un autre.
- de: Der DEX von XRPL nutzt Offers, um ein Asset gegen ein anderes zu tauschen.
- ja: XRPLのDEXは、ある資産を別の資産と交換するためにオファーを使います。
- ko: XRPL의 DEX는 오퍼로 한 자산을 다른 자산과 바꿉니다.
- zh-CN: XRPL 的 DEX 使用挂单（offer）把一种资产换成另一种。
- hi: XRPL का DEX एक परिसंपत्ति को दूसरी से बदलने के लिए ऑफ़र (offer) इस्तेमाल करता है।
- ar: يستخدم DEX في XRPL العروض (offer) لمبادلة أصل بآخر.
- sv: XRPL:s DEX använder erbjudanden för att byta en tillgång mot en annan.

## `yes-the-signer-list-overrides-every.25ea3015`

- en: Yes; the signer list overrides every other key
- pt-BR: Sim; a signer list substitui toda outra chave
- es: Sí; la lista de firmantes anula todas las demás claves
- fr: Oui ; la signer list prime sur toutes les autres clés
- de: Ja; die Signer List setzt jeden anderen Schlüssel außer Kraft
- ja: はい。署名者リスト（signer list）が他のすべての鍵を上書きする
- ko: 예. 서명자 목록(signer list)이 다른 모든 키를 덮어씁니다
- zh-CN: 是；签名者列表（signer list）会覆盖其他每一把密钥
- hi: हाँ; साइनर लिस्ट (signer list) हर दूसरी की (key) को ओवरराइड करती है
- ar: نعم؛ قائمة الموقّعين (signer list) تلغي كل مفتاح آخر
- sv: Ja; signer list åsidosätter varje annan nyckel

## `your-account-usually-needs-a-trustli.bee0965e`

- en: Your account usually needs a trustline to the exact issuer and currency.
- pt-BR: Sua conta em geral precisa de uma trustline para o emissor e a moeda exatos.
- es: Tu cuenta normalmente necesita una línea de confianza hacia el emisor y la moneda exactos.
- fr: Votre compte a en général besoin d’une trustline vers l’émetteur exact et la devise.
- de: Dein Konto braucht gewöhnlich eine Trustline zum genauen Emittenten und zur genauen Währung.
- ja: あなたのアカウントは通常、正確な発行者と通貨へのトラストライン（trust line）が必要です。
- ko: 계정은 보통 정확한 발행자와 통화에 대한 트러스트 라인(trust line)이 필요합니다.
- zh-CN: 你的账户通常需要一条通向确切发行方和货币的信任线（trust line）。
- hi: आपके खाते को आमतौर पर सटीक जारीकर्ता (issuer) और मुद्रा की ट्रस्टलाइन (trustline) चाहिए।
- ar: يحتاج حسابك عادة إلى خط ثقة (trust line) نحو المُصدِر (issuer) والعملة بالضبط.
- sv: Ditt konto behöver oftast en trustline till den exakta emittenten och valutan.

## `your-seed-isn-t-a-password-there-s-n.3a1be27d`

- en: Your seed isn’t a password. There’s no reset desk behind the ledger.
- pt-BR: Sua seed não é uma senha. Não existe um balcão de redefinição por trás do ledger.
- es: Tu semilla no es una contraseña. No hay un mostrador de restablecimiento detrás del ledger.
- fr: Votre seed n’est pas un mot de passe. Il n’y a pas de bureau de réinitialisation derrière le registre.
- de: Dein Seed ist kein Passwort. Hinter dem Ledger gibt es keinen Schalter zum Zurücksetzen.
- ja: シード（seed）はパスワードではありません。レジャーの向こうに、リセット窓口はありません。
- ko: 시드(seed)는 비밀번호가 아닙니다. 원장 뒤에 재설정 창구는 없습니다.
- zh-CN: 你的种子（seed）不是密码。账本背后没有重置柜台。
- hi: आपका सीड (seed) पासवर्ड नहीं है। लेजर के पीछे कोई रीसेट डेस्क नहीं है।
- ar: بذرتك (seed) ليست كلمة مرور. لا يوجد مكتب إعادة تعيين خلف السجل.
- sv: Din seed är inte ett lösenord. Det finns ingen återställningstjänst bakom ledger.

Count: 243 English strings.
