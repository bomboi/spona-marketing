export const featureGroups = [
  { name: 'Porudžbine', features: [
    { name: 'Porudžbine sa artiklima i cenama', line: 'Kupac, artikli, količine, cene i napomena u jednoj porudžbini.' },
    { name: 'Rok u danima, na datum ili bez roka', line: 'Kako se dogovorite sa kupcem.' },
    { name: 'Rok od avansa', line: 'Rok počinje kad kupac uplati.' },
    { name: 'Status porudžbine', line: 'Od „Poručeno“ do „Isporučeno“, u boji.' },
    { name: 'Slike na porudžbini', line: 'Mere, skice i fotografije uz porudžbinu.' },
    { name: 'Komentari sa slikama', line: 'Dogovor sa ekipom ostaje zapisan.' },
    { name: 'Istorija izmena', line: 'Ko je šta menjao i kada.' },
    { name: 'Pretraga i filteri', line: 'Po kupcu, broju, statusu i roku.' },
  ] },
  { name: 'Kupci i ponude', features: [
    { name: 'Spisak kupaca', line: 'Svaki kupac sa svim porudžbinama i dugom.' },
    { name: 'Ponude', line: 'Prihvaćena ili odbijena, sa razlogom.' },
    { name: 'Gotove poruke kupcima', line: 'Šest tekstova: spremno, dostava, uplata i ostalo.' },
    { name: 'Viber, WhatsApp, SMS ili mejl', line: 'Poruka ide tamo gde je kupac čita.' },
    { name: 'Poruka za više kupaca', line: 'Jednom napisana, poslata svima.' },
  ] },
  { name: 'Dokumenti', features: [
    { name: 'Predračun u PDF-u', line: 'Sa logom i podacima firme.' },
    { name: 'IPS QR kod', line: 'Kupac plati skeniranjem.' },
    { name: 'Radni nalog', line: 'Za radionicu, bez cena.' },
    { name: 'Otpremnica', line: 'Šta ide kupcu i koliko komada, bez cena.' },
    { name: 'Potvrda o prijemu reklamacije', line: 'Sa datumom i rokom za odgovor.' },
    { name: 'Slanje mejlom', line: 'Dokument stiže kupcu pravo iz Spone.' },
  ] },
  { name: 'Radionica', features: [
    { name: 'Svako vidi svoj posao', line: 'Majstor vidi šta pravi i do kada.' },
    { name: 'Bez cena za majstore', line: 'Cene i zarada ostaju kod vlasnika.' },
    { name: '„Završi“ jednim dodirom', line: 'Na telefonu ili tabletu.' },
    { name: 'Tablet u radionici', line: 'Jedan uređaj za celu ekipu.' },
    { name: 'Šta čeka, šta se radi, šta je spremno', line: 'Vidi se na svakoj porudžbini.' },
  ] },
  { name: 'Isporuke', features: [
    { name: 'Plan isporuka po danima', line: 'Šta ide, kada i kome.' },
    { name: 'Link za vozača', line: 'Bez naloga, važi samo tog dana.' },
    { name: 'Potpis kupca na ekranu', line: 'Prstom, na telefonu vozača.' },
    { name: '„Nije bilo nikog“', line: 'Isporuka se lako prebaci na drugi dan.' },
    { name: 'Otpremnica za celu turu', line: 'Jedan papir za više porudžbina.' },
  ] },
  { name: 'Novac', features: [
    { name: 'Avans i rate', line: 'Svaka uplata sa datumom.' },
    { name: 'Za naplatu', line: 'Svi koji još duguju, sabrano.' },
    { name: 'Isporučeno, a nije plaćeno', line: 'Da ništa ne ostane nenaplaćeno.' },
    { name: 'Zarada na porudžbini', line: 'Cena minus trošak, odmah.' },
    { name: 'Troškovi firme', line: 'Kirija, plate, materijal.' },
    { name: 'Statistika po mesecima', line: 'Prihod, zarada i šta se najviše prodaje.' },
    { name: 'Koliko ponuda prođe', line: 'Procenat prihvaćenih ponuda.' },
  ] },
  { name: 'Proizvodi', features: [
    { name: 'Proizvodi sa cenom i troškom', line: 'Unese se jednom, važi za sve porudžbine.' },
    { name: 'Uvoz cenovnika iz tabele', line: 'Ceo cenovnik odjednom, sa pregledom pre uvoza.' },
    { name: 'Varijante proizvoda', line: 'Dimenzije, boje, materijali.' },
  ] },
  { name: 'Reklamacije', features: [
    { name: 'Prijava sa slikama', line: 'Šta je kupac prijavio i kada.' },
    { name: 'Zakonski rokovi', line: 'Spona broji dane za odgovor i rešenje.' },
  ] },
  { name: 'Ekipa', features: [
    { name: 'Uloge', line: 'Vlasnik, prodavac, proizvodnja, majstor.' },
    { name: 'Partneri', line: 'Saradnici prodaju preko svojih naloga.' },
    { name: 'Više prodajnih mesta', line: 'Svaki salon ili radnja posebno.' },
  ] },
  { name: 'Telefon', features: [
    { name: 'Ekran „Danas“', line: 'Šta je hitno, na prvom ekranu.' },
    { name: 'Obaveštenja na telefonu', line: 'Kad je nešto gotovo ili kasni.' },
    { name: 'Kao aplikacija', line: 'Na početnom ekranu, bez prodavnice aplikacija.' },
    { name: 'Telefon, tablet i računar', line: 'Isto na svim uređajima.' },
  ] },
  { name: 'Sigurnost', features: [
    { name: 'Rezervna kopija svaki dan', line: 'Ništa se ne gubi.' },
    { name: 'Svako vidi samo svoje', line: 'Prava po ulogama.' },
  ] },
]

export const featureCount = featureGroups.reduce((total, group) => total + group.features.length, 0)
