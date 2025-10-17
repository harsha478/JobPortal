import JobCard from "./JobCard";
import Sort from "./Sort";
import { jobList } from "../Data/JobsData";
const Jobs = () => {
  return (
    <div className="px-5 py-5">
      <div className="flex justify-between">
        <div className="text-2xl font-semibold">Recommended Jobs</div>
        <Sort />
      </div>
      <div className="mt-10 flex flex-wrap gap-5">
      {
        jobList.map((job: any , index: number )=> <JobCard key={index} {...job}/>)
      }
      </div>
    </div>
  );
};
export default Jobs;
