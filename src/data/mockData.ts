import { Stat, AMESAEvent, NewsItem, Resource, CommitteeMember, Partner, FAQ } from "./types";

export const stats: Stat[] = [
  { label: "Years Supporting Mathematics Education", value: "30+" },
  { label: "Districts", value: "5" },
  { label: "Thousands of Learners Reached", value: "10k+" },
  { label: "Annual Conferences & Workshops", value: "100+" },
];

export const events: AMESAEvent[] = [
  {
    id: 1,
    title: "Annual Mathematics Seminar",
    date: "2026-08-15",
    venue: "University of Limpopo, Polokwane",
    description: "A comprehensive seminar focusing on innovative teaching strategies for FET phase mathematics.",
    type: "Upcoming",
    image: "https://images.pexels.com/photos/8617766/pexels-photo-8617766.jpeg"
  },
  {
    id: 2,
    title: "Limpopo Regional Conference",
    date: "2026-09-10",
    venue: "Meropa Casino & Entertainment World",
    description: "The biggest annual gathering of mathematics educators in the province.",
    type: "Upcoming",
    image: "https://images.pexels.com/photos/5212353/pexels-photo-5212353.jpeg"
  },
  {
    id: 3,
    title: "Regional Mathematics Olympiad",
    date: "2026-07-05",
    venue: "Various Schools across 5 Districts",
    description: "District level competitions for Grades 4 to 12 learners.",
    type: "Past",
    image: "https://images.pexels.com/photos/8617870/pexels-photo-8617870.jpeg"
  },
  {
    id: 4,
    title: "Grade 12 Mathematics Workshop",
    date: "2026-06-20",
    venue: "Mankweng Education Centre",
    description: "Intensive exam preparation workshop for matriculants.",
    type: "Past",
    image: "https://images.pexels.com/photos/5212338/pexels-photo-5212338.jpeg"
  }
];

export const news: NewsItem[] = [
  {
    id: 1,
    title: "AMESA Annual Conference 2026 Announced",
    date: "2026-07-10",
    summary: "Registration is now open for the AMESA National Conference hosted in Gauteng this year.",
    image: "https://images.unsplash.com/photo-1758685848270-16e64139fe0c"
  },
  {
    id: 2,
    title: "Regional Olympiad Registration Open",
    date: "2026-07-01",
    summary: "Schools are invited to register their learners for the upcoming provincial mathematics challenge.",
    image: "https://images.unsplash.com/photo-1758685848261-16a5a9e68811"
  },
  {
    id: 3,
    title: "New Mathematics Resources Available",
    date: "2026-06-25",
    summary: "Download the latest teaching guides and lesson plans for the second semester.",
    image: "https://images.unsplash.com/photo-1758685848204-a170e78f1507"
  }
];

export const resources: Resource[] = [
  { id: 1, title: "Grade 10-12 Teaching Guide", category: "Teacher Resources", type: "PDF", date: "2026-05-10" },
  { id: 2, title: "Past Exam Papers 2023-2025", category: "Past Papers", type: "ZIP", date: "2026-04-15" },
  { id: 3, title: "Mathematics Circular 02/2026", category: "Circulars", type: "PDF", date: "2026-06-01" },
  { id: 4, title: "Olympiad Preparation Pack", category: "Learner Resources", type: "PDF", date: "2026-03-20" },
  { id: 5, title: "Curriculum Assessment Policy", category: "Curriculum Documents", type: "PDF", date: "2026-01-10" }
];

export const committee: CommitteeMember[] = [
  {
    name: "Dr. Thabo Moloi",
    position: "Chairperson",
    email: "chairperson@amesalimpopo.org.za",
    phone: "+27 15 987 6543",
    photo: "https://i.pravatar.cc/300?u=thabo"
  },
  {
    name: "Ms. Sarah Mokoena",
    position: "Secretary",
    email: "secretary@amesalimpopo.org.za",
    phone: "+27 15 987 6544",
    photo: "https://i.pravatar.cc/300?u=sarah"
  },
  {
    name: "Mr. David Khumalo",
    position: "Treasurer",
    email: "treasurer@amesalimpopo.org.za",
    phone: "+27 15 987 6545",
    photo: "https://i.pravatar.cc/300?u=david"
  },
  {
    name: "Dr. Linda Ngubane",
    position: "Activities Convener",
    email: "activities@amesalimpopo.org.za",
    phone: "+27 15 987 6546",
    photo: "https://i.pravatar.cc/300?u=linda"
  }
];

export const partners: Partner[] = [
  { name: "University of Limpopo", logo: "https://images.unsplash.com/photo-1574130303188-31a915382726" },
  { name: "Department of Basic Education", logo: "https://images.unsplash.com/photo-1574132190990-cfd62178bb1c" },
  { name: "AMESA National", logo: "https://images.unsplash.com/photo-1758685848521-ff7e4d136384" },
  { name: "University of Mpumalanga", logo: "https://images.unsplash.com/photo-1758270703928-6a8597669abc" }
];

export const faqs: FAQ[] = [
  {
    question: "What is AMESA?",
    answer: "AMESA stands for the Association for Mathematics Education of South Africa. It is the professional body for mathematics education in South Africa."
  },
  {
    question: "Who can join?",
    answer: "All who have an interest in the teaching and learning of Mathematics should belong to this dynamic association, including teachers, lecturers, and researchers."
  },
  {
    question: "How do I register?",
    answer: "You can register by visiting our Membership page and completing the online application form or by contacting our provincial secretary."
  },
  {
    question: "How do Olympiads work?",
    answer: "AMESA Limpopo organizes regional rounds for the SAMO and SAMC. Schools register their learners, and top performers advance to provincial and national levels."
  }
];
