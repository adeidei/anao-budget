import { defineConfig } from './src/config';

export default defineConfig({
  id: 'anao',
  kind: 'municipality',
  name: 'Anao Budget Transparency Portal',
  shortName: 'Anao',
  siteUrl: 'https://anao-budget.vercel.app',
  operator: { name: 'Independent community project' },
  scope: {
    places: [{ label: 'Anao', region: 'III' }],
    districts: ['leg:tarlac:1st'],
    exclude: [
      {
        key: "dpwh:house-reading:1984",
        reason: "The title places this road section in Barangay Pance, Ramos, Tarlac.",
      },
      {
        key: "gaa:18-001|construction of anaoramos bypassdiversion road ramos tarlac package c",
        reason: "This package of the Anao–Ramos road is in Ramos, Tarlac.",
      },
      {
        key: "gaa:18-001|improvement of sindalananao road mexico and city of san fernando pampanga",
        reason: "This road section is in Mexico and the City of San Fernando, Pampanga.",
      },
      {
        key: "gaa:18-001|construction of cagsinganao road sta 1  032  sta 1  307 barangay cagsing and barangay anao ginatilan cebu",
        reason: "The published title places this project in Ginatilan, Cebu.",
      },
      {
        key: "gaa:05-001|concreting of brgy calambegbrgy anao fmr piddig ilocos norte",
        reason: "The published title places this project in Piddig, Ilocos Norte.",
      },
      {
        key: "gaa:05-001|concreting of zone 7 sitio mapanag brgy caraycayonbrgy mayanao fmr brgy caraycayon and brgy mayanao tigaon camarines sur",
        reason: "The published title places this project in Tigaon, Camarines Sur.",
      },
      {
        key: "gaa:18-001|construction completion of multipurpose building covered court sitio kimananao barangay salapawan davao city davao del sur",
        reason: "The published title places this project in Davao City.",
      },
      {
        key: "gaa:18-001|construction of anaocambagtemangaco road barangay anao cambagte and mangaco ginatilan cebu",
        reason: "The published title places this project in Ginatilan, Cebu.",
      },
      {
        key: "gaa:18-001|construction of drainage system along san jose malinoanao road aquino byway mexico pampanga",
        reason: "The published title places this project in Mexico, Pampanga.",
      },
      {
        key: "gaa:18-001|construction of multipurpose building barangay anao roxas isabela",
        reason: "The published title places this project in Roxas, Isabela.",
      },
      {
        key: "gaa:18-001|construction of road at barangays san juan and anao mexico pampanga",
        reason: "The published title places this project in Mexico, Pampanga.",
      },
      {
        key: "gaa:18-001|construction of road from barangay anao to barangay bitu hingyon ifugao",
        reason: "The published title places this project in Hingyon, Ifugao.",
      },
      {
        key: "gaa:18-001|construction of road purok 2 sitio kimananao to purok 7 kabanlasan barangay salapawan paquibato district davao city",
        reason: "The published title places this project in Davao City.",
      },
      {
        key: "gaa:18-001|rehabilitation of barangay luquilubarangay centrobarangay anao road cabagan isabela",
        reason: "The published title places this project in Cabagan, Isabela.",
      },
      {
        key: "gaa:18-001|construction completion of multipurpose building anao mexico pampanga",
        reason: "The published title places this project in Mexico, Pampanga.",
      },
      {
        key: "gaa:18-001|construction  rehabilitation of slope protection along anao  san pablo creek mexico pampanga",
        reason: "The published title places this project in Mexico, Pampanga.",
      },
      {
        key: "gaa:18-001|construction of concrete road at brgy anao cabagan isabela",
        reason: "The published title places this project in Cabagan, Isabela.",
      },
      {
        key: "gaa:18-001|construction of magtangali flood mitigation structure along anao  aon river barangay magtangali san francisco surigao del norte",
        reason: "The published title places this project in Surigao del Norte.",
      },
      {
        key: "gaa:18-001|construction of multi  purpose building  day care center   barangay 02 anao piddig ilocos norte",
        reason: "The published title places this project in Piddig, Ilocos Norte.",
      },
      {
        key: "gaa:18-001|construction of multi  purpose building barangay anao cabagan isabela",
        reason: "The published title places this project in Cabagan, Isabela.",
      },
      {
        key: "gaa:18-001|construction of slope protection in cagayan river basin siffu river at anao roxas isabela",
        reason: "The published title places this project in Roxas, Isabela.",
      },
      {
        key: "gaa:05-001|concreting of brgy calambeg to brgy anao fmr brgy calambeg and brgy anao piddig ilocos norte",
        reason: "The published title places this project in Piddig, Ilocos Norte.",
      },
      {
        key: "gaa:18-001|construction of multipurpose building covered court sitio kimananao barangay salapawan davao city",
        reason: "The published title places this project in Davao City.",
      },
      {
        key: "gaa:18-001|construction of multipurpose building at barangay anao ginatilan cebu",
        reason: "The published title places this project in Ginatilan, Cebu.",
      },
      {
        key: "gaa:18-001|construction of slope protection works for cagayan river basin siffu river at anao roxas isabela",
        reason: "The published title places this project in Roxas, Isabela.",
      },
      {
        key: "gaa:18-001|rehabilitation of anao  san pablo road including bridge mexico pampanga",
        reason: "The published title places this project in Mexico, Pampanga.",
      },
      {
        key: "gaa:18-001|construction completion of multipurpose building community center barangay anao roxas isabela",
        reason: "The published title places this project in Roxas, Isabela.",
      },
      {
        key: "gaa:18-001|construction of anaoaon flood control structure barangay poblacion san francisco surigao del norte",
        reason: "The published title places this project in Surigao del Norte.",
      },
      {
        key: "gaa:18-001|construction of cagsinganao road at barangay cagsing and anao ginatilan cebu",
        reason: "The published title places this project in Ginatilan, Cebu.",
      },
      {
        key: "gaa:18-001|construction of multipurpose building senior citizens health building brgy anao piddig ilocos norte",
        reason: "The published title places this project in Piddig, Ilocos Norte.",
      },
      {
        key: "gaa:18-001|construction of road purok 2 sitio kimananao to purok 7 kabanlasan barangay salapawan barangay salapawan paquibato district davao city",
        reason: "The published title places this project in Davao City.",
      },
      {
        key: "gaa:18-001|constructioncompletion of multi purpose buildings anao mexico pampanga",
        reason: "The published title places this project in Mexico, Pampanga.",
      },
      {
        key: "gaa:18-001|concreting of the cagsinganao road at barangay cagsing  anao ginatilan cebu",
        reason: "The published title places this project in Ginatilan, Cebu.",
      },
      {
        key: "gaa:18-001|construction of multipurpose building anao mexico pampanga",
        reason: "The published title places this project in Mexico, Pampanga.",
      },
      {
        key: "gaa:18-001|constructionimprovement of anaoaon flood control structure barangay poblacion san francisco surigao del norte",
        reason: "The published title places this project in Surigao del Norte.",
      },
      {
        key: "gaa:18-001|constructionrehabilitation of anao creek with slope protection anao mexico pampanga",
        reason: "The published title places this project in Mexico, Pampanga.",
      },
      {
        key: "gaa:18-001|construction  repair  rehabilitation  improvement of burnayanao road in hinyon ifugao",
        reason: "The published title places this project in Hinyon, Ifugao.",
      },
    ],
  },
  reporting: { enabled: false },
});
