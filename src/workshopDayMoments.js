import {
  ComplaintPicture,
  CustomerMessagePicture,
  DriverPicture,
  EveningPicture,
  MorningPicture,
  QuotePicture,
  WorkerFinishedPicture,
  WorkersPicture,
} from './components/WorkshopDayPictures.jsx'
import { exampleDay } from './exampleOrder.js'

export const workshopDayMoments = [
  {
    time: '07:30',
    label: 'Kafa i Spona',
    title: 'Pre radionice već znate šta gori.',
    text: 'Otvorite telefon uz kafu. Prvo ono što ne sme da čeka, posle sve ostalo.',
    Picture: MorningPicture,
  },
  {
    time: '08:00',
    label: 'Majstori kreću',
    title: 'Svaki majstor zna šta radi danas.',
    text: 'Na svom telefonu ili na tabletu u radionici vidi samo svoj posao. Cene i zaradu ne vidi.',
    Picture: WorkersPicture,
  },
  {
    time: '09:10',
    label: 'Kupac kaže „može“',
    title: 'Kupac kaže „može“. Ponuda je porudžbina.',
    text: 'Jedan klik. Predračun ima QR kod, pa kupac plati iz svoje banke za tili čas, bez prepisivanja računa.',
    Picture: QuotePicture,
  },
  {
    time: '11:40',
    label: 'Majstor javlja sam',
    title: 'Majstor javi sam. Ne morate da zovete.',
    text: `${exampleDay.workerName} pritisne „Završi“ i pošalje sliku. Vama stigne obaveštenje, gde god da ste.`,
    Picture: WorkerFinishedPicture,
  },
  {
    time: '13:00',
    label: 'Poruka kupcu',
    title: 'Kupcu javite za pet sekundi.',
    text: 'Poruka je već napisana: ime, dan dostave i koliko je ostalo. Šaljete je na Viber, WhatsApp, SMS ili mejl.',
    Picture: CustomerMessagePicture,
  },
  {
    time: '15:30',
    label: 'Vozač na putu',
    title: 'Vozaču pošaljete link. I to je to.',
    text: 'Ne treba mu ni nalog ni lozinka, vidi samo današnje adrese. Kupac potpiše prstom, a vi odmah vidite da je predato.',
    Picture: DriverPicture,
  },
  {
    time: '16:40',
    label: 'Reklamacija',
    title: 'Reklamacija? Sve po zakonu.',
    text: 'Kupac pošalje sliku. Spona broji zakonske rokove i napravi potvrdu o prijemu za kupca.',
    Picture: ComplaintPicture,
  },
  {
    time: '18:00',
    label: 'Kraj dana',
    title: 'Zaključate radionicu i znate na čemu ste.',
    text: 'Ko je platio, ko još duguje i kolika je zarada ovog meseca, posle svih troškova.',
    Picture: EveningPicture,
  },
]
