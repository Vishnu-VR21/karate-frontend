import { FaArrowRight } from "react-icons/fa";
import { MdClose } from "react-icons/md";
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import config from "../../../utlis/config";
import { toast } from "sonner";

function AffiliationImage({ image, name }) {
  if (image) {
    return (
      <img
        src={`${config.imgurl}${image}`}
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

const truncateDescription = (description, maxLength = 120) => {
  if (!description) return "";
  return description.length > maxLength
    ? `${description.slice(0, maxLength)}...`
    : description;
};

export default function Affiliation() {
  const [affiliations, setAffiliations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAffiliation, setSelectedAffiliation] = useState(null);
  const hasFetched = useRef(false);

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

  return (
    <div className="min-h-screen overflow-hidden bg-[#f4f0e7] text-[#181715]">
      <section className="relative px-6 sm:px-10 lg:px-16 pt-28 pb-20 lg:pt-36">
        <div className="absolute right-[-5%] top-20 text-[16rem] sm:text-[24rem] lg:text-[32rem] font-serif leading-none text-[#a92129]/[0.035] pointer-events-none select-none">
          空
        </div>
        <div className="relative max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl"
          >
            <div className="flex items-center gap-4 mb-7">
              <span className="w-12 h-px bg-[#a92129]" />
              <span className="text-xs tracking-[0.35em] uppercase text-[#a92129] font-semibold">
                Our Affiliation
              </span>
            </div>
            <h1 className="font-serif text-6xl sm:text-7xl lg:text-9xl leading-[0.82] tracking-[-0.04em]">
              Stronger
              <br />
              <span className="text-[#a92129] italic">together.</span>
            </h1>
            <p className="mt-10 max-w-2xl text-lg sm:text-xl leading-8 text-[#181715]/60">
              Our affiliations connect us with organizations and institutions
              that share a commitment to martial arts, discipline and continuous
              growth.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-6 sm:px-10 lg:px-16 pb-28">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-8 mb-12">
            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-[#a92129] font-semibold">
                Our Connections
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[0.9] mt-5">
                Affiliated
                <br />
                <span className="italic">organizations.</span>
              </h2>
            </div>
            <span className="hidden sm:block text-xs tracking-[0.2em] uppercase text-[#181715]/35">
              Our network
            </span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {loading ? (
              [1, 2, 3].map((item) => (
                <div key={item} className="bg-[#e9e2d5] animate-pulse">
                  <div className="aspect-4/3 bg-[#181715]/10" />
                  <div className="p-7 sm:p-8">
                    <div className="h-3 w-28 bg-[#181715]/10 rounded" />
                    <div className="h-8 w-48 bg-[#181715]/10 rounded mt-5" />
                    <div className="h-4 w-full bg-[#181715]/10 rounded mt-5" />
                    <div className="h-4 w-4/5 bg-[#181715]/10 rounded mt-2" />
                  </div>
                </div>
              ))
            ) : affiliations.length > 0 ? (
              affiliations.map((item, index) => (
                <motion.article
                  key={item.id || index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.08,
                  }}
                  className="group bg-[#e9e2d5] overflow-hidden"
                >
                  <div className="aspect-4/3 overflow-hidden">
                    <AffiliationImage
                      image={item.image}
                      name={item.name}
                    />
                  </div>
                  <div className="p-7 sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[10px] tracking-[0.25em] uppercase text-[#a92129] font-semibold">
                        Affiliation
                      </span>
                      <span className="text-xs text-[#181715]/30">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="font-serif text-3xl mt-5">
                      {item.name}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-[#181715]/60">
                      {truncateDescription(item.description)}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedAffiliation(item)}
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
                  Affiliations coming soon.
                </h2>
                <p className="mt-4 max-w-md text-sm sm:text-base leading-7 text-[#181715]/50">
                  Our affiliation information is currently being prepared.
                  Please check back soon.
                </p>
                <div className="mt-7 w-12 h-px bg-[#a92129]" />
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#181715] text-[#f4f0e7] px-6 sm:px-10 lg:px-16 py-24 lg:py-32">
        <div className="absolute right-[-4%] bottom-32 text-[18rem] sm:text-[25rem] font-serif leading-none text-[#f4f0e7]/2.5 pointer-events-none select-none">
          空
        </div>
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto text-center"
        >
          <span className="text-xs tracking-[0.35em] uppercase text-[#b08a52]">
            Connection
          </span>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-8xl leading-[0.88] mt-6">
            One practice.
            <br />
            <span className="italic text-[#b08a52]">Shared purpose.</span>
          </h2>
        </motion.div>
      </section>

      {selectedAffiliation && (
        <div
          className="fixed inset-0 z-50 bg-[#181715]/70 flex items-center justify-center px-5 py-8"
          onClick={() => setSelectedAffiliation(null)}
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
              onClick={() => setSelectedAffiliation(null)}
              className="absolute top-5 right-6 text-2xl text-[#181715]/50 hover:text-[#a92129]"
            >
              <MdClose />
            </button>
            <div className="pr-8">
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#a92129] font-semibold">
                Affiliation
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl mt-4">
                {selectedAffiliation.name}
              </h2>
              <div className="mt-7 w-12 h-px bg-[#a92129]" />
              <p className="mt-7 text-sm sm:text-base leading-8 text-[#181715]/70 whitespace-pre-line">
                {selectedAffiliation.description}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}