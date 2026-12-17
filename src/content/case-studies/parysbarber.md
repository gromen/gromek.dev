---
title: "Parys Saint-Barber"
client: "Parys Saint-Barber"
industry: "Barbershop"
industryEn: "Barbershop"
projectSlug: "parysbarber"
teaser: "Rezerwacja wizyt online, która sama trafia do Kalendarza Google."
teaserEn: "Online booking that goes straight into Google Calendar."
tags: ["Rezerwacje", "Kalendarz Google"]
tagsEn: ["Booking", "Google Calendar"]
color: "#2c5fa8"
summary: "Strona barbera z rezerwacją online przez całą dobę. Nowa wizyta sama trafia do Kalendarza Google barbera, a klient dostaje potwierdzenie e-mailem."
summaryEn: "A barber's site with online booking around the clock. New appointments go straight into the barber's Google Calendar, and the customer gets an email confirmation."
challenge:
  - "Barber ma zajęte ręce, gdy strzyże, a klienci chcą umówić się wtedy, kiedy im wygodnie, także wieczorem. Potrzebna była rezerwacja, która działa bez odbierania telefonu."
  - "Część osób nadal dzwoni, więc wizyty z telefonu i ze strony nie mogły na siebie nachodzić. Strona miała też oddać charakter miejsca i pokazać prace w ruchu, tak jak w social mediach."
challengeEn:
  - "A barber's hands are busy while cutting hair, and customers want to book when it suits them, evenings included. The shop needed booking that works without anyone answering the phone."
  - "Some people still call, so phone and website appointments could not overlap. The site also had to convey the character of the place and show the work in motion, the way social media does."
solution:
  - "Zbudowałem własny system rezerwacji. Klient wybiera usługę z ceną, dzień i wolną godzinę, a system sam uwzględnia czas trwania usługi i godziny otwarcia. Rezerwować można do dwóch miesięcy naprzód."
  - "Rezerwacja jest połączona z Kalendarzem Google w obie strony. Wizyta ze strony sama pojawia się w kalendarzu barbera, a to, co wpisze on tam ręcznie, na przykład wizyta umówiona przez telefon, blokuje te godziny na stronie."
  - "Klient dostaje e-mail z potwierdzeniem, przyciskami do dodania wizyty do własnego kalendarza i linkiem do jej odwołania. Barber dostaje e-mail o każdej nowej wizycie, a na telefonie może włączyć powiadomienia."
  - "W panelu barber widzi nadchodzące wizyty, może je odwołać i zablokować wybrane godziny albo cały dzień. Do tego doszły cennik, rolki wideo z realizacjami i statystyki uruchamiane dopiero po zgodzie na cookies."
solutionEn:
  - "I built a custom booking system. Customers choose a service with its price, a day and a free time, and the system accounts for the length of the service and opening hours. Bookings are open up to two months ahead."
  - "Booking is connected to Google Calendar both ways. An appointment made on the site appears in the barber's calendar by itself, and whatever is added there by hand, such as a phone booking, blocks those hours on the site."
  - "Customers get a confirmation email with buttons to add the appointment to their own calendar and a link to cancel it. The barber gets an email about every new appointment and can turn on notifications on their phone."
  - "In the panel, the barber sees upcoming appointments, can cancel them and can block selected hours or a whole day. The site also has a price list, video reels of the work and statistics that start only after cookie consent."
results:
  - "Klienci umawiają się sami przez całą dobę na parysbarber.pl, bez konieczności dzwonienia."
  - "Barber ma wizyty ze strony i z telefonu w jednym kalendarzu, bez przepisywania."
  - "Odwołana wizyta znika z kalendarza, a godzina wraca do puli wolnych terminów."
resultsEn:
  - "Customers book for themselves around the clock at parysbarber.pl, with no need to call."
  - "The barber has website and phone appointments in one calendar, with no copying."
  - "A cancelled appointment disappears from the calendar and its time becomes available again."
technologies: ["Astro", "TypeScript", "Tailwind CSS", "Cloudflare Workers", "Cloudflare D1", "Google Calendar API", "GA4"]
metrics:
  - { label: "Dostępność", labelEn: "Accessibility", value: "96/100" }
  - { label: "Wydajność (mobile)", labelEn: "Performance (mobile)", value: "82/100" }
  - { label: "SEO (Lighthouse)", labelEn: "SEO (Lighthouse)", value: "92/100" }
  - { label: "Przesunięcia układu (CLS)", labelEn: "Layout shift (CLS)", value: "0" }
order: 1
---
