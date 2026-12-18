
import Job from './Job';

const Jobs = ({ jobs, now }) => {
  if (jobs.length === 0) {
    return (
      <div className="jobList">
        <div className="noJobs">
          <div className="emptyIcon">🔎</div>

          <h2>No opportunities found</h2>

          <p>
            Looks like there are no jobs matching your search right now.
            Don't worry, new opportunities may appear soon!
          </p>

          <div className="emptyActions">
            <a
              href="https://github.com/numfocus/jobs-board#posting-a-job"
              target="_blank"
              rel="noopener noreferrer"
              className="contributeButton"
            >
              + Post an opportunity
            </a>

            <span>
              Know about an open position? Help the community by sharing it.
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="jobList">
      {jobs.map((job) => (
        <Job job={job} now={now} key={job.id} />
      ))}
    </div>
  );
};

export default Jobs;
