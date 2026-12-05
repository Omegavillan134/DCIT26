import type { Route } from "./+types/home";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const base = import.meta.env.BASE_URL;

  return(
    <div className="flex flex-1 items-center justify-center flex-col">
      <p className="text-6xl font-semibold text-yellow-500 pb-4">WELCOME, Ka Komsay</p>
          <p className="text-xl max-w-2xl pb-4">Aralysis is a reviewer website for DCIT 26 – Application Development course that
            provides all the lessons covered throughout the semester in one convenient platform.
            It also features interactive quizzes that allow students to test their knowledge, practice
            recalling important concepts, and prepare for exams and quizzes.
          </p>
      <div className="w-1/2 flex items-center bg-slate-200 p-8 rounded-lg shadow-xl/20">
        <div className="bg-white-300">
          <div className="items-start mt-6 grid grid-cols-3 gap-6">
            <Link to="/lessons" className="figure">
              <figure className="relative overflow-hidden rounded-lg shadow-md w-full aspect-video">
                <img src={`${base}pictures/download.jpg`} alt="Team Photo" className="block h-full w-full object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-white px-4 py-2 text-sm text-center">Lessons</figcaption>
              </figure>
            </Link>
            <Link to="/quiz" className="figure">
              <figure className="relative overflow-hidden rounded-lg shadow-md w-full aspect-video">
                <img src={`${base}pictures/download-1.jpg`} alt="Team Photo" className="block h-full w-full object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-white px-4 py-2 text-sm text-center">Quiz</figcaption>
              </figure>
            </Link>
            <Link to="/about_us" className="figure">
              <figure className="relative overflow-hidden rounded-lg shadow-md w-full aspect-video">
                <img src={`${base}pictures/about_us.png`} alt="Team Photo" className="block h-full w-full object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-white px-4 py-2 text-sm text-center">About Us</figcaption>
              </figure>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
