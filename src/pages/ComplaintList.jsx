import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const ComplaintList = () => {
  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { isLoggedIn } = useAuth();
  const { theme } = useTheme();

  const [expandedStatus, setExpandedStatus] = useState(null);

  // All filter options
  const statuses = ["all", "new", "in progress", "resolved", "mysteriously vanished"];
  const priorities = ["low", "medium", "critical"];

  // Status badge styles
  const statusColors = {
    new: "bg-blue-600 text-white",
    "in progress": "bg-orange-500 text-white",
    resolved: "bg-green-600 text-white",
    "mysteriously vanished": "bg-purple-700 text-white italic",
  };

  // Priority dot colors
  const priorityDots = {
    low: "bg-green-500",
    medium: "bg-yellow-500",
    critical: "bg-red-600 animate-pulse",
  };

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const response = await api.get("/complaints");
        setComplaints(response.data);
      } catch (err) {
        setError("⚠️ Failed to fetch complaints. Is the Floo Network down?");
        console.error("Error fetching complaints:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  // Filter logic: by status OR by priority
  const filteredComplaints = filter === "all"
    ? complaints
    : priorities.includes(filter)
      ? complaints.filter(c => c.priority === filter)
      : complaints.filter(c => c.status === filter);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === 'hogwarts' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
      }`}
    >
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2 text-center">
          📋 Magical Complaint Registry
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Track every magical mishap — from trolls to sentient soup.
        </p>

        {/* Status Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition
                ${
                  filter === status
                    ? "bg-purple-600 text-white shadow-lg"
                    : theme === 'hogwarts'
                    ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
                    : "bg-gray-200 hover:bg-gray-300 text-gray-800"
                }`}
            >
              {status === "all"
                ? "📬 All"
                : status === "new"
                ? "🆕 New"
                : status}
            </button>
          ))}
        </div>

        {/* Priority Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {priorities.map((priority) => (
            <button
              key={priority}
              onClick={() => setFilter(priority)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition flex items-center gap-1.5
                ${
                  filter === priority
                    ? "bg-red-600 text-white shadow-lg"
                    : theme === 'hogwarts'
                    ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
                    : "bg-gray-200 hover:bg-gray-300 text-gray-800"
                }`}
            >
              <span className={`w-3 h-3 rounded-full ${priorityDots[priority]}`}></span>
              {priority.charAt(0).toUpperCase() + priority.slice(1)}
            </button>
          ))}
        </div>

        {error && (
          <div className="bg-red-900 text-red-200 p-4 rounded mb-6 text-center">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center">
            <div className="inline-block w-8 h-8 border-4 border-t-transparent border-purple-500 rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-500">Summoning complaints...</p>
          </div>
        ) : filteredComplaints.length === 0 ? (
          <div className="text-center py-10">
            <p className={`text-xl ${theme === 'hogwarts' ? 'text-gray-400' : 'text-gray-600'}`}>
              No complaints found.
            </p>
            <p className={`mt-2 ${theme === 'hogwarts' ? 'text-gray-500' : 'text-gray-600'}`}>
              The castle is finally at peace... or is it?
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredComplaints.map((complaint) => (
              <div
                key={complaint.id}
                className={`rounded-lg p-6 shadow-lg border transition
                  ${
                    theme === 'hogwarts'
                      ? 'bg-gray-800 border-gray-700 hover:border-purple-500 text-white'
                      : 'bg-gray-50 border-gray-200 hover:border-purple-400 text-gray-900'
                  }
                `}
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-bold line-clamp-2">{complaint.type}</h3>
                  <span
                    className={`w-3 h-3 rounded-full ${priorityDots[complaint.priority] || "bg-gray-500"}`}
                    title={`Priority: ${complaint.priority}`}
                  ></span>
                </div>

                <p className="text-sm mb-2">
                  <strong className={theme === 'hogwarts' ? 'text-gray-300' : 'text-gray-700'}>
                    📍 Location:
                  </strong>{" "}
                  {complaint.location}
                </p>

                <p className={`text-sm mb-4 line-clamp-3 ${theme === 'hogwarts' ? 'text-gray-300' : 'text-gray-800'}`}>
                  {complaint.description}
                </p>

                {/* Status Update Section */}
                <div className="mt-4">
                  {isLoggedIn ? (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span
                          className={`text-xs px-2.5 py-1 rounded-full ${statusColors[complaint.status] || "bg-gray-600"}`}
                        >
                          {complaint.status}
                        </span>
                        <button
                          onClick={() =>
                            setExpandedStatus(complaint.id === expandedStatus ? null : complaint.id)
                          }
                          className="text-xs px-2 py-1 bg-gray-700 hover:bg-gray-600 text-white rounded transition flex items-center gap-1"
                        >
                          Update status
                        </button>
                      </div>

                      {expandedStatus === complaint.id && (
                        <div
                          className={`grid grid-cols-2 gap-1 p-2 rounded border text-xs ${
                            theme === 'hogwarts' ? 'bg-gray-700 border-gray-600' : 'bg-gray-100 border-gray-300'
                          }`}
                        >
                          {["new", "in progress", "resolved", "mysteriously vanished"].map((status) => (
                            <button
                              key={status}
                              onClick={async () => {
                                try {
                                  await api.patch(`/complaints/${complaint.id}`, { status });
                                  setComplaints((prev) =>
                                    prev.map((c) =>
                                      c.id === complaint.id ? { ...c, status } : c
                                    )
                                  );
                                  setExpandedStatus(null);
                                } catch (err) {
                                  alert("Failed to update status. The castle’s magic resists change.");
                                  console.error("Error updating status:", err);
                                }
                              }}
                              className={`capitalize px-2 py-1 rounded transition text-center
                                ${complaint.status === status
                                  ? 'bg-gray-500 text-white opacity-75 cursor-not-allowed'
                                  : 'hover:bg-purple-600 hover:text-white'
                                }`}
                              disabled={complaint.status === status}
                            >
                              {status}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full ${
                        statusColors[complaint.status] || "bg-gray-600"
                      }`}
                    >
                      {complaint.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Report a Complaint */}
        <div className="text-center mt-10">
          <Link
            to={isLoggedIn ? "/complaints/new" : "/login"}
            className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 
                       text-white px-6 py-3 rounded-full font-semibold shadow transition transform hover:scale-105"
          >
            ✨🪄 {isLoggedIn ? 'Report a Magical Incident' : 'Log In to Report'}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ComplaintList;