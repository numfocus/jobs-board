
import { useState } from "react";

import Jobs from "./Jobs";
import HowToPost from "./HowToPost";

import filterJobs from "../filter-jobs.mjs";
import { useNow } from "../use-now";

const defaultFilter = {
  fullTime: false,
  ossTimeGt: "0",
  showExpired: false,
  remote: false,
};

const JobsFilter = ({ jobs: allJobs, buildTime }) => {
  const [filter, setFilter] = useState(defaultFilter);
  const now = useNow(buildTime);

  const jobs = filterJobs(allJobs, filter, now);

  const isFiltered = Object.keys(defaultFilter).some(
    (key) => filter[key] !== defaultFilter[key]
  );

  const checkbox = (name) => ({
    type: "checkbox",
    checked: filter[name],
    onChange: (e) =>
      setFilter({ ...filter, [name]: e.target.checked }),
  });

  return (
    <div className="jobsLayout">
      <div className="leftColumn">

        <div className="filter">

          <div className="filterHeader">
            <div>
              <h3>Filters</h3>
              <p>Find the right opportunity</p>
            </div>

            {isFiltered && (
              <button
                type="button"
                className="reset"
                onClick={() => setFilter(defaultFilter)}
              >
                Clear all
              </button>
            )}
          </div>

          <form>
            <div className="filterGroup">
              <div className="section">JOB TYPE</div>

              <label className="filterOption">
                <input {...checkbox("fullTime")} />
                <span>Full-time</span>
              </label>

              <label className="filterOption">
                <input {...checkbox("showExpired")} />
                <span>Show expired jobs</span>
              </label>
            </div>

            <div className="filterGroup">
              <div className="section">OPEN SOURCE</div>

              <label className="filterOption ossOption">
                <span>OSS time commitment</span>

                <select
                  value={filter.ossTimeGt}
                  onChange={(e) =>
                    setFilter({
                      ...filter,
                      ossTimeGt: e.target.value,
                    })
                  }
                >
                  <option value="0">Any</option>
                  <option value="25">&gt; 25%</option>
                  <option value="50">&gt; 50%</option>
                  <option value="75">&gt; 75%</option>
                  <option value="100">100%</option>
                </select>
              </label>
            </div>

            <div className="filterGroup">
              <div className="section">LOCATION</div>

              <label className="filterOption">
                <input {...checkbox("remote")} />
                <span>Remote opportunities</span>
              </label>
            </div>

          </form>

          <div className="count">
            Showing <strong>{jobs.length}</strong> of{" "}
            <strong>{allJobs.length}</strong> jobs
            {isFiltered && <span className="activeIndicator"> · Filtered</span>}
          </div>

        </div>

        <HowToPost />
      </div>

      <Jobs jobs={jobs} now={now} />
    </div>
  );
};

export default JobsFilter;
