import { useEffect, useRef, useState } from "react";
import { FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import axios from "axios";
import config from "../../../utlis/config";
import { toast } from "sonner";

export default function ViewContact() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const hasFetched = useRef(false);

  const entriesPerPage = 10;

  const fetchContacts = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        toast.error("Authentication token not found.");
        setContacts([]);
        return;
      }

      const response = await axios.get(`${config.baseurl}list_contacts/`, {
        headers: {
          Authorization: `Token ${token}`,
        },
      });

      if (response.data?.status) {
        setContacts(response.data.data || []);
        setCurrentPage(1);
      } else {
        setContacts([]);
        toast.error(
          response.data?.message || "Failed to fetch contact enquiries.",
        );
      }
    } catch (error) {
      console.error("Error fetching contact enquiries:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.detail ||
        "Failed to fetch contact enquiries.";

      toast.error(backendMessage);
      setContacts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (hasFetched.current) return;

    hasFetched.current = true;
    fetchContacts();
  }, []);

  const totalPages = Math.ceil(contacts.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;

  const currentContacts = contacts.slice(
    startIndex,
    startIndex + entriesPerPage,
  );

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

  const getMessagePreview = (message) => {
    if (!message) return "—";

    if (message.length <= 12) {
      return message;
    }

    return `${message.slice(0, 22)}...`;
  };

  return (
    <div className="w-full">
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#a92129]">
          Enquiries
        </p>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl text-[#181715] sm:text-4xl">
              Contact Enquiries
            </h1>
            <p className="mt-2 text-sm text-[#181715]/55">
              View enquiries received through the website.
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-hidden border border-[#181715]/10 bg-[#f4f0e7]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-187.5 border-collapse">
            <thead>
              <tr className="border-b border-[#181715]/10 bg-[#e9e2d5]/50">
                <th className="w-20 px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.2em] text-black">
                  Sl No
                </th>
                <th className="px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.2em] text-black">
                  Name
                </th>
                <th className="px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.2em] text-black">
                  Email
                </th>
                <th className="px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.2em] text-black">
                  Phone Number
                </th>
                <th className="px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.2em] text-black">
                  Message
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-5 py-16 text-center">
                    <p className="text-sm text-[#181715]/50">
                      Loading enquiries...
                    </p>
                  </td>
                </tr>
              ) : currentContacts.length > 0 ? (
                currentContacts.map((contact, index) => {
                  const message = contact.message || "";
                  const isLongMessage = message.length > 12;

                  return (
                    <tr
                      key={contact.id || index}
                      className="border-b border-[#181715]/10 transition-colors duration-200 hover:bg-[#e9e2d5]/30 last:border-b-0"
                    >
                      <td className="px-5 py-5 text-sm font-medium text-black">
                        {startIndex + index + 1}
                      </td>
                      <td className="px-5 py-5">
                        <p className="text-sm font-semibold text-black">
                          {contact.name || "—"}
                        </p>
                      </td>
                      <td className="px-5 py-5">
                        <p className="text-sm text-black">
                          {contact.email || "—"}
                        </p>
                      </td>
                      <td className="px-5 py-5">
                        <p className="text-sm text-black">
                          {contact.mobile || "—"}
                        </p>
                      </td>
                      <td className="px-5 py-5">
                        {message ? (
                          <div className="flex items-center gap-2">
                            <p className="text-sm text-black">
                              {getMessagePreview(message)}
                            </p>
                            {isLongMessage && (
                              <button
                                type="button"
                                onClick={() => setSelectedMessage(message)}
                                className="shrink-0 text-xs font-semibold text-[#a92129] transition-colors duration-300 hover:text-[#181715]"
                              >
                                View more
                              </button>
                            )}
                          </div>
                        ) : (
                          <span className="text-sm text-[#181715]/30">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="5" className="px-5 py-16 text-center">
                    <p className="font-serif text-xl text-[#181715]/50">
                      No Contact Enquiries
                    </p>
                    <p className="mt-2 text-sm text-[#181715]/35">
                      Contact enquiries will appear here when received.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {!loading && contacts.length > 0 && (
          <div className="flex items-center justify-between border-t border-[#181715]/10 px-5 py-4">
            <p className="text-xs text-black">
              Showing{" "}
              <span className="font-semibold text-black">{startIndex + 1}</span>{" "}
              to{" "}
              <span className="font-semibold text-black">
                {Math.min(startIndex + entriesPerPage, contacts.length)}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-black">
                {contacts.length}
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

      {selectedMessage !== null && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-[#181715]/50 p-4"
          onClick={() => setSelectedMessage(null)}
        >
          <div
            className="w-full max-w-2xl border border-[#181715]/10 bg-[#f4f0e7] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#181715]/10 px-5 py-4 sm:px-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a92129]">
                  Contact Enquiry
                </p>
                <h2 className="mt-1 font-serif text-2xl text-[#181715]">
                  Full Message
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMessage(null)}
                className="flex h-9 w-9 items-center justify-center text-[#181715]/50 transition-colors duration-300 hover:bg-[#181715]/6 hover:text-[#a92129]"
              >
                <FiX size={20} />
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto px-5 py-6 sm:px-6">
              <p className="whitespace-pre-wrap wrap-break-words text-sm leading-7 text-black">
                {selectedMessage}
              </p>
            </div>
            <div className="flex justify-end border-t border-[#181715]/10 px-5 py-4 sm:px-6">
              <button
                type="button"
                onClick={() => setSelectedMessage(null)}
                className="border border-[#a92129]/20 px-5 py-2.5 text-sm font-semibold text-[#a92129] transition-all duration-300 hover:bg-[#a92129] hover:text-[#f4f0e7]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
