# Fahrrad-Fitting, Sattelhöhen- und Reifendruck-Rechner | VELO FIT

[English](README.md) · [繁體中文](README.zh-Hant.md) · [简体中文](README.zh-Hans.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md)

Kostenloser Open-Source-Rechner für Bike-Fitting und Reifendruck-Referenzwerte bei Rennrad, Gravelbike, Mountainbike (MTB) und anderen Fahrrädern. Sattelhöhe aus der Schrittlänge abschätzen, Cockpit-Reichweite prüfen, Vorbaulänge und -winkel vergleichen sowie Reifendruck (PSI/bar) nach Fahrergewicht und Reifengröße nachschlagen. Mehrere Fahrer- und Fahrradprofile speichern. Läuft ohne Konto oder zusätzliche Abhängigkeiten im mobilen Browser.

## Funktionen

- **Fahrerprofile:** Name, Körpermaße, Gewicht mit Ausrüstung und Haltung getrennt von Fahrradprofilen speichern und wechseln. Neue Fahrradprofile speichern Fahrzeugdaten; alte Profile bleiben ladbar.
- **Schnelleinstellung:** Startwerte für Sattelhöhe und Cockpit aus Körpermaßen; Reifendruckreferenz aus Reifenspezifikationen und Fahrergewicht.
- **Detaileinstellung:** Vorbaulänge, Winkel und Spacer vergleichen; Reifen- und Felgengrenzen für Vorder- und Hinterrad getrennt eingeben.
- **Meine Garage:** Mehrere Fahrradprofile im Browser speichern und laden.
- **Acht Fahrradtypen:** Rennrad, Endurance-Rennrad, Gravelbike, City-/Trekkingrad, MTB, Faltrad, Kinder-/Jugendrad und E-Bike.
- Keine externe API, kein Konto, kein Backend und kein Build-Schritt.

## Erste Schritte

Im Projektverzeichnis einen statischen Webserver starten (Python 3):

```sh
python3 -m http.server 8000
```

http://localhost:8000 öffnen. Bei Bereitstellung über HTTPS lässt sich die App in iPhone Safari über „Teilen → Zum Home-Bildschirm“ hinzufügen. Andere mobile Browser bieten je nach Gerät ähnliche Optionen. Der Host muss erreichbar sein; Offline-Betrieb wird nicht zugesichert.

Berechnungs- und Sprachtests mit Node.js ab Version 18 ausführen:

```sh
node --test tests/*.test.js
```

## Sprachen

Traditionelles und vereinfachtes Chinesisch, Englisch, Japanisch, Deutsch und Spanisch. Die Browsersprache wird erkannt; nicht unterstützte Sprachen fallen auf Englisch zurück. Die Auswahl wird gespeichert und ändert weder Einstellungen noch Berechnungsergebnisse. Direkte Sprachauswahl: `?lang=en`, `?lang=zh-Hant`, `?lang=zh-Hans`, `?lang=ja`, `?lang=de`, `?lang=es`. Übersetzungen stehen in [i18n.js](i18n.js), die gemeinsame Oberfläche in [localized.js](localized.js). Die älteren Dateien app.js und quick.js dienen nur als Referenz und werden nicht ausgeführt.

## Berechnungsgrundlagen

- [Giant](https://www.giant-bicycles.com/tw/adjusting-your-saddle): Schrittlänge × 0,883 als Ausgangswert von der Tretlagermitte bis zur Satteloberfläche.
- [Cycling UK](https://www.cyclinguk.org/cycle-magazine/size-bike-need): Grober Cockpit-Check, keine exakte Vorbauempfehlung.
- [Schwalbe 2015, p. 37](https://www.schwalbe.com/media/32/85/58/1694006374/Schwalbe-TechInfo-2015_GB.pdf#page=37): Übliche Reifendruck-Referenzwerte.
- [ENVE Road](https://enve.com/pages/road-paved-tire-pressure) und [ENVE Gravel](https://enve.com/pages/gravel-dirt): Unterstützte Tubeless-Reifen-/Felgenkombinationen.
- [SRAM / Zipp](https://axs.sram.com/guides/tire/pressure): Ausführlichere Angaben zu Systemgewicht, Reifenkonstruktion, Felgeninnenweite und Untergrund.

Die Berechnung interpoliert innerhalb unterstützter Referenzbereiche, ohne zu extrapolieren. Sie schätzt keine individuelle Lastverteilung zwischen Vorder- und Hinterrad. Fehlende Bauteilgrenzen und Werte außerhalb der Bereiche werden gekennzeichnet.

## Sicherheit

Nur Ausgangswerte zu Lernzwecken, kein professionelles Bike-Fitting, keine medizinische Beurteilung und keine zertifizierte Druckempfehlung. Vor Änderungen die tatsächlichen Herstellerspezifikationen von Reifen, Felge, Rahmen, Gabel, Sattelstütze, Vorbau und anderen Teilen prüfen. Der Raddurchmesser allein bestimmt den Druck nicht. Kinder-, Kleinrad-, Lasten- und Sonderkonfigurationen benötigen eigene Richtlinien. Niemals den niedrigsten aller geltenden Höchstwerte überschreiten; bei widersprüchlichen Grenzen abbrechen und einen Fahrradfachbetrieb konsultieren. Tatsächliche Geometrie, Haltung und Kontrolle prüfen. Bei Schmerzen, Taubheit, Instabilität oder Schwierigkeiten beim Bremsen nicht weiterfahren.

## Datenschutz

Einstellungen bleiben lokal im Browser; keine Gerätesynchronisierung. Das Löschen der Websitedaten entfernt die Einstellungen. Keine Analyse-Tracker und kein Backend. Das Repository enthält keine privaten Fahrerdaten oder Hosting-Zugangsdaten. Externe Links unterliegen den Richtlinien der jeweiligen Websites.

## Lizenz

[MIT](LICENSE) für den ursprünglichen Anwendungscode und die eigenen visuellen Inhalte. Markennamen, verlinkte Herstellerdokumente und Referenzdaten Dritter dienen der Information; die Rechte verbleiben bei den jeweiligen Rechteinhabern. Dieses Projekt lizenziert keine Drittquellen neu.
