# tcpipsim

Výukový simulátor sítě TCP/IP v prohlížeči. Ukazuje vrstvový model ISO/OSI a TCP/IP,
zapouzdření dat, adresaci a směrování po úrovních od principu k realitě. Skutečné hlavičky
protokolů jsou vidět „na kliknutí“ (rentgen), příkazy si student zkusí v terminálu
(Windows cmd, zjednodušené Cisco IOS).

Určeno pro seminář informatiky 4. ročníku gymnázia (příprava na technickou VŠ a Cisco CCNA,
maturita z IVT – okruh Počítačové sítě).

**Spustit:** https://mkgymji.github.io/tcpipsim/

## Úrovně

| Úroveň | Obsah | Stav |
|---|---|---|
| 1 Obálky | vrstvy ISO/OSI a TCP/IP, zapouzdření a rozbalení zprávy | hotovo |
| 2 Adresy | MAC, IP, port; hub vs. switch, MAC tabulka; UDP | hotovo |
| 3 Směrování | ARP, ping (ICMP), brána, router, směrovací tabulka, TTL, tracert, hledání chyb | hotovo |
| 4 Transport a aplikace | DNS (UDP), TCP handshake, HTTP, ukončení spojení, socket a multiplex, retransmise | hotovo |
| 5 Směrem k CCNA | NAT a internet (seznam.cz), konfigurace IOS, VLAN, STP… | plánováno |

Odkaz na konkrétní krok: `#u=<úroveň>&k=<krok>&m=osi|tcpip`, např.
https://mkgymji.github.io/tcpipsim/#u=3&k=12

## Co simulátor zjednodušuje

Simulátor je věrný v tom, na čem záleží (formáty hlaviček, pořadí zpráv, rozhodování switche a routeru), ale některé detaily vynechává. Na drátě nekreslí preambuli a bity ukazuje bajt po bajtu, jak se zapisují (síťová karta je vysílá v jiném pořadí). Zdrojové porty a počáteční čísla TCP (ISN) volí pevně místo náhodně, aby šel stejný průběh zopakovat. Časy jsou orientační. IPv6 vynechává. Kontrolní součty (FCS, checksum) jen naznačuje. Výpisy příkazů Windows, Cisco IOS a Linuxu napodobuje a zkracuje.
Kde by zjednodušení mohlo splést (například předvyplněná ARP tabulka v úrovni 2), je u kroku malý
rozbalovací čip „≈ zjednodušeno“. Stejný text ukáže uvítací okno simulátoru (odkaz „O simulátoru“ v patičce).

## Další simulátory

Pro běžnou výuku informatiky nebo nižší ročníky se hodí jednodušší české nástroje, kde student
síť poskládá a vyzkouší bez detailu hlaviček a příkazů:

- [Stavba sítě](https://www.hampeiselearning.cz/procvicovani/aplikace/stavba-site/) (Hampeis E-Learning)
- [Síťová stavebnice](https://site.zdenekstasta.cz/) ([Zdeněk Šťasta](https://zdenekstasta.cz/), učitel informatiky)

## Technika

Čisté HTML, CSS a JavaScript (ES moduly), bez build kroku a bez cizích knihoven.
Jádro simulace je bez DOM a testuje se v Node (`node --test`), celé testy `bash tests/run_all.sh`
(potřebuje Node a Chromium). Chování protokolů se ověřuje proti RFC testovacími vektory
v `tests/vectors/`.

- Pro učitele: příručka `prirucka/` (tahák příkazů terminálu `prirucka/tahak.md`)
- Vývoj a architektura: `docs/VYVOJ.md`
- Rozhodnutí (mají přednost před ostatními dokumenty): `docs/rozhodnuti.md`
- Didaktika a úrovně: `docs/didaktika.md`, scénáře `scenarios/`
- Slovník pojmů: `docs/slovnik.md`
- Specifikace protokolů: `docs/spec/`
- Role agentů vývojového týmu: `.claude/agents/`

## Licence

© 2026 Michal Kočer.
Kód je pod licencí [MIT](LICENSE). Výukové texty (scénáře, dokumentace, prototypy) jsou pod
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.cs) – můžete je upravovat a sdílet
s uvedením autora. Projekt nepoužívá žádný cizí kód ani knihovny.

Cisco a Cisco IOS jsou ochranné známky společnosti Cisco Systems, Inc.; Windows je ochranná známka
společnosti Microsoft. Simulátor s nimi není spojen, jen napodobuje výstupy příkazů pro výuku.
