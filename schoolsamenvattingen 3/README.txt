SCHOOLSAMENVATTINGEN — Static site for InfinityFree
======================================================

l?GrHb"We(Tq5y*v\e|Lkg0d

CONTENTS
--------
  index.html        Startup / keuzemenu (9 vakken)
  style.css         Globale styling (light + dark mode)
  script.js         Dark-mode toggle, quotes, page-transitions
  vakken/           9 samenvattingspagina's
    latijn.html
    scheikunde.html
    natuurkunde.html
    maatschappijleer.html
    wiskunde-b.html
    geschiedenis.html
    engels.html
    biologie.html
    nederlands.html

LOKAAL TESTEN
-------------
  Dubbelklik index.html  (werkt direct in elke browser).
  Of: in deze map een terminal openen en draaien:
      python3 -m http.server 8000
      → open http://localhost:8000

INFINITYFREE — STAP VOOR STAP
=============================

1. ACCOUNT AANMAKEN
   - Ga naar https://infinityfree.net  →  "Sign Up"
   - Bevestig je e-mail.

2. NIEUWE HOSTING ACCOUNT
   - Client area → "Create Account"
   - Kies een gratis subdomein, bv.  mijnsamenvattingen.rf.gd
     (Of koppel later een eigen domein.)
   - Wacht ~1 minuut tot het account "Active" is.

3. FTP GEGEVENS OPVRAGEN
   - Klik op je hosting account → tab "FTP Details"
     Je krijgt:
       FTP Hostname : ftpupload.net   (of bv. ftpupload.net)
       FTP Username : if0_XXXXXXXX
       FTP Password : (je wachtwoord)
       Port         : 21

4. FTP CLIENT (FILEZILLA) INSTALLEREN
   - Download FileZilla Client: https://filezilla-project.org/
   - Open FileZilla → bovenin invullen:
       Host:    ftpupload.net
       User:    if0_XXXXXXXX
       Pass:    ********
       Port:    21
     en klik "Quickconnect".

5. UPLOADEN
   - Rechts in FileZilla zie je de server. Open de map  htdocs/
     (ALLES MOET DAARIN — andere mappen zijn niet publiek.)
   - Sleep vanuit de linker kant:
        index.html
        style.css
        script.js
        de map vakken/  (compleet)
     naar  htdocs/  op de server.
   - Wacht tot alle bestanden groen worden (klaar).

6. WEBSITE OPENEN
   - Ga naar  http://mijnsamenvattingen.rf.gd
     (of welk subdomein je gekozen hebt).
   - Eerste keer kan 5–15 min duren ivm DNS.

7. EIGEN DOMEIN (OPTIONEEL)
   - Client area → "Addon Domains" → je domein toevoegen.
   - Stel bij je domeinregistrar de nameservers in op:
       ns1.epizy.com
       ns2.epizy.com
       ns3.epizy.com
       ns4.epizy.com

TROUBLESHOOTING
---------------
- 403 Forbidden:           Bestanden staan niet in /htdocs/.
- Pagina zonder styling:   style.css niet geüpload of pad fout.
- Vakpagina 404:           map  vakken/  niet meegenomen.
- Dark mode doet niets:    script.js niet geüpload (check console).
- Pagina laadt traag:      Hard refresh met Ctrl+F5; InfinityFree cachet.
- Site offline na dagen geen bezoek: log opnieuw in op client area
  (gratis accounts gaan in suspend bij langere inactiviteit).

TIPS
----
- Wil je iets aanpassen? Edit lokaal, upload opnieuw via FTP (overschrijf).
- Voeg makkelijk een nieuw vak toe: kopieer een file in /vakken/ en
  voeg een nieuwe <a class="subject"> in index.html toe.

Succes met de toetsweek! 📚
