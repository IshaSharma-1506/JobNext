import { BadgeCheck, Clock, XCircle } from "lucide-react";

const jobs = [
  {
    id: 1,
    logo: "https://cdn-icons-png.flaticon.com/512/5968/5968866.png",
    title: "Frontend Developer",
    company: "Google",
    appliedDate: "20 Nov 2024",
    status: "Pending",
  },
  {
    id: 2,
    logo: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png",
    title: "Full Stack Engineer",
    company: "Amazon",
    appliedDate: "17 Nov 2024",
    status: "Accepted",
  },
  {
    id: 3,
    logo: "https://cdn-icons-png.flaticon.com/512/5968/5968853.png",
    title: "Backend Developer",
    company: "Netflix",
    appliedDate: "14 Nov 2024",
    status: "Rejected",
  },
];

const AppliedJobTable = () => {
  return (
    <div className="p-6 border rounded-2xl bg-white shadow-sm my-5">
      <h1 className="text-xl font-bold text-[#0b0d0f] mb-5">Applied Jobs</h1>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700 text-sm">
              <th className="p-4">Job</th>
              <th className="p-4">Company</th>
              <th className="p-4">Applied Date</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {jobs.map((job) => (
              <tr
                key={job.id}
                className="border-b hover:bg-gray-50 transition text-sm"
              >
                {/* job */}
                <td className="p-4 flex items-center gap-3">
                  <img
                    src={job.logo}
                    alt=""
                    className="h-10 w-10 rounded-md bg-gray-100"
                  />
                  <span className="font-semibold">{job.title}</span>
                </td>

                {/* company */}
                <td className="p-4">{job.company}</td>

                {/* applied */}
                <td className="p-4 text-gray-600">{job.appliedDate}</td>

                {/* status */}
                <td className="p-4">
                  {job.status === "Accepted" && (
                    <span className="text-green-600 flex items-center gap-1 font-semibold">
                      <BadgeCheck size={16} /> Accepted
                    </span>
                  )}
                  {job.status === "Pending" && (
                    <span className="text-yellow-600 flex items-center gap-1 font-semibold">
                      <Clock size={16} /> Pending
                    </span>
                  )}
                  {job.status === "Rejected" && (
                    <span className="text-red-600 flex items-center gap-1 font-semibold">
                      <XCircle size={16} /> Rejected
                    </span>
                  )}
                </td>

                {/* action */}
                <td className="p-4">
                  <button className="px-3 py-1 rounded-md bg-blue-500 text-white text-xs hover:bg-blue-600 transition">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AppliedJobTable;
