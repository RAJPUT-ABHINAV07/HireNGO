
import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import JobCard from "../components/JobCard";
import FilterSidebar from "../components/FilterSidebar";
import Pagination from "../components/Pagination";
import { getJobs } from "../services/jobService";

function JobDirectory() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    cause: "",
    city: "",
    jobType: "",
    search: "",
    page: 1,
    limit: 6,
  });

  const [totalPages, setTotalPages] = useState(1);
  const [totalJobs, setTotalJobs] = useState(0);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getJobs(filters);

        setJobs(data.jobs);
        setTotalPages(data.totalPages);
        setTotalJobs(data.totalJobs);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [filters]);

  const clearFilters = () => {
    setFilters({
      cause: "",
      city: "",
      jobType: "",
      search: "",
      page: 1,
      limit: 6,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">

      <section className="bg-green-700 text-white py-14 px-4">
        <div className="max-w-6xl mx-auto text-center">

          <h1 className="text-4xl font-bold">
            Find Your Dream NGO Job
          </h1>

          <p className="mt-3 text-green-100">
            Discover opportunities and make a difference.
          </p>

          <div className="max-w-2xl mx-auto mt-8 flex bg-white rounded-lg overflow-hidden">
            <Search className="text-gray-500 m-4" />

            <input
              type="text"
              placeholder="Search jobs or organizations..."
              value={filters.search}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  search: e.target.value,
                  page: 1,
                }))
              }
              className="flex-1 p-3 text-gray-800 outline-none min-w-0"
            />
          </div>

        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-10">

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Explore Opportunities
          </h2>

          <p className="text-gray-500 mt-1">
            {totalJobs} jobs available
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-7">

          <div className="md:col-span-1">
            <FilterSidebar
              filters={filters}
              setFilters={setFilters}
              clearFilters={clearFilters}
            />
          </div>

          <div className="md:col-span-3">

            {loading && (
              <p className="text-center py-10">
                Loading jobs...
              </p>
            )}

            {error && (
              <p className="text-red-600 text-center py-10">
                {error}
              </p>
            )}

            {!loading && !error && jobs.length === 0 && (
              <div className="bg-white rounded-xl p-10 text-center">
                <h3 className="font-bold text-xl">
                  No jobs found
                </h3>

                <p className="text-gray-500 mt-2">
                  Try changing your search or filters.
                </p>
              </div>
            )}

            {!loading && !error && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {jobs.map((job) => (
                  <JobCard key={job._id} job={job} />
                ))}
              </div>
            )}

            {!loading && !error && (
              <Pagination
                currentPage={filters.page}
                totalPages={totalPages}
                onPageChange={(page) =>
                  setFilters((prev) => ({ ...prev, page }))
                }
              />
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default JobDirectory;
