import { useState } from "react";
import { FiImage, FiSave, FiX } from "react-icons/fi";
import axios from "axios";
import config from "../../../utlis/config";
import { toast } from "sonner";

export default function AddMember() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleClear = () => {
    setName("");
    setRole("");
    setDescription("");
    setImage(null);
    setImagePreview("");
  };

  const handleSave = async (event) => {
    event.preventDefault();

    if (!name.trim()) {
      toast.error("Please enter the name.");
      return;
    }

    if (!role.trim()) {
      toast.error("Please enter the role.");
      return;
    }

    if (!description.trim()) {
      toast.error("Please enter the description.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("role", role.trim());
      formData.append("description", description.trim());
      if (image) {
        formData.append("image", image);
      }

      const token = localStorage.getItem("token");

      const response = await axios.post(
        `${config.baseurl}add_member/`,
        formData,
        {
          headers: {
            Authorization: `Token ${token}`,
            "Content-Type": "multipart/form-data",
          },
        },
      );

      if (response.data?.status) {
        toast.success(response.data?.message || "Member added successfully!", {
          style: {
            background: "#a92129",
            color: "#f4f0e7",
            border: "none",
          },
        });
        handleClear();
      } else {
        toast.error(response.data?.message || "Failed to add member.");
      }
    } catch (error) {
      console.error("Error adding member:", error);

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
          Associate Members
        </p>
        <h1 className="font-serif text-3xl text-[#181715] sm:text-4xl">
          Add Member
        </h1>
        <p className="mt-2 text-sm text-[#181715]/55">
          Add a new associate member to the website.
        </p>
      </div>

      <div className="mx-auto w-full max-w-2xl border border-[#181715]/10 bg-[#f4f0e7] p-5 sm:p-7">
        <form onSubmit={handleSave} className="space-y-6">
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-black">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter member name"
              disabled={loading}
              className="w-full border border-[#181715]/15 bg-[#e9e2d5]/30 px-4 py-3 text-sm text-[#181715] outline-none transition-all duration-300 placeholder:text-[#181715]/30 focus:border-[#a92129]/50"
            />
          </div>
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-black">
              Role
            </label>
            <input
              type="text"
              value={role}
              disabled={loading}
              onChange={(event) => setRole(event.target.value)}
              placeholder="Enter member role"
              className="w-full border border-[#181715]/15 bg-[#e9e2d5]/30 px-4 py-3 text-sm text-[#181715] outline-none transition-all duration-300 placeholder:text-[#181715]/30 focus:border-[#a92129]/50"
            />
          </div>
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-black">
              Description
            </label>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Enter member description"
              rows={7}
              disabled={loading}
              className="w-full resize-y border border-[#181715]/15 bg-[#e9e2d5]/30 px-4 py-3 text-sm leading-6 text-[#181715] outline-none transition-all duration-300 placeholder:text-[#181715]/30 focus:border-[#a92129]/50"
            />
          </div>
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-black">
              Image
            </label>
            <label className="flex min-h-40 cursor-pointer flex-col items-center justify-center border border-dashed border-[#181715]/20 bg-[#e9e2d5]/20 px-5 py-6 transition-all duration-300 hover:border-[#a92129]/40 hover:bg-[#e9e2d5]/40">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Member preview"
                  className="h-40 w-full object-contain"
                />
              ) : (
                <>
                  <FiImage size={30} className="mb-3 text-[#a92129]/60" />
                  <p className="text-sm font-medium text-[#181715]/60">
                    Choose member image
                  </p>
                  <p className="mt-1 text-xs text-[#181715]/35">
                    Click to upload an image
                  </p>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
                disabled={loading}
              />
            </label>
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
              {loading ? "Saving..." : "Save Member"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
