import { FaArrowRight } from "react-icons/fa";
import { MdClose } from "react-icons/md";
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import config from "../../../utlis/config";
import { toast } from "sonner";

const truncateDescription = (description, maxLength = 120) => {
  if (!description) return "";
  return description.length > maxLength
    ? `${description.slice(0, maxLength)}...`
    : description;
};

function MemberImage({ image, name }) {
  const imageUrl = image
    ? image.startsWith("http")
      ? image
      : `${config.imgurl}${image}`
    : "";

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    );
  }

  return (
    <div className="relative w-full h-full bg-[#e9e2d5] flex items-center justify-center overflow-hidden">
      <div className="absolute text-[12rem] sm:text-[15rem] font-serif leading-none text-[#a92129]/6">
        空
      </div>
      <div className="relative text-center">
        <p className="mt-3 text-[10px] tracking-[0.3em] uppercase text-[#181715]/40">
          Image Coming Soon
        </p>
      </div>
    </div>
  );
}

export default function AssociateMembers() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState(null);
  const hasFetched = useRef(false);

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

  return (
    <div className="min-h-screen bg-[#f4f0e7] text-[#181715] overflow-hidden">
      <section className="px-6 sm:px-10 lg:px-16 pt-28 pb-20 lg:pt-36">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-4 mb-7">
              <span className="w-12 h-px bg-[#a92129]" />
              <span className="text-xs tracking-[0.35em] uppercase text-[#a92129] font-semibold">
                Our Network
              </span>
            </div>
            <h1 className="font-serif text-6xl sm:text-7xl lg:text-9xl leading-[0.82]">
              Associate
              <br />
              <span className="text-[#a92129] italic">members.</span>
            </h1>
            <p className="mt-10 max-w-2xl text-lg sm:text-xl leading-8 text-[#181715]/60">
              Meet the organizations and members connected with our martial arts
              institution.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-6 sm:px-10 lg:px-16 pb-28">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {loading ? (
            [1, 2, 3].map((item) => (
              <div key={item} className="bg-[#e9e2d5] animate-pulse">
                <div className="aspect-4/3 bg-[#181715]/10" />
                <div className="p-7 sm:p-8">
                  <div className="h-3 w-32 bg-[#181715]/10 rounded" />
                  <div className="h-8 w-48 bg-[#181715]/10 rounded mt-5" />
                  <div className="h-4 w-36 bg-[#181715]/10 rounded mt-3" />
                  <div className="h-4 w-full bg-[#181715]/10 rounded mt-5" />
                  <div className="h-4 w-4/5 bg-[#181715]/10 rounded mt-2" />
                </div>
              </div>
            ))
          ) : members.length > 0 ? (
            members.map((member, index) => (
              <motion.article
                key={member.id || index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
                className="group bg-[#e9e2d5]"
              >
                <div className="aspect-4/3 overflow-hidden">
                  <MemberImage image={member.image} name={member.name} />
                </div>
                <div className="p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[10px] tracking-[0.25em] uppercase text-[#a92129] font-semibold">
                      Associate Member
                    </span>
                    <span className="text-xs text-[#181715]/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl mt-5">{member.name}</h2>
                  <p className="mt-2 text-sm font-semibold text-[#181715]/50">
                    {member.organization}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-[#181715]/60">
                    {truncateDescription(member.description)}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedMember(member)}
                    className="mt-7 flex items-center gap-3 text-xs tracking-[0.18em] uppercase font-semibold cursor-pointer"
                  >
                    View More
                    <FaArrowRight className="text-[#a92129] text-[10px] transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="sm:col-span-2 lg:col-span-3 min-h-105 flex flex-col items-center justify-center text-center bg-[#e9e2d5]/50 px-6"
            >
              <span className="font-serif text-7xl sm:text-8xl text-[#a92129]/50">
                空
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl mt-6">
                Members coming soon.
              </h2>
              <p className="mt-4 max-w-md text-sm sm:text-base leading-7 text-[#181715]/50">
                Our associate member information is currently being prepared.
                Please check back soon.
              </p>
              <div className="mt-7 w-12 h-px bg-[#a92129]" />
            </motion.div>
          )}
        </div>
      </section>

      {selectedMember && (
        <div
          className="fixed inset-0 z-50 bg-[#181715]/70 flex items-center justify-center px-5 py-8"
          onClick={() => setSelectedMember(null)}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#f4f0e7] p-7 sm:p-10"
          >
            <button
              type="button"
              onClick={() => setSelectedMember(null)}
              className="absolute top-5 right-6 text-2xl text-[#181715]/50 hover:text-[#a92129]"
            >
              <MdClose />
            </button>
            <div className="pr-8">
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#a92129] font-semibold">
                Associate Member
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl mt-4">
                {selectedMember.name}
              </h2>
              <p className="mt-3 text-sm font-semibold text-[#181715]/50">
                {selectedMember.organization}
              </p>
              <div className="mt-7 w-12 h-px bg-[#a92129]" />
              <p className="mt-7 text-sm sm:text-base leading-8 text-[#181715]/70 whitespace-pre-line">
                {selectedMember.description}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
