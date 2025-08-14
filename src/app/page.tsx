import React from "react";
import JobCard from "../components/JobCard";
import Link from "next/link";
import { promises as fs } from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export default async function Home() {
  const jobsPath = path.join(process.cwd(), "jobs.json");
  const jobsData = await fs.readFile(jobsPath, "utf-8");
  const jobs = JSON.parse(jobsData);
  return (
    <main className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-gray-900">Opportunities</h1>
        <p className="text-gray-500 mb-8">
          Showing {jobs.job_postings.length} results
        </p>
        {jobs.job_postings.map((job: any, idx: number) => (
          <Link
            href={`/job-description/${idx}`}
            key={idx}
            className="block cursor-pointer"
          >
            <JobCard
              title={job.title}
              company={job.company}
              location={job.about.location}
              description={job.description}
              categories={job.about.categories}
              image={job.image}
            />
          </Link>
        ))}
      </div>
    </main>
  );
}
