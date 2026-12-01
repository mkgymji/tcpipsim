# Rozhodnutí orchestrátora

Sjednocení výstupů rolí. Platí, dokud je nové rozhodnutí nezmění. Agenti: tohle čti
po `CLAUDE.md` a před svými dokumenty; při rozporu s jiným dokumentem platí tento soubor.

## 2026-11-24 — iterace 1, sjednocení specifikace

1. **Vrstvy L5–L7 nemají v simulaci vlastní obálky.** Obálky jsou jen L4 (segment), L3 (paket),
   L2 (rámec), na drátě bity (L1). V režimu ISO/OSI jsou L5, L6, L7 ve sloupci vrstev vidět,
   ale zpráva jimi projde jako „data“ bez hlavičky; vysvětlivka řekne, že v TCP/IP tyhle
   úkoly řeší aplikace (např. šifrování TLS, kódování znaků). Proč: prototyp s obálkami L5 a L6
   by studenta naučil něco, co se v CCNA musí odnaučit (TCP/IP žádné hlavičky L5/L6 nepřidává).
   Platí pravidlo „zjednodušit jen tak, aby se to nemuselo odnaučit“. Úprava pro `docs/ui.md`
   a prototyp: ze středového panelu zmizí obálky L5 a L6; L7 je blok „data“ (obsah zprávy).
2. **Konec rámce (FCS) je vidět už na úrovni 1** jako proužek „konec rámce“ (je v prototypu).
   Obsah FCS až v rentgenu. Proč: rámec má opravdu hlavičku i patičku, je to levné a pravdivé.
3. **Kroky úrovně 1 určuje scénář didaktika** (`scenarios/uroven1-zapouzdreni.md`, kroky 0–10),
   ne 16 kroků z prototypu. UI se mu přizpůsobí.
4. **Barvy:** platí paleta kreativce (`docs/ui.md`), barvy podle vrstvy (ne pracovní barvy
   didaktika). Každá vrstva má i zkratku L1–L7 a tvar značky.
5. **Domácí LAN se seznam.cz bez NAT se nepoužívá.** Privátní adresa by se bez NAT
   do internetu nedostala — to by bylo zjednodušení, které se musí odnaučit. Do zavedení NAT
   (úroveň 5) se směrování ukazuje na dvou sítích přes router (192.168.1.0/24 a 192.168.2.0/24,
   jako vektor `ping-router`). Scénář „otevři seznam.cz“ přijde s NAT; do té doby může
   router-hranice internetu NAT dělat jako označenou „černou skříňku“ (rozhodne se v iteraci 4).
6. **Profily TTL** (PC 128, server Linux 64, router Cisco 255) a ARP podle RFC 826 podle
   projektanta platí.
7. **Smyčky v topologii:** editor je do zavedení STP nedovolí (varování), simulace má pojistku
   `maxEvents`. Broadcast storm možná jako ukázka v úrovni 5.
8. **Kolize na hubu se nemodelují** (do úrovně 5 nerozhodnuto, označit jako zjednodušení).
9. **Cisco zahození prvního paketu při ARP (`.!!!!`):** výchozí chování podle RFC (fronta);
   „věrnost Cisco“ jako volba až v úrovni 5.
10. **Hlášky terminálu Windows:** rozhodne se v iteraci 2. Předběžně anglicky (Windows v angličtině
    = shoda s návody a CCNA), s českou poznámkou simulátoru; ověřit jazyk Windows ve škole.
11. **Vazba na maturitu IVT** (okruhy 2026/2027): okruh 12 Počítačové sítě (ISO-OSI a TCP/IP,
    IP adresy, příkazy pro zjišťování konfigurace, hub/switch/router) a okruh 15 Internetové
    technologie (DNS, www, e-mail). Didaktik podle toho doplní vazby místo „potvrdit“.
12. **Provoz:** GitHub Pages + jednosouborová offline verze z `tools/bundle.mjs` (podle `docs/VYVOJ.md`).

## 2026-11-24 — po schválení slovníku projektantem

13. **Úroveň 2 ukazuje porty na jednoduchém UDP provozu** (aplikace „zprávy“ Alice → Bob,
    zdrojový a cílový port), ne na pingu. ICMP a ping přicházejí až s úrovní 3 (ICMP nemá
    porty, jede přímo v IP paketu). Proč: navazuje na úroveň 1 (stejná zpráva, teď s adresami)
    a odpovídá Michalovu snímku „Identifikace / Adresování“ (MAC / IP / port). Projektant dodá
    `docs/spec/udp.md`.
14. **Úroveň 2 bez ARP:** MAC cíle je předvyplněná v ARP tabulce scénáře (`initial_state.arp_cache`)
    a simulátor to řekne („Simulátor zjednodušuje: MAC adresu Boba už PC A zná; jak ji zjistí,
    uvidíš v úrovni 3“).
15. **Štítek L2 je „zdrojová MAC → cílová MAC“**, nikdy „odesílatel → příjemce“ (za routerem je cíl
    další skok). V rentgenu skutečné pořadí polí (cílová MAC první).
16. **Hub se neoznačuje jako „opakovač“** (repeater je jiné zařízení). Rozbalení L2 odstraní hlavičku
    i patičku. Bity na drátě bez preambule = označené zjednodušení.

## 2026-11-24 — po kontrole úrovně 1 (recenzent, projektant, didaktik, student-tester)

17. **Krok 5 se přepisuje:** po drátě jede celý rámec, obálky i zpráva, jako bity; kabel je nerozlišuje.
    Původní text vytvářel miskoncepci „obálky se neposílají“ (student-tester ji v odpovědích převzal).
18. **„Kdo se stará“ u L1 a L2:** „síťová karta (hardware a firmware)“. Michalova prezentace říká
    „firmware síťového rozhraní“, L1 je ale hardware; „síťová karta“ je termín z praxe. model.md sjednotit.
19. **Odloženo:** zpětná animace kroku vzad a animované slučování řádků při přepnutí modelu
    (krok vzad zatím okamžitý se zvýrazněním). Přepínač „Barvy | Barvy + písmena“ se nedělá,
    písmena L1–L7 jsou vidět vždy.
20. **Panel vpravo se na úrovni 1 jmenuje „Detail“**, rentgen až od úrovně 2; terminál se na úrovni 1 neukazuje.
21. **Adresa stránky nese stav:** `#k=<číslo kroku jako v UI, např. 8b>&m=osi|tcpip`, aby šlo poslat
    odkaz na konkrétní krok (učitel → studenti).
22. **IPv4 Identification** = čítač na uzel od 1 (podle ipv4.md), ne náhoda.

## 2026-11-24 — sjednocení specifikace úrovně 2 „Adresy“

23. **Kroky úrovně 2 určuje scénář didaktika** (`scenarios/uroven2-adresy.md`, kroky 0–17);
    prototyp kreativce (12 kroků) je jen vizuální vzor.
24. **MAC tabulka switche ukazuje jen naučené záznamy.** Žádný řádek s „?“ pro neznámou MAC
    (v prototypu je) — switch Boba v okamžiku floodingu nezná, právě proto flooduje.
25. **Jednotné adresy ve všech úrovních:** uzly PC1–PC3 se jmény Alice, Bob, Cyril; MAC
    `02:00:00:00:00:0N`, IP 192.168.1.10/.20/.30. Úroveň 1 se sjednotí (Alice 01, Bob 02), aby
    rentgen a hexdump seděly s vektory projektanta.
26. **Předvyplněná ARP tabulka** (rozhodnutí 14) se zdůvodní textem „switch byl právě zapnut,
    počítače se už dřív znaly“ + označené zjednodušení. Bob má předvyplněnou i Alici (kvůli odpovědi).
    `arp -a` ukazuje typ `dynamic` a i statické broadcastové/multicastové řádky jako skutečné Windows
    (pravdivé, vybízí k otázce „co to je?“; v detailu jedna věta).
27. **`ipconfig` na úrovni 2:** Default Gateway prázdná (jedna síť bez routeru — pravdivá konfigurace).
    Výstupy anglicky (rozhodnutí 10). `getmac` se nedělá.
28. **Zdrojový port** jde deterministicky od 49152; rentgen to označí „Simulátor zjednodušuje:
    skutečný systém volí číslo náhodně z rozsahu 49152–65535.“
29. **Rentgen UDP** ukazuje všechna 4 pole, zvýrazněné jsou porty. Bob má dvě aplikace (5000 zprávy,
    6000 poznámky) — vyvrací „port = díra“.
30. **Formát `show mac address-table` a místa „ověřit“ v `cmd.md`** se ověří snímkem z Packet Traceru
    a školního PC při pilotu (požádat Michala až s pilotem, neblokuje vývoj).

## 2026-11-24 — po kontrole úrovně 2

31. **Tip (předpověď) je samostatný krok se stavem PŘED událostí.** Obrazovka tipu ukazuje rámec,
    který právě dorazil k rozhodujícímu zařízení (např. leží na vstupním portu switche), ale ještě
    nic dalšího: žádné rámce na výstupech, žádné „přijal/zahodil“, žádné vysvětlení výsledku v textu
    ani ve štítcích (štítek „Hub nečte adresy…“ se při tipu schová). Volby se odvozují z topologie,
    ne ze stavu portů starého rámce (příchozí port zamčený). Následující krok ukáže výsledek
    a vyhodnotí tip jednou větou; při nesouladu řekne proč. Přehrávání se na tipu zastaví.
    Nadpis karty: „Tip: …“ (ne „Předpověz“). Tip v kroku 15 má záměrně oporu v MAC tabulce:
    „Podívej se do MAC tabulky a tipni.“ Číslování kroků se tím změní; .md scénáře se upraví.
32. **UDP je „UDP datagram“**, ne segment (slovník). Obecné „segment“ jen na úrovni 1 bez konkrétního protokolu.
    Na úrovni 2 se sloupec vrstvy L4 jmenuje „segment / datagram“ s poznámkou v detailu.
33. **Rentgen ukazuje délku polí v bitech.** Hexdump před vznikem rámce ukazuje jen existující bajty.
34. **Porty switche Fa0/1…**: při prvním výskytu jedna věta „Fa0/1 = Cisco název portu (FastEthernet 0/1)“.
    Hub má porty značené stejně jako switch (Fa0/1…), aby výměna hub → switch nic nezměnila.
35. **Cyrilova MAC je vidět** u uzlů v topologii (poslední bajt tučně) a při zahození: „cílová …:02 ≠ moje …:03“.
36. **Kroky 9–10 (odpověď přes hub)** se zkrátí na jeden krok — opakovaný jev nenese novou myšlenku.
37. **Slovo „výtah“ ani „prostředník“ se studentovi neukazuje** (interní pojmy). Legenda: „dvojitý obrys =
    odesílatel a příjemce vybrané zprávy“.

## 2026-11-25 — připomínka Michala: kde je fyzická vrstva

38. **Přenos se kreslí jako „U“: dolů u odesílatele, po médiu dole, nahoru u příjemce.** Dosud se
    rámec pohyboval po kabelu v topologii nahoře, nad sloupci vrstev, a prostřední blok
    (obálky / „Bity Alice → Bob“) stál nahoře bez ohledu na aktivní vrstvu. Student tak viděl bity
    létat nad aplikační vrstvou, což odporuje obrázku z prezentací (médium = L1 = dole).
    Nově: (a) prostřední blok svisle sleduje aktivní vrstvu (při zapouzdření klesá, na drátě je
    v řádku L1, při rozbalení stoupá); (b) mezi řádky L1 odesílatele a příjemce vede pruh
    „médium (kabel)“, po kterém jedou bity; přes hub/switch se v pruhu ukáže zařízení s výškou
    jen do své vrstvy (hub L1, switch L2) — rámec u switche vystoupá do L2 a zase klesne;
    (c) topologie nahoře zůstává jako mapa „kde v síti jsme“; aktivní kabel v ní se zvýrazní stejně
    jako pruh média dole a popisek odkáže „bity jedou po kabelu — dole ve vrstvě L1“.
    Platí pro úroveň 1 i 2. Proč: prostorová metafora musí sedět s vrstvovým modelem; jinak se
    musí odnaučit. Ponaučení: kontrola didaktika ověřuje i rozvržení obrazovky proti obrázkům
    z prezentací, ne jen texty.

## 2026-11-25 — sjednocení specifikace úrovně 3 „Směrování“

39. **Topologie úrovně 3:** Alice (Fa0/1) a Cyril (Fa0/3) zůstávají na SW1 v 192.168.1.0/24 se stejnými
    adresami. **Bob se přestěhuje** do druhé sítě: 192.168.2.20/24, brána 192.168.2.1, **MAC zůstává
    02:00:00:00:00:02**, připojen přímo na R1 Gi0/1. R1: Gi0/0 → SW1 Fa0/4, 192.168.1.1/24, MAC
    02:00:00:00:01:01; Gi0/1 192.168.2.1/24, MAC 02:00:00:00:01:02; TTL 255. Port Fa0/2 zůstane volný
    (kabel od Boba vede jinam). Server se v úrovni 3 nepoužívá (přijde v úrovni 4 s webem; TTL 64
    tam). Bob je PC, ping dává `TTL=127`. Proč: příběh Alice → Bob pokračuje a stěhování nese pointu
    „IP adresa patří k síti, MAC ke kartě“ (rozh. 25 tím platí pro jména a MAC, IP Boba se mění
    záměrně a scénář to řekne). Projektant přegeneruje vektory.
40. **Rozhraní routeru se jmenují Gi0/0, Gi0/1** (Packet Tracer 2911/ISR), ne Fa0/0. Opravit
    i `docs/ui.md`, `docs/VYVOJ.md`, prototyp.
41. **Chyby konfigurace v části D: chybějící brána a špatná brána (.254)**, ne špatná maska.
    Proč (projektant): Cisco má výchozí proxy ARP, takže by ping se špatnou maskou na skutečné síti
    prošel — simulace bez proxy ARP by učila něco, co se musí odnaučit. Maska se vysvětluje
    v části A (porovnání síťové části).
42. **Oprava chyby v části D tlačítkem** („Oprav bránu“), konfigurační příkazy PC až v úrovni 5.
43. **Jedna úroveň, kroky 0–25, rozdělená na části A–D** se skokem na začátek části v UI
    (učitel může skončit po části B). Tip v kroku 11 se vyhodnotí v kroku 12 — v souladu s rozh. 31.
44. **tracert v úrovni 3 přes jeden router** (2 řádky: 192.168.1.1, pak Bob), Time Exceeded je vidět.
    Animuje se jedna sonda na TTL, výpis ukáže tři časy — označené zjednodušení. Topologie se dvěma
    routery (vektor `tracert-dva-routery`) zůstává `skip` pro pozdější rozšíření.
45. **IOS:** `enable` ano; `show ip route`, `show ip interface brief`, `show ip arp`, `ping` ano;
    `traceroute` na routeru v úrovni 3 odmítnout hláškou simulátoru („v této úrovni použij tracert
    na PC“ — IOS posílá UDP sondy, ICMP imitace by byla nepravdivá); `show running-config` až úroveň 5.
    Windows `route print` ukáže jen sekci IPv4 Route Table; `netstat -nr` stejné.
46. **Nejistá místa** (Windows „General failure“ bez brány, ICMP 3/1 z Cisco po neúspěšném ARP,
    započítání Destination host unreachable do Received) se implementují podle `cmd.md`/`icmp.md`
    s označením „ověřit při pilotu“ (rozšíření rozh. 30).
47. **Vrstva L4 při pingu:** řádek přeskočený, šrafovaný, „ICMP nemá porty“; ve sloupci vrstev zůstává
    „segment / datagram“ (rozh. 32) — pokud se nevejde, zkrátit popisek „kdo se stará“, ne PDU.
48. **Router v pruhu média** je věž do L3 s dvěma nohami (Gi0/0, Gi0/1); paket vystoupá do L3,
    starý rámec (přerušovaný) se zahodí, nový rámec klesne. Karta „Rámec před a za R1“ ukazuje
    změněné MAC, stejné IP a TTL −1. Sítě v topologii jako neutrální podbarvené oblasti se štítkem
    adresy sítě (ne barvami vrstev).

## 2026-11-25 — terminologie vrstev (Michal)

49. **Popisy vrstev, PDU a „kdo se stará“ jsou podle Michalovy prezentace** („3. TCP/IP - L4“, snímky 2–6);
    finální slovo má Michal, tým jen navrhuje. **Michal 2026-11-25 schválil tato znění** (L7 komunikace s aplikací;
    L6 interpretace dat (kódování, šifrování, komprese); L5 řízení a koordinace relace (dialogu mezi aplikacemi);
    L4 a) spolehlivé doručení dat (TCP; UDP ne): příjem se potvrzuje, ztracená data se pošlou znovu, velká data
    rozdělí na části a u příjemce je složí ve správném pořadí; b) doručení dat správné aplikaci na cílovém uzlu
    (podle portu): multiplex / demultiplex; L3 přeprava dat mezi uzly, které mohou ležet i mimo vlastní síť
    (podle IP adresy); doručení lokální (cíl ve stejné síti, přímo) nebo vzdálené (přes router);
    L2 přeprava dat mezi přímo spojenými uzly (ve stejné síti, i přes switch); L1 data, signály (převod bitů na signál)).
    Rozhodnutí 18 se ruší: „kdo se stará“ o L1–L2 je **„firmware síťového rozhraní“**, u L1 v detailu
    věta „L1 je z velké části hardware síťové karty“. PDU: ve sloupci vrstev obecně „segment“, v detailu
    a rentgenu „UDP datagram (RFC 768), TCP segment“ (upřesnění rozh. 32). Do detailu Michalovy názvy
    „linkový rámec“, „síťový paket (IP datagram)“, „transportní paket“.

## 2026-11-25 — po kontrole úrovně 3 (tmp/review3/*.md)

50. **Nadpis prostředního sloupce a „dvojice“ ukazují skutečnou zprávu**, ne dvojici scénáře:
    „ARP dotaz · Alice → všem“, „ARP odpověď · R1 → Alice“, „Time Exceeded · R1 → Alice“, „Echo Reply · Bob → Alice“.
51. **Tipy nesmí prozradit výsledek ani v okolí** (rozšíření 31): v části D nadpisy kroků před tipem neutrální
    („Ping na Boba nefunguje“), žádný štítek „bez brány“, text bez diagnózy; tlačítko „Oprav bránu“ až po
    vyhodnocení tipu. V tipu 16 pruh média neukazuje cestu (zobrazí všechna zařízení topologie nebo žádné).
    Tip 13 nesmí obsahovat výsledek (TTL 127) v textu ani v čipu.
52. **Rozh. 38 platí i v úrovni 3 bez výjimky:** u odesílatele a příjemce blok sedí u aktivní vrstvy; u routeru
    stojí nad věží R1 tak, že věž (Gi0/0, Gi0/1, L1–L3) zůstane vidět; v kroku 12 jsou štítky „starý / nový rámec“.
    Karta „Rámec před a za R1“ se vejde celá včetně věty „MAC se změnila, IP zůstala“ na 900 i 720 px.
53. **Písmo:** min. 15 px mimo husté tabulky, v tabulkách topologie min. 14 px; čipy TTL, štítky věží,
    „jiná/stejná“ 15 px. Topologii zjednodušit (MAC v uzlech celé, nebo jen poslední bajt tučně podle rozh. 35).
54. **Přepínač A–D** má popisek „Části:“ a nápovědu; texty „Simulátor zjednodušuje“ a výzvy k terminálu
    nesmí být pod ohybem — zkrátit texty kroků, ne zmenšit písmo.
55. Opravit nálezy projektanta P1–P5 (ping na vlastní adresu / 127.0.0.1 se doručí uvnitř, RFC 1122; krok 24
    „Alice se ARPem ptá na .254, paket míří na Boba“; krok 15 Cyril; krok 10 `Request timed out.`; ARP pole
    „MAC cíle / IP cíle“), recenzenta R5 (Cyril a R1 viditelně ignorují ARP dotaz na .254), R7 (rentgen ICMP),
    R8 („další skok“), D6, D7, D9 (ARP nemá L3/L4 — řádky neaktivní bez štítku „bez portů“; ICMP: „jede přímo
    v IP paketu“), student 5 a 7 (tabulka tracert, terminál v kroku 1 nesmí ukázat budoucí odpovědi).

## 2026-11-26 — připomínka Michala: kam se má divák dívat

56. **Každý krok má jedno „ohnisko“ a panely se liší rolí.** Michal: „ne vždy je jasné, co a kde mám
    jako divák sledovat“; student si krokuje fáze sám.
    (a) **Role panelů rozliší barva záhlaví + ikona + slovo** (ne jen barva; neutrální odstíny, které se
    nepletou s paletou vrstev L1–L7):
    - Vysvětlivka „Krok“ — tmavé záhlaví (ink), ikona „i“.
    - **Tip / otázka — výrazně žluté pozadí celé karty** (např. #FFE28A, tmavý text, kontrast AA), ikona „?“,
      záhlaví „Ptám se tebe: …“. Na kroku tipu se karta jednou krátce zvětší/zatřese (bez animace
      při „Omezit animace“) a tlačítko Vpřed říká „Potvrdit tip“.
    - Rentgen — modrošedé záhlaví (ne L4 modrá), ikona lupy, „Rentgen: …“.
    - Terminál — černé záhlaví (už je).
    - Detail — světle šedé.
    (b) **Ohnisko kroku:** scénář (nebo automatické pravidlo) určí, kam se dívat: `tip` | `rentgen` |
    `topologie` | `vrstvy` (blok) | `terminal`. Panel ohniska dostane silný rámeček v barvě své role
    a štítek „Sleduj tady“; ostatní panely se mírně ztlumí (opacity ~0.75, ne víc — musí být čitelné).
    Výchozí pravidlo: krok tipu → tip; krok s vybraným polem rentgenu → rentgen; krok, kde se mění tabulka
    (MAC, ARP, směrovací) → topologie; jinak vrstvy/blok.
    (c) **Odkaz z textu:** vysvětlivka může mít čip „→ Rentgen: TTL“ / „→ MAC tabulka“, který po najetí
    nebo kliknutí zvýrazní cíl.
    Platí pro úrovně 1–3. Proč: menší kognitivní zátěž při samostatném krokování; tip je výzva
    k akci a musí „křičet“, rentgen je místo, kam se jen občas odkazuje.

## 2026-11-26 — připomínka Michala: rámec u uzlu, který není cílem

57. **Sloupec příjemce vždy patří uzlu, o kterém krok mluví.** Dosud v kroku „Cyril rámec zahodí“
    (úroveň 2 krok 7, krok 12 flooding; úroveň 3 Cyril/R1 a ARP dotaz) zůstával vpravo Bob se svítící L2
    a v dalším kroku se pokračovalo rozbalováním — student viděl „přijal“, text říkal „zahodil“.
    Nově: (a) v kroku zahození je vpravo **Cyril** (nadpis „Cyril · není cíl“), rámec stojí v jeho L2
    s křížkem a větou „cílová …:02 ≠ moje …:03 → zahozeno“, vyšší vrstvy šedé s popiskem
    „sem nic nedorazí“; blok se dál nepohybuje. (b) Další krok **viditelně přepne** na Boba:
    nadpis sloupce se změní a krátce zvýrazní („Teď Bob“), text začne „Mezitím u Boba: …“.
    (c) V topologii jsou přijímající uzel i zahazující uzel odlišené (Bob „přijal“, Cyril „zahodil“) — to už platí.
    Kontrola týmu nově ověřuje u každého kroku shodu „o kom mluví text = čí sloupec je vidět“.

58. **Nadpis karty tipu je „Otázka: …“** (Michal: „Ptám se tebe“ zní česky divně). Mění 56a.

## 2026-11-26 — rozsah úrovně 4 „Transport a aplikace“

59. **Úroveň 4 = TCP a aplikace na jedné cestě bez NAT.** Topologie úrovně 3 + server SRV1 v síti 2
    (192.168.2.10/24, MAC 02:00:00:00:00:04, Linux, TTL 64; brána 192.168.2.1), na něm DNS (UDP 53)
    a web (TCP 80) se jménem `www.skola.lan` (interní školní server — pravdivé bez NAT, rozh. 5).
    Děj: Alice zadá `http://www.skola.lan` → DNS dotaz/odpověď (UDP) → TCP three-way handshake
    (SYN, SYN-ACK, ACK; čísla sekvencí od ISN, v rentgenu relativní i absolutní) → HTTP GET a odpověď
    (data, ACK) → ukončení (FIN/ACK). Jedna nová myšlenka: „TCP je spojovaný a spolehlivý, UDP ne;
    aplikace se najde podle socketu IP:port“. Navazuje na Michalovu prezentaci „3. TCP/IP - L4“
    (porty, socket, multiplex, UDP vs TCP, three-way handshake) a „4. aplikační vrstva“ (DNS, HTTP).
    Terminál: `nslookup`, `netstat -an` (ESTABLISHED, LISTEN, TIME_WAIT), `curl` nebo prohlížeč jako
    akce scénáře; na Bobovi zůstávají aplikace z úrovně 2. Ztráta segmentu a retransmise jako
    volitelná část (ukazuje „spolehlivost“ z L4 a)). NAT a seznam.cz až v úrovni 5. Specifikace:
    projektant + didaktik; UI pokračuje vzory úrovní 2–3 (bez samostatného kreativce, šetří tokeny).

60. **Úroveň 4 — sjednocení** (scénář didaktika × specifikace projektanta; výchozí volby schválil Michal:
    všechny části A–F, web na TCP 80 s HTTP odpovědí, `www.skola.lan`, termíny podle slovníku):
    - Síť 2 má **switch SW2** (Fa0/1 → R1 Gi0/1, Fa0/2 Bob, Fa0/3 SRV1); Bob se „přepojí“, adresy beze změny.
    - **Čísla podle projektanta** (ISN FNV-1a ze seedu, klientské porty deterministicky od 49152 dle rozh. 28);
      scénář přebírá hodnoty z jádra, ne vlastní návrhy.
    - **Ukončení spojení ve 4 segmentech** (FIN, ACK, FIN, ACK), jak ho kreslí CCNA; ukončuje klient → TIME_WAIT u Alice.
      Spojení FIN+ACK do jednoho segmentu jen poznámka „v praxi často 3 segmenty“.
    - HTTP odpověď v jednom segmentu (O6); skládání dat v pořadí se ukáže v části F (retransmise).
    - RST na zavřený port 8080 (O4) s poznámkou, že firewall by segment zahodil mlčky.
    - ARP cache a MAC tabulky předvyplněné (úroveň 3 je ukázala), označit „Simulátor zjednodušuje“.
    - Klient = `curl` (v terminálu `curl -v`, poznámka o aliasu v PowerShellu); SRV1 autoritativní DNS bez rekurze.

61. **Úroveň 1 se jmenuje „Obálky“** (dříve interní „Barvičky“; studenty při pilotu 2026-11-27 název mátl).

62. **Titulek stránky: „<úroveň> · TCP/IP výukový simulátor“** (Michal vybral z návrhů), logo vlevo nahoře zůstává „tcpipsim“.

## 2026-11-27 — Michal po pilotu: příručka, hřiště, modelové situace

63. **Složka `prirucka/`** pro materiály učitele (vedle vývojářské `docs/`). Hned: **tahák příkazů**
    (`prirucka/tahak.md`, tisknutelná A4: po úrovních Windows cmd / Cisco IOS, „co ukáže“, „na co se zeptat“).
    Generuje se z registru příkazů v kódu a test hlídá, že tahák odpovídá tomu, co terminál umí.
    V taháku i odkaz na Cisco Packet Tracer (navazující nástroj pro CCNA).
64. **Průvodce úrovněmi až po dokončení všech úrovní** (každá změna by se musela promítat do dokumentace;
    tahák se doplňuje levně). Forma podle posudku didaktika (tmp/posudek-hriste.md): učitelská stránka na úroveň.
65. **Hřiště (volný editor topologie) se nedělá.** Volnou práci se sítí pokrývá Packet Tracer.
66. **Modelové situace** (další velký krok): (a) **nastavení uzlu** — student sám nastaví PC (IP, maska,
    brána, DNS), aby se dostal na server; jen konfigurace, bez hledání chyby; (b) **„síť nejde“** — hledání
    a oprava chyby v předpřipravené síti. Hotová topologie z úrovní 3–4, vyhodnocení „funguje / nefunguje
    a proč“, zadání odkazem. Specifikace až po taháku.
67. **Dlouhé texty strukturovat** (pilot: popis L4 v detailu úrovně 1 je zeď textu, dvojrole a)/b) zaniká).
    Detail vrstvy: oddělené bloky „Co řeší“ (a) a b) jako samostatné body s tučným klíčovým slovem),
    „Kdo se stará“, „Jak se jmenují data“; krátké věty. Platí pro všechny delší texty (vysvětlivky,
    poznámky): odrážky místo souvětí, klíčové slovo tučně, max ~3 řádky na blok. Znění vrstev zůstává
    podle rozh. 49 (Michal), mění se jen členění.
68. **Výběr modelových situací (Michal 2026-11-27), zdola nahoru:**
    1 odpojený kabel (L1: `ipconfig` → Media disconnected) · 3 konflikt IP adres (L2/L3: student odhalí
    přes `arp -a` — jedna IP, střídající se MAC; viníkem je zařízení bez detekce duplicity, např. síťová
    tiskárna, protože Windows by konflikt samy ohlásily, RFC 5227 — ověří projektant) · 4 (a) nastav Alici
    IP, masku, bránu, DNS · 5 (b) chybějící brána · 7 (b) IP mimo síť (překlep) · 10 (b) web neodpovídá —
    služba neběží / RST · 11 (a) nastav DNS server · 13 souhrnná „síť nejde“ s náhodně vybranou chybou
    z 1, 3, 5, 7, 10, 11, postup od L1 nahoru.
    Odložené (zeptat se Michala později): 2 kabel ve špatném portu, 6 špatná maska (proxy ARP),
    8 konfigurace routeru v IOS, 9 chybějící trasa zpět, 12 špatný DNS záznam.
69. **Modelové situace — sjednocení** (scenarios/ulohy.md didaktika × docs/spec/ulohy.md projektanta):
    - **Situace 3: tiskárna PRT1 má omylem IP brány 192.168.1.1** (ne Cyrila). Na Alicin ARP dotaz na bránu
      odpoví R1 i tiskárna; podle toho, čí odpověď platí, jde provoz k routeru (web jde), nebo k tiskárně
      (web nejde). `arp -a` ukáže u 192.168.1.1 střídající se MAC — tím sedí didaktikův příběh „web střídavě
      jde a nejde“. Oprava: změnit IP tiskárny. Jestli Windows přepíše záznam druhou odpovědí — „ověřit“.
    - Situace 10: oprava `sudo systemctl start nginx` na SRV1 (projektant).
    - Situace 4: výchozí stav APIPA 169.254.x.x; špatnou masku vyhodnocovač odmítne s vysvětlením bez
      simulace (proxy ARP se nemodeluje, rozh. 41).
    - Po zapojení kabelu (situace 1) se žádný ARP Announcement nekreslí — označené zjednodušení.
    - Odkaz `#uloha=N&seed=S`; pořadí v hodině podle didaktika (4, 1, 5, 7, 10; doma 11, 3, 13).
    - Nejistá místa (situace 7 brána mimo podsíť, výstupy Windows) zůstávají „ověřit“ (rozh. 46).

70. **Úlohy jsou ve výchozí stránce skryté** (Michal): menu „Úlohy“ se ukáže jen po odkazu `#uloha=N` nebo `#ulohy` (první úloha + menu) a pak zůstane v té záložce prohlížeče. Odkazy má učitel v taháku.
71. **Názvy a zadání úloh popisují příznak, nikdy příčinu** (Michal: úloha se nesmí jmenovat „Vadné DNS“). Úloha 11 → „Podle adresy ano, podle jména ne“. Příčinu zná jen učitel (sloupec v taháku).

## 2026-11-30 — připomínky Michala (KOMENTAR.md v mybrainu)

72. **Rozpojený kabel v úlohách bez velké cedulky.** Kabel vypadá „normálně“; stav spoje zjistí student až
    kliknutím na kolečko (konektor) ve spoji: malá karta „Spoj Alice – SW1 Fa0/1: spojeno / rozpojeno“ s akcí
    „Zapojit / Rozpojit“. Teprve po kliknutí se u rozpojeného spoje objeví červená vlaječka. Proč: admin při
    problému na L1 jde zkontrolovat spoj; klik = „teď zkoumám tenhle spoj“. Platí i pro úlohu 13.
73. **Méně „Simulátor zjednodušuje“.** Michal: opakované upozornění v každém příkazu a kroku je otravné a snižuje
    čitelnost. Nově: (a) **uvítací okno** při první návštěvě (stav v localStorage, znovu z odkazu „O simulátoru“
    v patičce) a odstavec v README: co je zjednodušeno obecně (preambule, pořadí bitů, náhodné porty, časy,
    IPv6, kontrolní součty jen naznačené, výstupy příkazů napodobené); (b) **v terminálu žádné poznámky
    o věrnosti simulace** („Simulátor: …“), jen věcné vysvětlení výstupu, pokud pomáhá; (c) v textech kroků
    zůstane zjednodušení jen tam, kde by bez něj vznikla miskoncepce (např. předvyplněná ARP tabulka v úrovni 2),
    a to jako **malý rozbalovací čip „≈ zjednodušeno“**, ne odstavec. Mění pravidlo „zjednodušení vždy výslovně
    označit“: označit ano, ale nenápadně a jen tam, kde na tom záleží.

74. **Čísla úloh na webu = pořadí v menu** (Michal 2026-11-30: „proč mají ta čísla i na webu?“). Interní
    čísla modelových situací (4, 1, 5, 7, 10, 11, 3, 13 z výběru v rozh. 68) studenty mátla. Na webu, v adrese
    a v taháku se úlohy číslují 1–8 podle `TASK_ORDER` (`taskNo()` v `js/ui/urlstate.js`); `#uloha=N` je pořadí
    v menu. Interní id zůstávají v kódu, testech a specifikaci (docs/spec/ulohy.md). Starší odkazy `#uloha=4`
    apod. teď vedou na jinou úlohu (pilot je ještě nepoužíval, `#ulohy` platí dál).

75. **Tab doplňuje příkazy v terminálu** (Michal 2026-11-30: studenty učí doplňovat tabulátorem). Slova bere
    jen z registru příkazů (`js/cli/commands.js`), takže nikdy nedoplní něco, co terminál neumí; zástupná slova
    (`<IP>`, `<URL>`) nedoplňuje. Linux (bash): jediná shoda → slovo a mezera, víc shod → společný začátek,
    druhý Tab vypíše možnosti. Cisco IOS: doplní i po zkratkách (`sh ip ro` → `sh ip route`), při víc shodách
    nic (možnosti ukáže `?`), stejně jako skutečné IOS. Windows: chová se jako bash. Vědomé zjednodušení:
    skutečný `cmd.exe` Tabem doplňuje jen názvy souborů, ne příkazy (PowerShell příkazy doplňuje); pro výuku
    návyku „piš začátek a Tab“ je to užitečnější a miskoncepci to nevytváří. Shift+Tab dál přesouvá fokus
    (přístupnost). Kód `js/cli/complete.js`, testy `tests/core/complete.test.js` a interact.html.

## 2026-12-01 — vzhled bez ořezů, malého písma, překryvů a slabého kontrastu

76. **Vzhled hlídá automatický test** `tests/browser/layout.html` (v `tests/run_all.sh`). V iframe
    1280×720 a 1920×1080 projde všechny kroky úrovní 1–4 (ISO/OSI; TCP/IP v 720p úrovně 1–3, v 1080p
    úroveň 1), v 720p v půlce každé úrovně detail vrstvy L4 a všechny záložky rentgenu, úlohy 1–8, terminál,
    dialogy (IPv4 u Alice, tiskárna, karta spoje, kontrolní otázky, uvítací okno) a krok s „Omezit
    animace“. Hlásí s místem (úroveň, krok, selektor, text): **písmo** pod 14 px (i po `transform:
    scale` předků) a `letter-spacing` pod −0,06 em, **ořez** (overflow hidden, „…“, text přes okraj
    rámečku včetně vnitřního stínu a obrysu dovnitř, pod ohybem okna, vodorovný posuvník u panelu
    s textem), **překryv** (text přes text, plovoucí štítek přes text nebo buňku vrstvy) a **kontrast**
    pod 4,5:1 (barva textu proti pozadí s průhledností předků, u šrafování nejhorší barva).
    **14 px je tvrdá mez testu; 15 px z rozh. 53 zůstává cílem mimo husté tabulky** (hlídá ruční
    kontrola); kde 15 px jde bez potíží, má 15 px. Výjimky jsou v testu vyjmenované i s důvodem:
    číslo v odznaku vrstvy `svg.b` jen tam, kde je vedle vidět název vrstvy (v řádcích „sem nic
    nedorazí“ a se zahozením je číslo vrstvy textem 14 px); tmavý terminál. Povolené dvojice překryvu: blok zprávy
    u odesílatele či příjemce smí zakrýt buňky věží ve stejné výšce (rozh. 38; u zařízení stojí
    nad jeho věží, rozh. 48, 52) a poznámka pod blokem popisek „médium (kabel)“; jiné překryvy
    bloku test hlídá. Text nesmí přesáhnout svůj panel (dřív blok v úrovni 2 v kroku 7 zasahoval
    do ovládací lišty; věta o zahození nad blokem je v 720p skrytá, údaj je v řádku L2, v kartě
    Cyrila i ve vysvětlivce). Na a598a93 test našel 423 různých nálezů (7 630 výskytů
    v 353 stavech: kontrast 115, písmo 107, překryv 106, ořez 94, animace 1), po opravách 0
    (běžná sada má kvůli času běhu 318 stavů, bez TCP/IP úrovně 4).
    Proč: zkušební recenze podle cizích pravidel (impeccable, Emil Kowalski) ukázala, že rozh. 53
    a 54 se při ručních kontrolách snímků porušují. Opravy:
    (a) **Řádek L4 „Transportní / segment“** v úzkých sloupcích úrovní 2 a 3: stopa L4 je vyšší
    (1,7fr, ve sloupcích vrstev i v pruhu „U“), písmo se nezmenšuje; aktivní vrstva má v nízkých
    řádcích silný okraj jen po stranách. Přeskočená L4 (ICMP) má „bez portů“ jako PDU řádku,
    zahozená vrstva „⊗ zahodil“. Věta u zahazujícího uzlu „cíl …:02 ≠ moje …:03“ (za „≠“ pevná
    mezera); když se do sloupce nevejde, kratší „pro …:02, já …:03“ (ARP: „hledá .1 ≠ moje .30“ /
    „hledá .1, já .30“), vybírá se podle skutečné šířky.
    (b) **Písmo nikde pod 14 px** (štítek „Teď Bob“ 15 px, „sem nic nedorazí“, ARP štítek,
    nadpisy bloků detailu, malé texty dialogů, `kbd`, `<small>` obecně `max(14px, .83em)`).
    Patička 14 px: „© 2026 Michal Kočer · MIT · CC BY 4.0 · O simulátoru“ (licence v patičce
    zůstává, Michal); plné odkazy (licence, zdrojový kód, „Pro učitele“) jsou v uvítacím okně.
    (c) **Popis úrovně v záhlaví** bez „…“: celý, když se nevejde, krátká podoba (`short`
    v `js/levels.js`, např. „ping přes R1“), když ani ta, skryje se; celý zůstane v tooltipu
    tlačítka úrovně (main.js měří při změně textu a velikosti okna).
    (d) **Kontrast:** ztlumení panelů mimo ohnisko (rozh. 56b) už není průhledností (barevný text
    na tónu vrstvy klesl na 3,5:1), ale šedým podkladem, světlejším čárkovaným okrajem
    a odbarvením (`saturate`, drží jas). Terminál (`#termwin`) se v krocích ani v úlohách
    neztlumuje. Neaktivní tlačítka mají text `--muted` (7:1) a čárkovaný rámeček, zamčená
    nápověda dál říká „zamčeno“. Sloupec „sem nic nedorazí“, nezúčastněné PC v úrovni 4
    a odcházející hlavička bez průhlednosti pod 0,9.
    (e) **Překryvy v úrovni 3 a 4:** věže mají ve všech buňkách názvy vrstev; jméno zařízení
    (SW1, R1, SW2) je pod věží v řadě s popisky rozhraní, které odpovídají skutečné straně (SRV1 →
    Alice: vlevo Gi0/1). „starý / nový rámec“ jen v šířce úseku kabelu (v úrovni 4 v úzkém úseku
    jen „starý“ / „nový“); štítky rámce na kabelu v topologii mají šipku směru vně textu a směr
    i pro čtečku, „ztracen“ má i křížek a čárkovaný okraj. Karty PC mají místo pro štítek ARP
    a štítky „odesílatel / přijal“; tabulky v pravém panelu se lámou (bity masky po bajtech,
    zvýrazněné řádky mají místo pro vnitřní stín); záhlaví karty tipu se vejde na řádek; legenda
    úrovně 2 nesahá pod popisek kabelu. Pásek bitů v úrovni 3 dědil omylem `.r3` (sloupec karty
    routeru). Role sloupců v úrovni 3 podle skutečné zprávy (Echo Reply Bob → Alice: Alice vlevo
    je příjemce, rozh. 50).
    (f) **Animace:** křivky jako proměnné `--ease-out`, `--ease-move`, `--ease-in` na `:root`;
    „tip-pop“ a pulz štítku „Teď Bob“ se násobí `--k` (rychlost) a pauza je zmrazí, pulz je
    střídmější (1,08); odcházející hlavička se nezmenšuje. Při „Omezit animace“ (i OS) zůstane
    průchod vrstvami jako statická stopa: plný obrys prošlých řádků a pořadí se šipkou („1 ↓“)
    vně řádku (čárkování v řádcích znamená „čeká“).
    (g) **1920×1080:** stránka se zatím neškáluje; test v 1080p prochází. O škálování rozhodne
    Michal po zkoušce na projektoru.
    Nová výjimka v testu = rozhodnutí, ne pohodlí; postup a známá omezení testu v `docs/VYVOJ.md`
    kap. 8.
