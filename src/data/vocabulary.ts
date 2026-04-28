import { VocabularyItem, Unit } from '../types';

export const units: Unit[] = [
  { id: 1, title: "Self & Family", description: "Talking about yourself and your loved ones." },
  { id: 2, title: "School Life", description: "Numbers, colors, and classroom items." },
  { id: 3, title: "Hobbies", description: "Sports and leisure activities." },
  { id: 4, title: "Food & Drink", description: "Common meals and ingredients." },
  { id: 5, title: "Jobs & People", description: "Occupations and characteristics." },
];

export const vocabulary: VocabularyItem[] = [
  {
    id: 1,
    unit: 5,
    word: "teacher",
    ipa: "/ˈtiːtʃər/",
    meaning_vi: "giáo viên",
    example: "She is a teacher.",
    image_url: "https://picsum.photos/seed/teacher/400/300"
  },
  {
    id: 2,
    unit: 5,
    word: "doctor",
    ipa: "/ˈdɒktər/",
    meaning_vi: "bác sĩ",
    example: "My father is a doctor at the hospital.",
    image_url: "https://picsum.photos/seed/doctor/400/300"
  },
  {
    id: 3,
    unit: 5,
    word: "student",
    ipa: "/ˈstjuːdənt/",
    meaning_vi: "học sinh, sinh viên",
    example: "He is a hard-working student.",
    image_url: "https://picsum.photos/seed/student/400/300"
  },
  {
    id: 4,
    unit: 5,
    word: "farmer",
    ipa: "/ˈfɑːrmər/",
    meaning_vi: "nông dân",
    example: "The farmer is working in the field.",
    image_url: "https://picsum.photos/seed/farmer/400/300"
  },
  {
    id: 7,
    unit: 5,
    word: "nurse",
    ipa: "/nɜːrs/",
    meaning_vi: "y tá",
    example: "The nurse is checking the patient's blood pressure.",
    image_url: "https://picsum.photos/seed/nurse/400/300"
  },
  {
    id: 8,
    unit: 5,
    word: "chef",
    ipa: "/ʃef/",
    meaning_vi: "đầu bếp",
    example: "The head chef prepared a special meal for us.",
    image_url: "https://picsum.photos/seed/chef/400/300"
  },
  {
    id: 5,
    unit: 1,
    word: "father",
    ipa: "/ˈfɑːðər/",
    meaning_vi: "cha, bố",
    example: "My father loves cooking.",
    image_url: "https://picsum.photos/seed/father/400/300"
  },
  {
    id: 6,
    unit: 1,
    word: "mother",
    ipa: "/ˈmʌðər/",
    meaning_vi: "mẹ",
    example: "His mother is a nurse.",
    image_url: "https://picsum.photos/seed/mother/400/300"
  },
  {
    id: 9,
    unit: 2,
    word: "pencil",
    ipa: "/ˈpensl/",
    meaning_vi: "bút chì",
    example: "Can I borrow your pencil?",
    image_url: "https://picsum.photos/seed/pencil/400/300"
  },
  {
    id: 10,
    unit: 2,
    word: "book",
    ipa: "/bʊk/",
    meaning_vi: "quyển sách",
    example: "I am reading an interesting book.",
    image_url: "https://picsum.photos/seed/book/400/300"
  }
];
