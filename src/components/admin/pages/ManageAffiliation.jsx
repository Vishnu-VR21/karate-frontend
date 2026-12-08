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

export default function ManageAffiliation() {
  const [affiliations, setAffiliations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAffiliation, setSelectedAffiliation] = useState(null);
  const [editName, setEditName] = useState("");
  const [editImage, setEditImage] = useState(null);
  const [editImagePreview, setEditImagePreview] = useState("");
  const [updating, setUpdating] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const hasFetched = useRef(false);

  const entriesPerPage = 10;

  const fetchAffiliations = async () => {
    try {
      setLoading(true);

      const response = await axios.get(`${config.baseurl}list_affiliations/`);

      if (response.data?.status) {
        setAffiliations(response.data.data || []);
      } else {
        setAffiliations([]);
        toast.error(response.data?.message || "Failed to fetch affiliations.");
      }
    } catch (error) {
      console.error("Error fetching affiliations:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.detail ||
        "Failed to fetch affiliations.";

      toast.error(backendMessage);
      setAffiliations([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (hasFetched.current) return;

    hasFetched.current = true;
    fetchAffiliations();
  }, []);

  const totalPages = Math.ceil(affiliations.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;

  const currentAffiliations = affiliations.slice(
    startIndex,
    startIndex + entriesPerPage,
  );

  const openEditModal = (affiliation) => {
    setSelectedAffiliation(affiliation);
    setEditName(affiliation.name || "");
    setEditImage(null);
    setEditImagePreview(
      affiliation.image
        ? `${config.imgurl}${affiliation.image}`
        : "/placeholder-icon.png",
    );
  };

  const closeEditModal = () => {
    setSelectedAffiliation(null);
    setEditName("");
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

    if (!selectedAffiliation) return;

    if (!editName.trim()) {
      toast.error("Please enter the affiliation name.");
      return;
    }

    try {
      setUpdating(true);

      const token = localStorage.getItem("token");
      const formData = new FormData();

      formData.append("name", editName.trim());

      if (editImage) {
        formData.append("image", editImage);
      }

      const response = await axios.put(
        `${config.baseurl}update_affiliation/${selectedAffiliation.id}/`,
        formData,
        {
          headers: {
            Authorization: `Token ${token}`,
            "Content-Type": "multipart/form-data",
          },
        },
      );

      if (response.data?.status) {
        toast.success(
          response.data?.message || "Affiliation updated successfully",
          {
            style: {
              background: "#a92129",
              color: "#f4f0e7",
              border: "none",
            },
          },
        );
        closeEditModal();
        await fetchAffiliations();
      } else {
        toast.error(response.data?.message || "Failed to update affiliation.");
      }
    } catch (error) {
      console.error("Error updating affiliation:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.detail ||
        "Failed to update affiliation.";

      toast.error(backendMessage);
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async (affiliation) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${affiliation.name}"?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await axios.delete(
        `${config.baseurl}delete_affiliation/${affiliation.id}/`,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        },
      );

      if (response.data?.status) {
        const updatedAffiliations = affiliations.filter(
          (item) => item.id !== affiliation.id,
        );

        setAffiliations(updatedAffiliations);

        const newTotalPages = Math.ceil(
          updatedAffiliations.length / entriesPerPage,
        );

        if (updatedAffiliations.length === 0) {
          setCurrentPage(1);
        } else if (currentPage > newTotalPages) {
          setCurrentPage(newTotalPages);
        }
        toast.success(
          response.data?.message || "Affiliation deleted successfully.",
          {
            style: {
              background: "#a92129",
              color: "#f4f0e7",
              border: "none",
            },
          },
        );
      } else {
        toast.error(response.data?.message || "Failed to delete affiliation.");
      }
    } catch (error) {
      console.error("Error deleting affiliation:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.detail ||
        "Failed to delete affiliation.";

      toast.error(backendMessage);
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

  return (
    <div className="w-full">
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#a92129]">
          Affiliation
        </p>
        <h1 className="font-serif text-3xl text-[#181715] sm:text-4xl">
          Manage Affiliation
        </h1>
        <p className="mt-2 text-sm text-[#181715]/55">
          View, edit and manage all affiliations.
        </p>
      </div>

      <div className="overflow-hidden border border-[#181715]/10 bg-[#f4f0e7]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-175 border-collapse">
            <thead>
              <tr className="border-b border-[#181715]/10 bg-[#e9e2d5]/50">
                <th className="w-20 px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.2em] text-black">
                  Sl No
                </th>
                <th className="px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.2em] text-black">
                  Name
                </th>
                <th className="px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.2em] text-black">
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
                      Loading affiliations...
                    </p>
                  </td>
                </tr>
              ) : currentAffiliations.length > 0 ? (
                currentAffiliations.map((affiliation, index) => (
                  <tr
                    key={affiliation.id || index}
                    className="border-b border-[#181715]/10 transition-colors duration-200 hover:bg-[#e9e2d5]/30 last:border-b-0"
                  >
                    <td className="px-5 py-5 text-sm font-medium text-black">
                      {startIndex + index + 1}
                    </td>
                    <td className="px-5 py-5">
                      <p className="text-sm font-semibold text-black">
                        {affiliation.name || "—"}
                      </p>
                    </td>
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-4">
                        <div className="h-16 w-20 shrink-0 overflow-hidden border border-[#181715]/10 bg-white">
                          <img
                            src={
                              affiliation.image
                                ? `${config.imgurl}${affiliation.image}`
                                : "/placeholder-icon.png"
                            }
                            alt={affiliation.name || "Affiliation"}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-5">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(affiliation)}
                          className="flex h-9 w-9 items-center justify-center border border-[#181715]/10 text-black transition-all duration-300 hover:border-[#a92129]/30 hover:text-[#a92129]"
                        >
                          <FiEdit2 size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(affiliation)}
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
                  <td colSpan="4" className="px-5 py-16 text-center">
                    <p className="font-serif text-xl text-[#181715]/50">
                      No Affiliations Found
                    </p>
                    <p className="mt-2 text-sm text-[#181715]/35">
                      Added affiliations will appear here.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {!loading && affiliations.length > 0 && (
          <div className="flex items-center justify-between border-t border-[#181715]/10 px-5 py-4">
            <p className="text-xs text-black">
              Showing{" "}
              <span className="font-semibold text-black">{startIndex + 1}</span>{" "}
              to{" "}
              <span className="font-semibold text-black">
                {Math.min(startIndex + entriesPerPage, affiliations.length)}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-black">
                {affiliations.length}
              </span>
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

      {selectedAffiliation && (
        <div
          className="fixed inset-0 z-100 flex items-start justify-center overflow-y-auto bg-[#181715]/50 p-3 sm:items-center sm:p-4"
          onClick={closeEditModal}
        >
          <div
            className="my-3 w-full max-w-2xl overflow-hidden border border-[#181715]/10 bg-[#f4f0e7] shadow-2xl sm:my-0"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#181715]/10 px-4 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#a92129] sm:text-[10px] sm:tracking-[0.3em]">
                  Affiliation
                </p>
                <h2 className="mt-1 truncate font-serif text-xl text-[#181715] sm:text-2xl">
                  Edit Affiliation
                </h2>
              </div>
              <button
                type="button"
                onClick={closeEditModal}
                className="ml-3 flex h-9 w-9 shrink-0 items-center justify-center text-[#181715]/50 transition-colors duration-300 hover:bg-[#181715]/6 hover:text-[#a92129]"
              >
                <FiX size={20} />
              </button>
            </div>
            <form
              onSubmit={handleUpdate}
              className="space-y-5 p-4 sm:space-y-6 sm:p-6"
            >
              <div>
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-black sm:text-xs sm:tracking-[0.2em]">
                  Affiliation Name
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(event) => setEditName(event.target.value)}
                  disabled={updating}
                  className="w-full border border-[#181715]/15 bg-[#e9e2d5]/30 px-3 py-3 text-sm text-black outline-none transition-all duration-300 focus:border-[#a92129]/50 disabled:cursor-not-allowed disabled:opacity-60 sm:px-4"
                />
              </div>
              <div>
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-black sm:text-xs sm:tracking-[0.2em]">
                  Affiliation Image
                </label>
                <div className="border border-[#181715]/10 bg-[#e9e2d5]/20 p-3 sm:p-4">
                  <div className="flex h-40 w-full items-center justify-center overflow-hidden bg-white sm:h-48">
                    {editImagePreview ? (
                      <img
                        src={editImagePreview}
                        alt={editName || "Affiliation"}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <span className="text-sm text-black/40">No image</span>
                    )}
                  </div>
                  <label className="mt-3 flex cursor-pointer items-center justify-center border border-[#181715]/10 px-4 py-3 text-sm font-semibold text-black transition-all duration-300 hover:border-[#a92129]/30 hover:text-[#a92129] sm:mt-4">
                    Change Image
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleEditImageChange}
                      disabled={updating}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
              <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:justify-end sm:pt-2">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={updating}
                  className="w-full border border-[#181715]/15 px-5 py-3 text-sm font-semibold text-black transition-all duration-300 hover:border-[#181715]/30 hover:bg-[#181715]/4 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={updating}
                  className="w-full bg-[#a92129] px-6 py-3 text-sm font-semibold text-[#f4f0e7] transition-all duration-300 hover:bg-[#181715] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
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
