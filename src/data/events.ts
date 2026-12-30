import lockersImage from "@/assets/kalendar-skolni-skrinky.jpg.asset.json";
import studentsImage from "@/assets/kalendar-tri-studenti.jpg.asset.json";
import motherImage from "@/assets/kalendar-studentka-maminka.png.asset.json";
import familyImage from "@/assets/kalendar-rodina.jpeg.asset.json";

export type EventTag =
  | "Studium v zahraničí"
  | "Práce v zahraničí"
  | "Dobrovolnictví"
  | "Prezentace na škole";

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time?: string;
  location: string;
  description: string;
  image: string;
  imagePosition: string;
  tag: EventTag;
}

export const events: CalendarEvent[] = [
  {
    id: "beseda-jatecni",
    title: "Beseda o studiu v zahraničí",
    date: "8. ledna 2027",
    location: "Gymnázium Jateční, Ústí nad Labem",
    description:
      "Beseda pro studenty Gymnázia Jateční o možnostech studia v zahraničí. Tříměsíční, semestrální a roční programy.",
    image: lockersImage.url,
    imagePosition: "center 25%",
    tag: "Prezentace na škole",
  },
  {
    id: "infoschuzka-zahranici-leden",
    title: "Online infoschůzka o studiu v zahraničí",
    date: "14. ledna 2027",
    time: "18:00–19:00",
    location: "Online",
    description:
      "Představíme všechny destinace, programy a možnosti studia v zahraničí pro středoškoláky. Prostor pro vaše dotazy.",
    image: studentsImage.url,
    imagePosition: "center 50%",
    tag: "Studium v zahraničí",
  },
  {
    id: "infoschuzka-britanie-irsko",
    title: "Online infoschůzka o studiu ve Velké Británii a Irsku",
    date: "28. ledna 2027",
    time: "18:00–19:00",
    location: "Online",
    description:
      "Tři měsíce, semstr nebo rok studia ve Velké Británii a Irsku. Nebo v obou zemích v rámci jednoho programu.",
    image: motherImage.url,
    imagePosition: "center 15%",
    tag: "Studium v zahraničí",
  },
  {
    id: "infoschuzka-zahranici-unor",
    title: "Online infoschůzka o studiu v zahraničí",
    date: "11. února 2027",
    time: "18:00–19:00",
    location: "Online",
    description:
      "Představíme všechny destinace, programy a možnosti studia v zahraničí pro středoškoláky. Prostor pro vaše dotazy.",
    image: familyImage.url,
    imagePosition: "center 10%",
    tag: "Studium v zahraničí",
  },
];

export const tagColors: Record<EventTag, string> = {
  "Studium v zahraničí": "bg-primary text-primary-foreground",
  "Práce v zahraničí": "bg-accent text-accent-foreground",
  "Dobrovolnictví": "bg-secondary text-secondary-foreground",
  "Prezentace na škole": "bg-muted text-foreground",
};