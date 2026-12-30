import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Datenschutz | LuMa Labs",
  description: "Datenschutzerklärung von lumalabs.ch nach dem Schweizer Datenschutzgesetz (DSG)",
};

export default function DatenschutzPage() {
  return (
    <LegalPage eyebrow="Rechtliches" title="Datenschutzerklärung">
      <section>
        <p>
          Diese Erklärung informiert darüber, welche Personendaten beim Besuch von
          lumalabs.ch und bei der Nutzung von LuMa Lay bearbeitet werden. Sie richtet sich nach dem Schweizer
          Datenschutzgesetz (DSG). Stand: Dezember 2026.
        </p>
      </section>

      <section>
        <h2>Verantwortlicher</h2>
        <p>
          Luis Moran, Schweiz · <a href="mailto:luis.moran@mail.ch">luis.moran@mail.ch</a>
          <br />
          Weitere Angaben im <Link href="/impressum">Impressum</Link>.
        </p>
      </section>

      <section>
        <h2>Kein Tracking</h2>
        <p>
          Diese Website verwendet keine Analyse- oder Werbedienste, keine Tracking-Cookies
          und keine Social-Media-Plugins. Die Schrift (Inter) wird von dieser Website selbst
          ausgeliefert; es wird dafür keine Verbindung zu Google aufgebaut.
        </p>
      </section>

      <section>
        <h2>Hosting und Server-Logs</h2>
        <p>
          Die Website wird bei Vercel Inc. (USA) betrieben. Beim Aufruf werden technisch
          notwendige Daten verarbeitet, insbesondere IP-Adresse, Zeitpunkt, aufgerufene
          Adresse, Browser und Betriebssystem. Sie dienen dem Betrieb, der Sicherheit und
          der Fehleranalyse und werden nach kurzer Zeit gelöscht. Dabei können Daten in die
          USA übermittelt werden; Vercel stellt dafür vertragliche Garantien
          (Standardvertragsklauseln) bereit.
        </p>
      </section>

      <section>
        <h2>Karten (CARTO)</h2>
        <p>
          Die Hintergrundkarten in LuMa RADAR werden direkt von CARTO geladen. Dabei erhält
          CARTO technisch bedingt die IP-Adresse des Browsers und die angefragten
          Kartenausschnitte. Es gelten die Datenschutzbestimmungen von CARTO.
        </p>
      </section>

      <section>
        <h2>Daten in LuMa RADAR</h2>
        <ul>
          <li>
            Flug-, Satelliten- und Himmelsdaten (OpenSky Network, adsb.lol, CelesTrak,
            OurAirports, Natural Earth) werden über den Server dieser Website abgerufen.
            Dabei werden keine Daten über Besucher an diese Dienste weitergegeben.
          </li>
          <li>
            Der Zwischenspeicher für Flugdaten (Redis Cloud) enthält ausschliesslich
            Flugdaten, keine Besucherdaten.
          </li>
          <li>
            Die Ortssuche im SAT-Modus wird über den Server an OpenStreetMap (Nominatim)
            weitergeleitet. Übermittelt wird nur der eingegebene Suchbegriff.
          </li>
          <li>
            „My Location“ fragt den Standort nur nach Zustimmung im Browser ab. Er wird
            ausschliesslich im Browser für die Berechnung verwendet und nicht gespeichert.
          </li>
          <li>
            Einstellungen wie Panel-Positionen oder Beobachtungslisten werden lokal im
            Browser gespeichert (Local Storage) und nicht übertragen.
          </li>
        </ul>
      </section>

      <section>
        <h2>Daten im BOG Energy Studio</h2>
        <ul>
          <li>
            Projekte und Eingaben werden ausschliesslich lokal im Browser gespeichert (Local
            Storage) oder als Datei heruntergeladen. Sie werden nicht an diese Website übertragen.
          </li>
          <li>
            Beim Laden von Klimadaten werden nur die eingegebenen Koordinaten über den Server
            dieser Website an PVGIS (Gemeinsame Forschungsstelle der Europäischen Kommission)
            weitergeleitet.
          </li>
        </ul>
      </section>

      <section>
        <h2>Daten im BOG Kanalnetz und BOG Sanitär</h2>
        <ul>
          <li>
            Projekte und Eingaben werden ausschliesslich lokal im Browser gespeichert (Local
            Storage) oder als Datei heruntergeladen. Sie werden nicht an diese Website übertragen.
          </li>
        </ul>
      </section>

      <section>
        <h2>Daten in LuMa Lay</h2>
        <p>
          LuMa Lay ist ein Overlay-Programm für iRacing. Die Anmeldung läuft über Discord und
          einen eigenen Dienst (lay.lumalabs.ch). Sie dient dazu, das Programm nur
          freigegebenen Personen zugänglich zu machen und Updates auszuliefern.
        </p>
        <ul>
          <li>
            Gespeichert werden Discord-Nummer und Anzeigename, der Zeitpunkt der ersten und der
            letzten Nutzung, die Programmversion, der Stand der Freigabe und ein
            Prüfwert (Hash) des Anmeldeschlüssels. Passwort, E-Mail-Adresse und Serverliste
            von Discord werden nicht abgefragt.
          </li>
          <li>
            Die Daten liegen auf einem eigenen Server in der Schweiz. Name, Version und letzte
            Nutzung sieht zudem die Leitung des Discord-Servers LuMa SimRacing in einem
            internen Kanal.
          </li>
          <li>
            Die Verbindung zum Dienst läuft über Cloudflare. Cloudflare und Discord (beide USA)
            verarbeiten dabei technisch bedingt Daten wie die IP-Adresse. Es gelten deren
            Datenschutzbestimmungen. Der Dienst selbst speichert keine IP-Adressen.
          </li>
          <li>
            Eine Anmeldung verfällt nach 90 Tagen ohne Nutzung. Die übrigen Angaben bleiben
            gespeichert, bis ihre Löschung verlangt wird.
          </li>
          <li>
            Wer sich für ein Rennen anmeldet, speichert beim LuMa Bot Anzeigename,
            Discord-Nummer, Klassen, Startzeiten, Angaben zu iRating und Notiz sowie das Team.
            Die Meldung ist auf dem Discord-Server LuMa SimRacing für die Mitglieder sichtbar
            und bleibt, bis die Rennleitung das Rennen löscht.
          </li>
          <li>
            Für Stintpläne gehen die Namen der eingeteilten Fahrer an LuMa Stint
            (stint.lumalabs.ch) auf demselben Server. LuMa Stint erhält bei der Anmeldung
            Name, Kennung und Teams von Garage 61 und setzt ein technisch notwendiges
            Sitzungs-Cookie. Eine Anmeldung verfällt nach 30 Tagen ohne Nutzung.
          </li>
          <li>
            Einstellungen, Dashes und Fahrdaten bleiben auf dem eigenen PC und werden nicht an
            LuMa Labs übertragen. Wer im Programm Webseiten wie YouTube oder Twitch öffnet,
            verbindet sich direkt mit dem jeweiligen Anbieter.
          </li>
        </ul>
      </section>

      <section>
        <h2>Geschützte Bereiche</h2>
        <p>
          Für das private Portal und das Control Center wird nach dem Login ein technisch
          notwendiges Sitzungs-Cookie gesetzt. Diese Bereiche sind nicht öffentlich.
        </p>
      </section>

      <section>
        <h2>Ihre Rechte</h2>
        <p>
          Sie können Auskunft über Ihre Personendaten verlangen sowie deren Berichtigung
          oder Löschung. Eine E-Mail an{" "}
          <a href="mailto:luis.moran@mail.ch">luis.moran@mail.ch</a> genügt.
        </p>
      </section>
    </LegalPage>
  );
}
