
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  MapPin,
  BriefcaseBusiness,
  Building2,
  Share2,
  ArrowLeft,
} from "lucide-react";

import { getJobById } from "../services/jobService";

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);

        const data = await getJobById(id);
        setJob(data.job);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleShare = async () => {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: job.title,
          text: `Check out this job at ${job.organization}`,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        alert("Job link copied!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        alert("Unable to share this job.");
      }
    }
  };

  if (loading) {
    return <p className="text-center py-20">Loading job details...</p>;
  }

  if (error || !job) {
    return (
      <p className="text-center text-red-600 py-20">
        {error || "Job not found"}
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">

      <div className="max-w-4xl mx-auto">

        <Link
          to="/jobs"
          className="flex items-center gap-2 text-green-700 mb-6"
        >
          <ArrowLeft size={18} />
          Back to Jobs
        </Link>

        <div className="bg-white rounded-xl shadow-sm border p-7">

          <div className="flex flex-col sm:flex-row justify-between gap-4">

            <div>
              <div className="bg-green-100 p-3 rounded-lg inline-block">
                <Building2 className="text-green-700" size={30} />
              </div>

              <h1 className="text-3xl font-bold mt-4">
                {job.title}
              </h1>

              <p className="text-gray-500 mt-2">
                {job.organization}
              </p>
            </div>

            <button
              onClick={handleShare}
              className="border border-green-600 text-green-700 px-4 py-2 rounded-lg flex items-center gap-2 h-fit"
            >
              <Share2 size={18} />
              Share
            </button>

          </div>

          <div className="flex flex-wrap gap-5 mt-7 text-gray-600">

            <span className="flex gap-2 items-center">
              <MapPin size={18} />
              {job.city}
            </span>

            <span className="flex gap-2 items-center">
              <BriefcaseBusiness size={18} />
              {job.jobType}
            </span>

            <span>
              {job.location}
            </span>

          </div>

          <p className="text-green-700 font-bold text-xl mt-6">
            {job.salary}
          </p>

          <hr className="my-7" />

          <section>
            <h2 className="text-xl font-bold mb-3">
              Job Description
            </h2>

            <p className="text-gray-600 leading-7">
              {job.description}
            </p>
          </section>

          <section className="mt-7">
            <h2 className="text-xl font-bold mb-3">
              Responsibilities
            </h2>

            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              {job.responsibilities?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="mt-7">
            <h2 className="text-xl font-bold mb-3">
              Requirements
            </h2>

            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              {job.requirements?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="mt-7">
            <h2 className="text-xl font-bold mb-3">
              About Organization
            </h2>

            <p className="text-gray-600 leading-7">
              {job.organizationInfo}
            </p>
          </section>

          <button
            onClick={() => {
              if (job.applicationUrl) {
                window.open(job.applicationUrl, "_blank", "noopener,noreferrer");
                return;
              }

              alert("Application details have not been provided for this job.");
            }}
            className="mt-8 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg"
          >
            Apply Now
          </button>

        </div>
      </div>
    </div>
  );
}

export default JobDetails;
