
import { Link } from "react-router-dom";
import { MapPin, BriefcaseBusiness, Building2 } from "lucide-react";

function JobCard({ job }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition">

      <div className="flex justify-between items-start gap-3">
        <div className="bg-green-100 p-3 rounded-lg">
          <Building2 className="text-green-700" size={25} />
        </div>

        <span className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full">
          {job.cause}
        </span>
      </div>

      <h2 className="text-xl font-bold text-gray-800 mt-4">
        {job.title}
      </h2>

      <p className="text-gray-500 mt-2">
        {job.organization}
      </p>

      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-5">
        <span className="flex items-center gap-1">
          <MapPin size={16} />
          {job.city}
        </span>

        <span className="flex items-center gap-1">
          <BriefcaseBusiness size={16} />
          {job.jobType}
        </span>
      </div>

      <p className="text-green-700 font-semibold mt-4">
        {job.salary}
      </p>

      <p className="text-gray-600 text-sm mt-3 line-clamp-2">
        {job.description}
      </p>

      <Link
        to={`/jobs/${job._id}`}
        className="inline-block mt-5 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
      >
        View Details
      </Link>

    </div>
  );
}

export default JobCard;
