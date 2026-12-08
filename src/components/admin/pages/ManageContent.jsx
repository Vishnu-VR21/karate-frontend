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

export default function ManageContent() {
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedContent, setSelectedContent] = useState(null);
  const [viewDescription, setViewDescription] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [updating, setUpdating] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const hasFetched = useRef(false);

  const entriesPerPage = 10;

  const fetchContents = async () => {
    try {
      setLoading(true);

      const response = await axios.get(`${config.baseurl}list_contents/`);

      if (response.data?.status) {
        setContents(response.data.data || []);
      } else {
        setContents([]);
        toast.error(response.data?.message || "Failed to fetch contents.");
      }
    } catch (error) {
      console.error("Error fetching content:", error);
      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.detail ||
        "Failed to fetch contents.";

      toast.error(backendMessage);
      setContents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (hasFetched.current) return;

    hasFetched.current = true;
    fetchContents();
  }, []);

  const totalPages = Math.ceil(contents.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;

  const currentContents = contents.slice(
    startIndex,
    startIndex + entriesPerPage,
  );

  const openViewModal = (content) => {
    setSelectedContent(content);
    setViewDescription(content.description || "");
  };

  const openEditModal = (content) => {
    setSelectedContent(content);
    setEditDescription(content.description || "");
  };

  const closeModal = () => {
    setSelectedContent(null);
    setViewDescription("");
    setEditDescription("");
  };

  const handleUpdate = async (event) => {
    event.preventDefault();

    if (!selectedContent) return;

    if (!editDescription.trim()) {
      toast.error("Please enter the description.");
      return;
    }

    try {
      setUpdating(true);
      const token = localStorage.getItem("token");

      const data = {
        description: editDescription.trim(),
      };

      const response = await axios.put(
        `${config.baseurl}update_content/${selectedContent.id}/`,
        data,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        },
      );

      if (response.data?.status) {
        toast.success(
          response.data?.message || "Content updated successfully",
          {
            style: {
              background: "#a92129",
              color: "#f4f0e7",
              border: "none",
            },
          },
        );
        closeModal();
        await fetchContents();
      } else {
        toast.error(response.data?.message || "Failed to update content.");
      }
    } catch (error) {
      console.error("Error updating content:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.detail ||
        "Failed to update content.";

      toast.error(backendMessage);
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async (content) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this content?",
    );

    if (!confirmed) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await axios.delete(
        `${config.baseurl}delete_content/${content.id}/`,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        },
      );

      if (response.data?.status) {
        const updatedContents = contents.filter(
          (item) => item.id !== content.id,
        );

        setContents(updatedContents);

        const newTotalPages = Math.ceil(
          updatedContents.length / entriesPerPage,
        );

        if (updatedContents.length === 0) {
          setCurrentPage(1);
        } else if (currentPage > newTotalPages) {
          setCurrentPage(newTotalPages);
        }
        toast.success(response.data?.message || "Kata deleted successfully.", {
          style: {
            background: "#a92129",
            color: "#f4f0e7",
            border: "none",
          },
        });
      } else {
        toast.error(response.data?.message || "Failed to delete content.");
      }
    } catch (error) {
      console.error("Error deleting content:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.detail ||
        "Failed to delete content.";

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

  const truncateDescription = (description) => {
    if (!description) {
      return "—";
    }

    if (description.length <= 100) {
      return description;
    }

    return `${description.slice(0, 100)}...`;
  };

  return (
    <div className="w-full">
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#a92129]">
          Content
        </p>
        <h1 className="font-serif text-3xl text-[#181715] sm:text-4xl">
          Manage Content
        </h1>
        <p className="mt-2 text-sm text-[#181715]/55">
          View, edit and manage all website content.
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
                  Description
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
                      Loading contents...
                    </p>
                  </td>
                </tr>
              ) : currentContents.length > 0 ? (
                currentContents.map((content, index) => (
                  <tr
                    key={content.id || index}
                    className="border-b border-[#181715]/10 transition-colors duration-200 hover:bg-[#e9e2d5]/30 last:border-b-0"
                  >
                    <td className="px-5 py-5 align-top text-sm font-medium text-black">
                      {startIndex + index + 1}
                    </td>
                    <td className="px-5 py-5">
                      <div className="max-w-3xl">
                        <p className="text-sm leading-6 text-black">
                          {truncateDescription(content.description)}
                        </p>
                        {content.description &&
                          content.description.length > 100 && (
                            <button
                              type="button"
                              onClick={() => openViewModal(content)}
                              className="mt-1 text-xs font-semibold text-[#a92129] transition-colors duration-300 hover:text-[#181715]"
                            >
                              View more
                            </button>
                          )}
                      </div>
                    </td>
                    <td className="px-5 py-5 align-top">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(content)}
                          className="flex h-9 w-9 items-center justify-center border border-[#181715]/10 text-black transition-all duration-300 hover:border-[#a92129]/30 hover:text-[#a92129]"
                        >
                          <FiEdit2 size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(content)}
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
                  <td colSpan="3" className="px-5 py-16 text-center">
                    <p className="font-serif text-xl text-[#181715]/50">
                      No Content Found
                    </p>
                    <p className="mt-2 text-sm text-[#181715]/35">
                      Added content will appear here.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {!loading && contents.length > 0 && (
          <div className="flex items-center justify-between border-t border-[#181715]/10 px-5 py-4">
            <p className="text-xs text-black">
              Showing{" "}
              <span className="font-semibold text-black">
                {startIndex + 1}
              </span>{" "}
              to{" "}
              <span className="font-semibold text-black">
                {Math.min(startIndex + entriesPerPage, contents.length)}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-black">
                {contents.length}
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

      {selectedContent && viewDescription && (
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
                  Content
                </p>
                <h2 className="mt-1 font-serif text-2xl text-black">
                  Description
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
              <p className="whitespace-pre-wrap text-sm leading-7 text-black">
                {viewDescription}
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

      {selectedContent && !viewDescription && (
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
                  Content
                </p>
                <h2 className="mt-1 font-serif text-2xl text-[#181715]">
                  Edit Content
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
                  Description
                </label>
                <textarea
                  value={editDescription}
                  onChange={(event) => setEditDescription(event.target.value)}
                  rows={10}
                  className="w-full resize-y border border-[#181715]/15 bg-[#e9e2d5]/30 px-4 py-3 text-sm leading-6 text-black outline-none transition-all duration-300 focus:border-[#a92129]/50"
                />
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
