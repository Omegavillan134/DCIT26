
import { Link } from "react-router";
import type { Route } from "./+types/lessons";
import { lessons } from "~/data/lesson";

export function clientLoader() {
  return { lessons };
}


export default function Lessons({ loaderData }: Route.ComponentProps) {
  const { lessons } = loaderData;

  return (
    <div>
      <div>
        <p className="pl-9 text-4xl py-4 font-semibold text-yellow-500">DCIT 26 LECTURES</p>
        <p className="pl-9">Access Lectures materials and class discussions to learn the key concepts and lessons from each topic.</p>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">
      {lessons.map((val) => (
        <Link key={val.id} to={`/lessons/${val.id}`}
          className="block bg-slate-100 border-2 rounded-lg border-black p-4 m-4 figure">
          <h2>{val.lesson}</h2>
          <p>{val.name}</p>
          <p>{val.description}</p>
          <p className="text-xs">
            {[val.pdf ? "Slides" : "", val.text?.length ? "Text" : ""].filter(Boolean).join(" · ")}
          </p>
        </Link>
      ))}
      </div>
    </div>
  );
}
