import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

// Validation Schema
const schema = Yup.object().shape({
  type: Yup.string().required("Please select a complaint type, wizard!"),
  location: Yup.string()
    .required("Location is required!")
    .min(5, "Be more specific — where exactly is the chaos?"),
  description: Yup.string()
    .required("Description is required!")
    .min(10, "Even a spell needs more than one word!"),
  priority: Yup.string().required("Choose a priority level."),
});

const NewComplaint = () => {
  const { isLoggedIn } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isCriticalModalOpen, setIsCriticalModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    if (!isLoggedIn) {
      setError("You must be logged in to report a magical incident!");
      setTimeout(() => navigate("/login"), 1500);
      return;
    }

    setLoading(true);
    setError("");

    try {
      await api.post("/complaints", {
        ...data,
        status: "new",
        createdAt: new Date().toISOString(),
      });

      if (data.priority === "critical") {
        setIsCriticalModalOpen(true);
        setTimeout(() => {
          setIsCriticalModalOpen(false);
          navigate("/complaints");
        }, 2000);
      } else {
        navigate("/complaints");
      }
    } catch (err) {
      setError("⚠️ Failed to submit complaint. Is the Floo Network down?");
      console.error("Error submitting complaint:", err);
    } finally {
      setLoading(false);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className={`flex items-center justify-center min-h-screen ${theme === 'hogwarts' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">🔐 You Must Be Enchanted to Enter</h2>
          <p className={`${theme === 'hogwarts' ? 'text-gray-300' : 'text-gray-700'} mb-6`}>
            Log in to report a magical complaint.
          </p>
          <button
            onClick={() => navigate("/login")}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full font-semibold transition transform hover:scale-105"
          >
            🪄 Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'hogwarts' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <h1 className="text-3xl font-bold mb-2 text-center">🪄 Report a Magical Mishap</h1>
        <p className={`text-center mb-8 ${theme === 'hogwarts' ? 'text-gray-400' : 'text-gray-600'}`}>
          Help keep Hogwarts safe — one complaint at a time.
        </p>

        {error && (
          <div className="bg-red-900 text-red-200 p-3 rounded mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Complaint Type */}
          <div>
            <label className="block text-sm font-medium mb-1">📜 Complaint Type</label>
            <select
              {...register("type")}
              className={`w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none
                ${theme === 'hogwarts'
                  ? 'bg-gray-800 border-gray-600 text-white'
                  : 'bg-white border-gray-300 text-gray-900 border'
                }`}
            >
              <option value="">-- Choose a magical disaster --</option>
              <option value="Troll in the bathroom">Troll in the bathroom</option>
              <option value="Ghosts causing chaos">Ghosts causing chaos</option>
              <option value="Moving staircases are too aggressive">Moving staircases are too aggressive</option>
              <option value="My lunch turned into a rat">My lunch turned into a rat</option>
              <option value="Potions class exploded">Potions class exploded</option>
              <option value="House-elf strike">House-elf strike</option>
            </select>
            {errors.type && (
              <p className="text-red-400 text-sm mt-1">{errors.type.message}</p>
            )}
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium mb-1">📍 Location</label>
            <input
              type="text"
              {...register("location")}
              className={`w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none
                ${theme === 'hogwarts'
                  ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400'
                  : 'bg-white border-gray-300 text-gray-900 border placeholder-gray-500'
                }`}
              placeholder="e.g. 2nd floor, near the portrait of Sir Cadogan"
            />
            {errors.location && (
              <p className="text-red-400 text-sm mt-1">{errors.location.message}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-1">✍️ Description</label>
            <textarea
              {...register("description")}
              rows="4"
              className={`w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none
                ${theme === 'hogwarts'
                  ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400'
                  : 'bg-white border-gray-300 text-gray-900 border placeholder-gray-500'
                }`}
              placeholder="What happened? Who was involved? Was Snape involved?"
            />
            {errors.description && (
              <p className="text-red-400 text-sm mt-1">{errors.description.message}</p>
            )}
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium mb-1">⚡ Priority</label>
            <div className="grid grid-cols-3 gap-4">
              {["low", "medium", "critical"].map((level) => (
                <label
                  key={level}
                  className={`p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 text-center
                    ${
                      level === "low"
                        ? theme === 'hogwarts'
                          ? "border-green-500 bg-green-900 text-green-200 hover:border-green-400"
                          : "border-green-400 bg-green-100 text-green-800 hover:border-green-500"
                        : level === "medium"
                        ? theme === 'hogwarts'
                          ? "border-yellow-500 bg-yellow-900 text-yellow-200 hover:border-yellow-400"
                          : "border-yellow-400 bg-yellow-100 text-yellow-800 hover:border-yellow-500"
                        : theme === 'hogwarts'
                          ? "border-red-500 bg-red-900 text-red-200 hover:border-red-400 animate-pulse"
                          : "border-red-400 bg-red-100 text-red-800 hover:border-red-500 animate-pulse"
                    }
                    ${watch("priority") === level ? "transform scale-105" : "opacity-90"}
                    ${errors.priority ? "ring-2 ring-red-400" : ""}
                  `}
                >
                  <input
                    type="radio"
                    value={level}
                    {...register("priority")}
                    className="sr-only"
                  />
                  <div className="text-center">
                    <div className="text-2xl mb-1">
                      {level === "low" && "🟢"}
                      {level === "medium" && "🟡"}
                      {level === "critical" && "🔴"}
                    </div>
                    <div className="capitalize font-semibold">{level}</div>
                  </div>
                </label>
              ))}
            </div>
            {errors.priority && (
              <p className="text-red-400 text-sm mt-1">{errors.priority.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 
                       disabled:from-gray-600 disabled:to-gray-700
                       text-white font-semibold py-3 rounded-lg shadow transition
                       transform hover:scale-[1.02] disabled:scale-100 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Casting Spell...
              </>
            ) : (
              "🪄 Submit Complaint"
            )}
          </button>
        </form>

        {/* Critical Complaint Modal */}
        {isCriticalModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
            <div className={`p-8 rounded-lg shadow-2xl text-center animate-pulse ${
              theme === 'hogwarts' ? 'bg-red-900 text-white' : 'bg-red-800 text-white'
            }`}>
              <h3 className="text-2xl font-bold mb-4">🚨 CRITICAL INCIDENT DETECTED!</h3>
              <p>Dumbledore has been alerted.</p>
              <div className="text-6xl mt-4">🧙‍♂️🔥</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewComplaint;