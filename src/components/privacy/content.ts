import { CONTACT_EMAIL } from "../../config";
import type { Language } from "../../i18n/translations";

type Link = { label: string; url: string };
export type PrivacySection = { title: string; paragraphs: string[]; list?: string[]; links?: Link[] };
type PrivacyContent = { title: string; updated: string; sections: PrivacySection[] };

const GITHUB_PRIVACY = "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement";
const GITHUB_PAGES = "https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection";
const PROTON_PRIVACY = "https://proton.me/legal/privacy";
const AUTHORITY = "https://www.lda.brandenburg.de/";

export const privacyContent: Record<Language, PrivacyContent> = {
  de: {
    title: "Datenschutzerklärung",
    updated: "Stand: 29. Dezember 2026",
    sections: [
      {
        title: "1. Verantwortlicher",
        paragraphs: [
          "Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:",
          `Sebastian Feustel, E-Mail: ${CONTACT_EMAIL}`,
        ],
      },
      {
        title: "2. Das Wichtigste in Kürze",
        paragraphs: [
          "Diese Website setzt keine Cookies und verwendet weder Analyse- oder Tracking-Dienste noch Werbung. Schriften, Icons, Bilder und Skripte werden zusammen mit der Website ausgeliefert und nicht von weiteren Drittanbietern nachgeladen. Personenbezogene Daten fallen nur beim technischen Abruf der Seite an sowie dann, wenn du mir eine E-Mail schreibst.",
        ],
      },
      {
        title: "3. Hosting über GitHub Pages",
        paragraphs: [
          "Diese Website wird über GitHub Pages bereitgestellt, einen Dienst der GitHub, Inc. (San Francisco, USA) und der GitHub B.V. (Prins Bernhardplein 200, Amsterdam, Niederlande). Beim Aufruf der Seite übermittelt dein Browser technisch notwendige Daten an die Server von GitHub, insbesondere:",
        ],
        list: [
          "IP-Adresse",
          "Datum und Uhrzeit des Abrufs",
          "abgerufene Adresse (URL) und gegebenenfalls die zuvor besuchte Seite (Referrer)",
          "Angaben zu Browser und Betriebssystem (User-Agent) sowie bevorzugte Sprache",
        ],
      },
      {
        title: "4. Zweck, Rechtsgrundlage und Speicherdauer beim Hosting",
        paragraphs: [
          "Die Verarbeitung ist nötig, um die Website auszuliefern und ihre Sicherheit zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; das berechtigte Interesse liegt im sicheren und zuverlässigen Betrieb dieser Website. Ohne diese Daten kann die Seite nicht angezeigt werden.",
          "Nach eigenen Angaben protokolliert und speichert GitHub die IP-Adressen der Besucher von GitHub-Pages-Seiten zu Sicherheitszwecken. Ich habe keinen Zugriff auf diese Protokolle und keinen Einfluss auf ihre Speicherdauer. Diese richtet sich nach den Vorgaben von GitHub.",
          "Dabei können Daten in die USA übertragen werden. GitHub ist nach eigenen Angaben unter dem EU-U.S. Data Privacy Framework zertifiziert (Angemessenheitsbeschluss der EU-Kommission, Art. 45 DSGVO) und stützt sich im Übrigen in der Regel auf Standardvertragsklauseln.",
        ],
        links: [
          { label: "Datenschutzerklärung von GitHub", url: GITHUB_PRIVACY },
          { label: "Datenerhebung bei GitHub Pages", url: GITHUB_PAGES },
        ],
      },
      {
        title: "5. Lokaler Speicher (localStorage)",
        paragraphs: [
          "Wenn du über die Schaltflächen in der Navigation das Design oder die Sprache umstellst, wird deine Auswahl im lokalen Speicher deines Browsers abgelegt, damit sie beim nächsten Besuch erhalten bleibt:",
        ],
        list: ["theme: helles oder dunkles Design", "lang: Deutsch oder Englisch"],
      },
      {
        title: "6. Hinweise zum lokalen Speicher",
        paragraphs: [
          "Diese Werte bleiben auf deinem Gerät, werden nicht an mich oder Dritte übertragen und enthalten keine Kennung. Die Speicherung ist für die von dir ausdrücklich gewünschte Funktion unbedingt erforderlich und daher nach § 25 Abs. 2 Nr. 2 TDDDG ohne Einwilligung zulässig. Die Einträge bleiben bestehen, bis du sie über die Einstellungen deines Browsers löschst.",
        ],
      },
      {
        title: "7. Kontakt per E-Mail",
        paragraphs: [
          "Wenn du mir eine E-Mail schreibst, verarbeite ich deine E-Mail-Adresse, den Inhalt der Nachricht und weitere von dir mitgeteilte Angaben, um dein Anliegen zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit es um einen Vertrag oder dessen Anbahnung geht, ansonsten Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung von Anfragen). Die Angaben sind freiwillig; ohne sie kann ich dir allerdings nicht antworten.",
          "Mein Postfach wird von der Proton AG in der Schweiz betrieben. Für die Schweiz besteht ein Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO).",
          "Ich lösche die Nachrichten, sobald sie für die Bearbeitung nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.",
        ],
        links: [{ label: "Datenschutzerklärung von Proton", url: PROTON_PRIVACY }],
      },
      {
        title: "8. Links zu anderen Websites",
        paragraphs: [
          "Diese Website enthält einfache Links zu externen Seiten, zum Beispiel LinkedIn und GitHub. Erst wenn du einen solchen Link anklickst, werden Daten an den jeweiligen Anbieter übertragen. Für die Verarbeitung dort ist dieser Anbieter verantwortlich.",
        ],
      },
      {
        title: "9. Deine Rechte",
        paragraphs: ["Du hast im Rahmen der gesetzlichen Voraussetzungen folgende Rechte:"],
        list: [
          "Auskunft über deine gespeicherten Daten (Art. 15 DSGVO)",
          "Berichtigung unrichtiger Daten (Art. 16 DSGVO)",
          "Löschung (Art. 17 DSGVO)",
          "Einschränkung der Verarbeitung (Art. 18 DSGVO)",
          "Datenübertragbarkeit (Art. 20 DSGVO)",
        ],
      },
      {
        title: "10. Widerspruchsrecht (Art. 21 DSGVO)",
        paragraphs: [
          "Soweit ich Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeite, kannst du dieser Verarbeitung aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit widersprechen.",
          `Zur Ausübung deiner Rechte genügt eine E-Mail an ${CONTACT_EMAIL}.`,
        ],
      },
      {
        title: "11. Beschwerderecht",
        paragraphs: [
          "Du kannst dich bei einer Datenschutz-Aufsichtsbehörde beschweren, insbesondere an deinem Aufenthaltsort, deinem Arbeitsplatz oder dem Ort des mutmaßlichen Verstoßes (Art. 77 DSGVO). Die für mich zuständige Behörde ist:",
          "Die Landesbeauftragte für den Datenschutz und für das Recht auf Akteneinsicht Brandenburg, Stahnsdorfer Damm 77, 14532 Kleinmachnow, E-Mail: poststelle@lda.brandenburg.de",
        ],
        links: [{ label: "Website der Landesbeauftragten", url: AUTHORITY }],
      },
      {
        title: "12. Automatisierte Entscheidungen",
        paragraphs: ["Eine automatisierte Entscheidungsfindung einschließlich Profiling (Art. 22 DSGVO) findet nicht statt."],
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    updated: "Last updated: 29 December 2026. This is a translation; the German version is authoritative.",
    sections: [
      {
        title: "1. Controller",
        paragraphs: [
          "The controller responsible for data processing on this website under the General Data Protection Regulation (GDPR) is:",
          `Sebastian Feustel, email: ${CONTACT_EMAIL}`,
        ],
      },
      {
        title: "2. The short version",
        paragraphs: [
          "This website sets no cookies and uses no analytics, tracking or advertising. Fonts, icons, images and scripts are delivered with the website and are not loaded from other third parties. Personal data is only processed when the page is technically requested and when you send me an email.",
        ],
      },
      {
        title: "3. Hosting on GitHub Pages",
        paragraphs: [
          "This website is hosted on GitHub Pages, a service of GitHub, Inc. (San Francisco, USA) and GitHub B.V. (Prins Bernhardplein 200, Amsterdam, Netherlands). When you open the page, your browser sends technically necessary data to GitHub's servers, in particular:",
        ],
        list: [
          "IP address",
          "date and time of the request",
          "requested address (URL) and, where applicable, the previously visited page (referrer)",
          "browser and operating system details (user agent) and preferred language",
        ],
      },
      {
        title: "4. Purpose, legal basis and retention for hosting",
        paragraphs: [
          "This processing is necessary to deliver the website and keep it secure. The legal basis is Art. 6(1)(f) GDPR; the legitimate interest is the secure and reliable operation of this website. The page cannot be displayed without this data.",
          "GitHub states that it logs and stores the IP addresses of visitors to GitHub Pages sites for security purposes. I have no access to these logs and no influence on how long they are kept. Retention is determined by GitHub.",
          "Data may be transferred to the USA in the process. GitHub states that it is certified under the EU-U.S. Data Privacy Framework (adequacy decision of the European Commission, Art. 45 GDPR) and otherwise generally relies on standard contractual clauses.",
        ],
        links: [
          { label: "GitHub privacy statement", url: GITHUB_PRIVACY },
          { label: "GitHub Pages data collection", url: GITHUB_PAGES },
        ],
      },
      {
        title: "5. Local storage",
        paragraphs: [
          "If you change the theme or language with the buttons in the navigation, your choice is saved in your browser's local storage so that it is kept for your next visit:",
        ],
        list: ["theme: light or dark design", "lang: German or English"],
      },
      {
        title: "6. About these local storage entries",
        paragraphs: [
          "These values stay on your device, are not transmitted to me or third parties, and contain no identifier. Storing them is strictly necessary for the function you explicitly requested and is therefore permitted without consent under Section 25(2) no. 2 of the German TDDDG. The entries remain until you delete them in your browser settings.",
        ],
      },
      {
        title: "7. Contact by email",
        paragraphs: [
          "If you send me an email, I process your email address, the content of your message and any other details you provide in order to handle your request. The legal basis is Art. 6(1)(b) GDPR where a contract or steps prior to a contract are concerned, and otherwise Art. 6(1)(f) GDPR (legitimate interest in answering enquiries). Providing this data is voluntary, but I cannot reply without it.",
          "My mailbox is operated by Proton AG in Switzerland. The European Commission has issued an adequacy decision for Switzerland (Art. 45 GDPR).",
          "I delete messages once they are no longer needed to handle the request, unless statutory retention obligations apply.",
        ],
        links: [{ label: "Proton privacy policy", url: PROTON_PRIVACY }],
      },
      {
        title: "8. Links to other websites",
        paragraphs: [
          "This website contains plain links to external sites such as LinkedIn and GitHub. Data is only transmitted to the respective provider once you click such a link. That provider is responsible for the processing there.",
        ],
      },
      {
        title: "9. Your rights",
        paragraphs: ["Subject to the statutory requirements, you have the following rights:"],
        list: [
          "access to your stored data (Art. 15 GDPR)",
          "rectification of inaccurate data (Art. 16 GDPR)",
          "erasure (Art. 17 GDPR)",
          "restriction of processing (Art. 18 GDPR)",
          "data portability (Art. 20 GDPR)",
        ],
      },
      {
        title: "10. Right to object (Art. 21 GDPR)",
        paragraphs: [
          "Where I process data on the basis of Art. 6(1)(f) GDPR, you may object to this processing at any time on grounds relating to your particular situation.",
          `To exercise your rights, simply send an email to ${CONTACT_EMAIL}.`,
        ],
      },
      {
        title: "11. Right to lodge a complaint",
        paragraphs: [
          "You may lodge a complaint with a data protection supervisory authority, in particular at your place of residence, your place of work or the place of the alleged infringement (Art. 77 GDPR). The authority responsible for me is:",
          "Die Landesbeauftragte für den Datenschutz und für das Recht auf Akteneinsicht Brandenburg, Stahnsdorfer Damm 77, 14532 Kleinmachnow, Germany, email: poststelle@lda.brandenburg.de",
        ],
        links: [{ label: "Website of the Brandenburg authority", url: AUTHORITY }],
      },
      {
        title: "12. Automated decisions",
        paragraphs: ["No automated decision-making, including profiling (Art. 22 GDPR), takes place."],
      },
    ],
  },
};
