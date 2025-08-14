import React from "react";
import { promises as fs } from "fs";
import path from "path";

interface JobDescriptionProps {
  params: { id: string };
}

export default async function JobDescription({ params }: JobDescriptionProps) {
  const jobsPath = path.join(process.cwd(), "jobs.json");
  const jobsData = await fs.readFile(jobsPath, "utf-8");
  const jobs = JSON.parse(jobsData);
  const job = jobs.job_postings[Number(params.id)];

  if (!job) return <div className="p-10">Job not found.</div>;

  return (
    <main className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-2xl font-bold mb-2 text-gray-900">{job.title}</h1>
        <div className="text-sm text-gray-500 mb-4">
          {job.company} • {job.about.location}
        </div>
        <section className="mb-6">
          <h2 className="font-semibold text-lg mb-2 text-gray-900">Description</h2>
          <p className="text-gray-700 mb-4">{job.description}</p>
        </section>
        <section className="mb-6">
          <h2 className="font-semibold text-lg mb-2 text-gray-900">Responsibilities</h2>
          <ul className="list-disc pl-6 text-gray-700">
            {job.responsibilities.map((r: string, i: number) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </section>
        <section className="mb-6">
          <h2 className="font-semibold text-lg mb-2 text-gray-900">Ideal Candidate</h2>
          <ul className="list-disc pl-6 text-gray-700">
            <li>
              <strong>Age:</strong> {job.ideal_candidate.age}
            </li>
            <li>
              <strong>Gender:</strong> {job.ideal_candidate.gender}
            </li>
            {job.ideal_candidate.traits.map((t: string, i: number) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </section>
        <section className="mb-6">
          <h2 className="font-semibold text-lg mb-2 text-gray-900">When & Where</h2>
          <p className="text-gray-700">{job.when_where}</p>
        </section>
        <aside className="bg-gray-50 rounded-xl p-4 mt-6">
          <h3 className="font-semibold mb-2 text-gray-900">About</h3>
          <ul className="text-sm text-gray-600">
            <li>
              <strong>Posted On:</strong> {job.about.posted_on}
            </li>
            <li>
              <strong>Deadline:</strong> {job.about.deadline}
            </li>
            <li>
              <strong>Location:</strong> {job.about.location}
            </li>
            <li>
              <strong>Start Date:</strong> {job.about.start_date}
            </li>
            <li>
              <strong>End Date:</strong> {job.about.end_date}
            </li>
            <li>
              <strong>Categories:</strong> {job.about.categories.join(", ")}
            </li>
            <li>
              <strong>Required Skills:</strong>{" "}
              {job.about.required_skills.join(", ")}
            </li>
          </ul>
        </aside>
      </div>
    </main>
  );
}
