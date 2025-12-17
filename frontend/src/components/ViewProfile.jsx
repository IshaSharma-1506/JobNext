import { Contact, Mail, Pencil } from "lucide-react";
import Navbar from "./shared/Navbar";
import AppliedJobTable from "./AppliedJobTable";
import { useState } from "react";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";
import store from "@/redux/store";
// const skills = ["HTML", "CSS", "Javascript", "Python", "ReactJs"];
const isResume = true;

const ViewProfile = () => {
  const {user} = useSelector(store => store.auth)
  const [open, setOpen] = useState(false)
  return (
    <div className="bg-[#F7F7F7] min-h-screen">
      <Navbar />

      {/* PROFILE CARD */}
      <div className="max-w-6xl mx-auto bg-white border border-gray-200 shadow-sm rounded-2xl my-10 p-8">

        {/* TOP SECTION */}
        <div className="flex items-start justify-between gap-6">

          {/* PROFILE IMAGE */}
          <div className="h-20 w-20 rounded-full overflow-hidden border">
            <img
              src={
                        user?.profile?.profilePhoto
                          ? user.profile.profilePhoto
                          : "/default-avatar.png"
                      }
              alt="User"
              className="h-full w-full object-cover"
            />
          </div>

          {/* USER DETAILS */}
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-[#0b0d0f]">{user?.fullname}</h1>
            <p className="text-gray-600 mt-3 leading-relaxed">{user?.profile?.bio}</p>
          </div>

          {/* EDIT BUTTON */}
          <button onClick={() => setOpen(true)} className="p-2 rounded-lg hover:bg-gray-100 transition">
            <Pencil size={20} className="text-gray-700" />
          </button>
        </div>

        {/* CONTACT INFO */}
        <div className="mt-6">
          <h2 className="text-lg font-semibold text-[#0b0d0f] mb-2">Contact</h2>

          <div className="flex flex-wrap gap-4">

            <div className="flex items-center gap-2 text-gray-700">
              <Mail size={18} />
              <span>{user?.email}</span>
            </div>

            <div className="flex items-center gap-2 text-gray-700">
              <Contact size={18} />
              <span>{user?.phoneNumber}</span>
            </div>

          </div>
        </div>

        {/* SKILLS SECTION */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-[#0b0d0f] mb-3">Skills</h2>

          {user?.profile?.skills.length !== 0 ? (
            <div className="flex flex-wrap gap-2">
              {user?.profile?.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-red-500 text-lg font-semibold">N/A</span>
          )}
        </div>

       {/* RESUME SECTION */}
<div className="mt-8">
  <h2 className="text-lg font-semibold text-[#0b0d0f]">Resume</h2>

  <div className="mt-3">
    {isResume ? (
      <div>
        <p className="text-[#0EB570] font-medium mb-2">
          {user?.profile?.resumeOriginalName}
        </p>

        {/* PDF Preview */}
        <iframe
          src={user?.profile?.resume}
          width="100%"
          height="500px"
          style={{ border: "1px solid #ccc" }}
        ></iframe>

        {/* Optional download button */}
        <a
          href={user?.profile?.resume}
          download
          className="text-blue-600 underline mt-2 inline-block"
        >
          Download Resume
        </a>
      </div>
    ) : (
      <span className="text-gray-500">No resume uploaded</span>
    )}
  </div>
</div>

      </div>

      {/* APPLIED JOBS TABLE */}
      <div className="max-w-6xl mx-auto bg-white border border-gray-200 shadow-sm rounded-2xl p-6 mb-10">
        <AppliedJobTable />
      </div>
      <UpdateProfileDialog open={open} setOpen={setOpen}/>
    </div>
  );
};

export default ViewProfile;
