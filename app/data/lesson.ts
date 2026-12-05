export interface Lesson {
  id: string;
  lesson: string;
  name: string;
  description: string;
  pdf?: string;              // "/media/lessons/1/lesson-1.pdf" (leading slash)
  text?: string[];
  defaultView?: "slides" | "text";
}

export const lessons: Lesson[] = [
  {
    id: "1",
    lesson: "Lesson 1",
    name: "Glimpse at Emerging Technologies",
    description: "This lesson provides an overview of emerging technologies and their impact on various industries.",
    defaultView: "slides",
    pdf: "/media/lessons/1/DCIT26_Lesson1.pdf",
    text: ["First paragraph of the text version...", "Second paragraph..."],
  },
  {
    id: "2",
    lesson: "Lesson 2",
    name: "Introduction To C++ Programming",
    description: "This lesson introduces the fundamentals of C++ programming and its applications.",
    defaultView: "slides",
    pdf: "/media/lessons/2/DCIT26_Lesson2.pdf",
    text: ["(Lesson 2 text goes here.)"],
  },
  {
    id: "3",
    lesson: "Lesson 3",
    name: "C++ Basics",
    description: "This lesson covers the basic concepts and syntax of C++ programming.",
    defaultView: "slides",
    pdf: "/media/lessons/3/DCIT26_Lesson3.pdf",
    text: ["(Lesson 3 text goes here.)"],
  },
  {
    id: "4",
    lesson: "Lesson 4",
    name: "C++ Logic",
    description: "This lesson delves into the logical aspects of C++ programming and problem-solving techniques.",
    defaultView: "slides",
    pdf: "/media/lessons/4/DCIT26_Lesson4.pdf",
    text: ["(Lesson 4 text goes here.)"],
  },
  {
    id: "5",
    lesson: "Lesson 5",
    name: "C++ Functions & debugging",
    description: "This lesson explores the concept of functions in C++ and their role in modular programming.",
    defaultView: "slides",
    pdf: "/media/lessons/5/DCIT26_Lesson5.pdf",
    text: ["(Lesson 5 text goes here.)"],
  },
  {
    id: "6",
    lesson: "Lesson 6",
    name: "introduction to Arduino",
    description: "This lesson introduces the Arduino platform and its applications in electronics and programming.",
    defaultView: "slides",
    pdf: "/media/lessons/6/DCIT26_Lesson6.pdf",
    text: ["(Lesson 6 text goes here.)"],
  },
  {
    id: "7",
    lesson: "Lesson 7",
    name: "Ethics, Privacy, and Security",
    description: "This lesson discusses the ethical considerations, privacy concerns, and security measures in technology.",
    defaultView: "slides",
    pdf: "/media/lessons/7/DCIT26_Lesson7.pdf",
    text: ["(Lesson 7 text goes here.)"],
  }
];