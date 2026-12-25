
function FilterSidebar({ filters, setFilters, clearFilters }) {
  const updateFilter = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
      page: 1,
    }));
  };

  return (
    <aside className="bg-white border border-gray-200 rounded-xl p-5 h-fit">

      <div className="flex justify-between items-center mb-5">
        <h2 className="text-lg font-bold">Filters</h2>

        <button
          onClick={clearFilters}
          className="text-sm text-green-600 hover:underline"
        >
          Clear All
        </button>
      </div>

      <div className="mb-6">
        <label className="font-semibold block mb-2">
          Cause
        </label>

        <select
          value={filters.cause}
          onChange={(e) => updateFilter("cause", e.target.value)}
          className="w-full border rounded-lg p-3"
        >
          <option value="">All Causes</option>
          <option value="Education">Education</option>
          <option value="Child Welfare">Child Welfare</option>
          <option value="Healthcare">Healthcare</option>
          <option value="Hunger Relief">Hunger Relief</option>
          <option value="Environment">Environment</option>
        </select>
      </div>

      <div className="mb-6">
        <label className="font-semibold block mb-2">
          City
        </label>

        <select
          value={filters.city}
          onChange={(e) => updateFilter("city", e.target.value)}
          className="w-full border rounded-lg p-3"
        >
          <option value="">All Cities</option>
          <option value="Ahmedabad">Ahmedabad</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Pune">Pune</option>
          <option value="Delhi">Delhi</option>
          <option value="Bengaluru">Bengaluru</option>
        </select>
      </div>

      <div>
        <label className="font-semibold block mb-2">
          Job Type
        </label>

        <select
          value={filters.jobType}
          onChange={(e) => updateFilter("jobType", e.target.value)}
          className="w-full border rounded-lg p-3"
        >
          <option value="">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
          <option value="Contract">Contract</option>
        </select>
      </div>

    </aside>
  );
}

export default FilterSidebar;
