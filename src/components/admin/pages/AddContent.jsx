import { useState } from "react";
import { FiSave, FiX } from "react-icons/fi";
import axios from "axios";
import config from "../../../utlis/config";
import { toast } from "sonner";

export default function AddContent() {
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClear = () => {
    setDescription("");
  };

  const handleSave = async (event) => {
    event.preventDefault();

    if (!description.trim()) {
      return;
    }

    try {
      setLoading(true);

      const data = {
        description: description.trim(),
      };

      const token = localStorage.getItem("token");

      const response = await axios.post(`${config.baseurl}add_content/`, data, {
        headers: {
          Authorization: `Token ${token}`,
        },
      });

      if (response.data?.status) {
        toast.success(response.data?.message || "Content added successfully!", {
          style: {
            background: "#a92129",
            color: "#f4f0e7",
            border: "none",
          },
        });
        handleClear();
      } else {
        toast.error(response.data?.message || "Failed to add content.");
      }
    } catch (error) {
      console.error("Error adding content:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.detail ||
        "Something went wrong. Please try again.";

      toast.error(backendMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#a92129]">
          Content
        </p>
        <h1 className="font-serif text-3xl text-[#181715] sm:text-4xl">
          Add Content
        </h1>
        <p className="mt-2 text-sm text-[#181715]/55">
          Add new website content.
        </p>
      </div>

      <div className="mx-auto w-full max-w-2xl border border-[#181715]/10 bg-[#f4f0e7] p-5 sm:p-7">
        <form onSubmit={handleSave} className="space-y-6">
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-black">
              Description
            </label>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Enter description"
              rows={8}
              disabled={loading}
              className="w-full resize-y border border-[#181715]/15 bg-[#e9e2d5]/30 px-4 py-3 text-sm leading-6 text-black outline-none transition-all duration-300 placeholder:text-[#181715]/30 focus:border-[#a92129]/50"
            />
          </div>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={handleClear}
              disabled={loading}
              className="flex items-center justify-center gap-2 border border-[#181715]/15 px-5 py-3 text-sm font-semibold text-black transition-all duration-300 hover:border-[#181715]/30 hover:bg-[#181715]/4 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiX size={16} />
              Clear
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 bg-[#a92129] px-6 py-3 text-sm font-semibold text-[#f4f0e7] transition-all duration-300 hover:bg-[#181715] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FiSave size={16} />
              {loading ? "Saving..." : "Save Content"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
