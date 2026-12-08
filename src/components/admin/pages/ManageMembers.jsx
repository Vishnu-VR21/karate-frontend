import { useEffect, useRef, useState } from "react";
import {
  FiEdit2,
  FiTrash2,
  FiX,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import axios from "axios";
import config from "../../../utlis/config";
import { toast } from "sonner";

export default function ManageMembers() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState(null);
  const [modalType, setModalType] = useState("");
  const [editName, setEditName] = useState("");
  const [editRole, setEditRole] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editImage, setEditImage] = useState(null);
  const [editImagePreview, setEditImagePreview] = useState("");
  const [updating, setUpdating] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const hasFetched = useRef(false);

  const entriesPerPage = 10;

  const fetchMembers = async () => {
    try {
      setLoading(true);

      const response = await axios.get(`${config.baseurl}list_members/`);

      if (response.data?.status) {
        setMembers(response.data.data || []);
      } else {
        setMembers([]);
        toast.error(response.data?.message || "Failed to fetch members.");
      }
    } catch (error) {
      console.error("Error fetching members:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.detail ||
        "Failed to fetch members.";

      toast.error(backendMessage);
      setMembers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (hasFetched.current) return;

    hasFetched.current = true;
    fetchMembers();
  }, []);

  const totalPages = Math.ceil(members.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;

  const currentMembers = members.slice(startIndex, startIndex + entriesPerPage);

  const openViewModal = (member) => {
    setSelectedMember(member);
    setModalType("view");
  };

  const openEditModal = (member) => {
    setSelectedMember(member);
    setModalType("edit");

    setEditName(member.name || "");
    setEditRole(member.role || "");
    setEditDescription(member.description || "");
    setEditImage(null);
    setEditImagePreview(
      member.image ? `${config.imgurl}${member.image}` : "/placeholder-icon.png",
    );
  };

  const closeModal = () => {
    setSelectedMember(null);
    setModalType("");

    setEditName("");
    setEditRole("");
    setEditDescription("");
    setEditImage(null);
    setEditImagePreview("");
  };

  const handleEditImageChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    setEditImage(file);
    setEditImagePreview(URL.createObjectURL(file));
  };

  const handleUpdate = async (event) => {
    event.preventDefault();

    if (!selectedMember) return;

    if (!editName.trim()) {
      toast.error("Please enter the name.");
      return;
    }

    if (!editRole.trim()) {
      toast.error("Please enter the role.");
      return;
    }

    if (!editDescription.trim()) {
      toast.error("Please enter the description.");
      return;
    }

    try {
      setUpdating(true);

      const token = localStorage.getItem("token");
      const formData = new FormData();

      formData.append("name", editName.trim());
      formData.append("role", editRole.trim());
      formData.append("description", editDescription.trim());

      if (editImage) {
        formData.append("image", editImage);
      }

      const response = await axios.put(
        `${config.baseurl}update_member/${selectedMember.id}/`,
        formData,
        {
          headers: {
            Authorization: `Token ${token}`,
            "Content-Type": "multipart/form-data",
          },
        },
      );

      if (response.data?.status) {
        toast.success(response.data?.message || "Updated successfully", {
          style: {
            background: "#a92129",
            color: "#f4f0e7",
            border: "none",
          },
        });
        closeModal();
        await fetchMembers();
      } else {
        toast.error(response.data?.message || "Failed to update.");
      }
    } catch (error) {
      console.error("Error updating member:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.detail ||
        "Failed to update.";

      toast.error(backendMessage);
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async (member) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${member.name}"?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await axios.delete(
        `${config.baseurl}delete_member/${member.id}/`,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        },
      );

      if (response.data?.status) {
        const updatedMembers = members.filter((item) => item.id !== member.id);

        setMembers(updatedMembers);

        const newTotalPages = Math.ceil(updatedMembers.length / entriesPerPage);

        if (updatedMembers.length === 0) {
          setCurrentPage(1);
        } else if (currentPage > newTotalPages) {
          setCurrentPage(newTotalPages);
        }
        toast.success(response.data?.message || "Member deleted successfully.", {
          style: {
            background: "#a92129",
            color: "#f4f0e7",
            border: "none",
          },
        });
      } else {
        toast.error(response.data?.message || "Failed to delete.");
      }
    } catch (error) {
      console.error("Error deleting member:", error);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const truncateDescription = (description) => {
    if (!description) {
      return "—";
    }

    if (description.length <= 80) {
      return description;
    }

    return `${description.slice(0, 80)}...`;
  };

  return (
    <div className="w-full">
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#a92129]">
          Associate Members
        </p>
        <h1 className="font-serif text-3xl text-[#181715] sm:text-4xl">
          Manage Members
        </h1>
        <p className="mt-2 text-sm text-[#181715]/55">
          View, edit and manage all associate members.
        </p>
      </div>

      <div className="overflow-hidden border border-[#181715]/10 bg-[#f4f0e7]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-250 border-collapse">
            <thead>
              <tr className="border-b border-[#181715]/10 bg-[#e9e2d5]/50">
                <th className="w-20 px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.2em] text-black">
                  Sl No
                </th>
                <th className="min-w-40 px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.2em] text-black">
                  Name
                </th>
                <th className="min-w-36 px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.2em] text-black">
                  Role
                </th>
                <th className="min-w-80 px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.2em] text-black">
                  Description
                </th>
                <th className="min-w-44 px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.2em] text-black">
                  Image
                </th>
                <th className="w-32 px-5 py-4 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-black">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="4" className="px-5 py-16 text-center">
                    <p className="text-sm text-[#181715]/50">
                      Loading katas...
                    </p>
                  </td>
                </tr>
              ) : currentMembers.length > 0 ? (
                currentMembers.map((member, index) => (
                  <tr
                    key={member.id || index}
                    className="border-b border-[#181715]/10 transition-colors duration-200 hover:bg-[#e9e2d5]/30 last:border-b-0"
                  >
                    <td className="px-5 py-5 align-top text-sm font-medium text-black">
                      {startIndex + index + 1}
                    </td>
                    <td className="px-5 py-5 align-top">
                      <p className="text-sm font-semibold text-black">
                        {member.name || "—"}
                      </p>
                    </td>
                    <td className="px-5 py-5 align-top">
                      <p className="text-sm text-black">
                        {member.role || "—"}
                      </p>
                    </td>
                    <td className="px-5 py-5 align-top">
                      <div>
                        <p className="text-sm leading-6 text-black">
                          {truncateDescription(member.description)}
                        </p>
                        {member.description &&
                          member.description.length > 80 && (
                            <button
                              type="button"
                              onClick={() => openViewModal(member)}
                              className="mt-1 text-xs font-semibold text-[#a92129] transition-colors duration-300 hover:text-[#181715]"
                            >
                              View more
                            </button>
                          )}
                      </div>
                    </td>
                    <td className="px-5 py-5 align-top">
                      <div className="flex items-center gap-4">
                        <div className="h-16 w-20 shrink-0 overflow-hidden border border-[#181715]/10 bg-white">
                          <img
                            src={
                              member.image
                                ? `${config.imgurl}${member.image}`
                                : "/placeholder-icon.png"
                            }
                            alt={member.name || "Member"}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-5 align-top">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(member)}
                          className="flex h-9 w-9 items-center justify-center border border-[#181715]/10 text-black transition-all duration-300 hover:border-[#a92129]/30 hover:text-[#a92129]"
                        >
                          <FiEdit2 size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(member)}
                          className="flex h-9 w-9 items-center justify-center border border-[#a92129]/15 text-[#a92129] transition-all duration-300 hover:bg-[#a92129] hover:text-[#f4f0e7]"
                        >
                          <FiTrash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-5 py-16 text-center">
                    <p className="font-serif text-xl text-[#181715]/50">
                      No Members Found
                    </p>
                    <p className="mt-2 text-sm text-[#181715]/35">
                      Added members will appear here.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {!loading && members.length > 0 && (
          <div className="flex items-center justify-between border-t border-[#181715]/10 px-5 py-4">
            <p className="text-xs text-black">
              Showing{" "}
              <span className="font-semibold text-black">{startIndex + 1}</span>{" "}
              to{" "}
              <span className="font-semibold text-black">
                {Math.min(startIndex + entriesPerPage, members.length)}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-black">{members.length}</span>
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={currentPage === 1}
                className="flex h-9 w-9 items-center justify-center border border-[#181715]/10 text-black transition-all duration-300 hover:border-[#a92129]/30 hover:text-[#a92129] disabled:cursor-not-allowed"
              >
                <FiChevronLeft size={17} />
              </button>
              <div className="flex h-9 min-w-9 items-center justify-center border border-[#a92129] bg-[#a92129] px-3 text-xs font-semibold text-[#f4f0e7]">
                {currentPage}
              </div>
              <button
                type="button"
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className="flex h-9 w-9 items-center justify-center border border-[#181715]/10 text-black transition-all duration-300 hover:border-[#a92129]/30 hover:text-[#a92129] disabled:cursor-not-allowed"
              >
                <FiChevronRight size={17} />
              </button>
            </div>
          </div>
        )}
      </div>

      {selectedMember && modalType === "view" && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-[#181715]/50 p-4"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-2xl border border-[#181715]/10 bg-[#f4f0e7] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#181715]/10 px-5 py-4 sm:px-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a92129]">
                  Associate Member
                </p>
                <h2 className="mt-1 font-serif text-2xl text-black">
                  {selectedMember.name || "Description"}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="flex h-9 w-9 items-center justify-center text-[#181715]/50 transition-colors duration-300 hover:bg-[#181715]/6 hover:text-[#a92129]"
              >
                <FiX size={20} />
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto p-5 sm:p-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-black">
                Description
              </p>
              <p className="whitespace-pre-wrap text-sm leading-7 text-black">
                {selectedMember.description || "—"}
              </p>
            </div>
            <div className="flex justify-end border-t border-[#181715]/10 px-5 py-4 sm:px-6">
              <button
                type="button"
                onClick={closeModal}
                className="border border-[#181715]/15 px-5 py-3 text-sm font-semibold text-black transition-all duration-300 hover:border-[#181715]/30 hover:bg-[#181715]/4"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedMember && modalType === "edit" && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-[#181715]/50 p-4"
          onClick={closeModal}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#181715]/10 bg-[#f4f0e7] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#181715]/10 px-5 py-4 sm:px-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a92129]">
                  Associate Members
                </p>
                <h2 className="mt-1 font-serif text-2xl text-[#181715]">
                  Edit Member
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="flex h-9 w-9 items-center justify-center text-[#181715]/50 transition-colors duration-300 hover:bg-[#181715]/6 hover:text-[#a92129]"
              >
                <FiX size={20} />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-6 p-5 sm:p-6">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-black">
                  Name
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(event) => setEditName(event.target.value)}
                  className="w-full border border-[#181715]/15 bg-[#e9e2d5]/30 px-4 py-3 text-sm text-black outline-none transition-all duration-300 focus:border-[#a92129]/50"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-black">
                  Role
                </label>
                <input
                  type="text"
                  value={editRole}
                  onChange={(event) => setEditRole(event.target.value)}
                  className="w-full border border-[#181715]/15 bg-[#e9e2d5]/30 px-4 py-3 text-sm text-black outline-none transition-all duration-300 focus:border-[#a92129]/50"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-black">
                  Description
                </label>
                <textarea
                  value={editDescription}
                  onChange={(event) => setEditDescription(event.target.value)}
                  rows={7}
                  className="w-full resize-y border border-[#181715]/15 bg-[#e9e2d5]/30 px-4 py-3 text-sm leading-6 text-black outline-none transition-all duration-300 focus:border-[#a92129]/50"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-black">
                  Image
                </label>
                <div className="border border-[#181715]/10 bg-[#e9e2d5]/20 p-4">
                  <div className="flex min-h-48 items-center justify-center bg-white">
                    {editImagePreview ? (
                      <img
                        src={editImagePreview}
                        alt={editName || "Member"}
                        className="max-h-48 w-full object-contain"
                      />
                    ) : (
                      <span className="text-sm text-[#181715]/30">
                        No image
                      </span>
                    )}
                  </div>
                  <label className="mt-4 flex cursor-pointer items-center justify-center border border-[#181715]/10 px-4 py-3 text-sm font-semibold text-black transition-all duration-300 hover:border-[#a92129]/30 hover:text-[#a92129]">
                    Change Image
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleEditImageChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={updating}
                  className="border border-[#181715]/15 px-5 py-3 text-sm font-semibold text-black transition-all duration-300 hover:border-[#181715]/30 hover:bg-[#181715]/4 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={updating}
                  className="bg-[#a92129] px-6 py-3 text-sm font-semibold text-[#f4f0e7] transition-all duration-300 hover:bg-[#181715] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {updating ? "Updating..." : "Update"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
