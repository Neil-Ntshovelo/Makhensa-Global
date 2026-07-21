export interface Stat {
  label: string;
  value: string;
}

export interface AMESAEvent {
  id: number;
  title: string;
  date: string;
  venue: string;
  description: string;
  type: "Upcoming" | "Past";
  image: string;
}

export interface NewsItem {
  id: number;
  title: string;
  date: string;
  summary: string;
  image: string;
}

export interface Resource {
  id: number;
  title: string;
  category: string;
  type: string;
  date: string;
}

export interface CommitteeMember {
  name: string;
  position: string;
  email: string;
  phone: string;
  photo: string;
}

export interface Partner {
  name: string;
  logo: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
