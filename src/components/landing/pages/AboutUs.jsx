import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import config from "../../../utlis/config";
import { toast } from "sonner";

export default function AboutUs() {
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);
  const hasFetched = useRef(false);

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

  const aboutContent = contents?.[0];

  return (
    <div className="min-h-screen overflow-hidden bg-[#f4f0e7] text-[#181715]">
      <section className="relative min-h-[80vh] flex items-center px-6 sm:px-10 lg:px-16 py-24 lg:py-32">

        <div className="relative max-w-6xl mx-auto w-full">
          {loading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-4xl"
            >
              <div className="border-l-2 border-[#a92129]/30 pl-6 sm:pl-10">
                <div className="h-5 w-32 bg-[#181715]/10 rounded mb-5 animate-pulse" />
                <div className="space-y-3">
                  <div className="h-5 w-full bg-[#181715]/10 rounded animate-pulse" />
                  <div className="h-5 w-[92%] bg-[#181715]/10 rounded animate-pulse" />
                  <div className="h-5 w-[78%] bg-[#181715]/10 rounded animate-pulse" />
                </div>
              </div>
            </motion.div>
          ) : aboutContent ? (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <span className="w-12 h-px bg-[#a92129]" />
                <span className="text-xs tracking-[0.35em] uppercase text-[#a92129] font-semibold">
                  {aboutContent.title || "About Us"}
                </span>
              </div>
              <h1 className="font-serif text-6xl sm:text-7xl lg:text-9xl leading-[0.82] tracking-[-0.04em]">
                Our
                <br />
                <span className="text-[#a92129] italic">story.</span>
              </h1>
              <div className="mt-14 max-w-4xl">
                <div className="border-l-2 border-[#a92129] pl-6 sm:pl-10">
                  <p className="font-serif text-2xl sm:text-3xl lg:text-4xl leading-[1.35] text-[#181715]/80">
                    {aboutContent.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-4xl"
            >
              <div className="flex items-center gap-4 mb-8">
                <span className="w-12 h-px bg-[#a92129]" />
                <span className="text-xs tracking-[0.35em] uppercase text-[#a92129] font-semibold">
                  About Us
                </span>
              </div>
              <h1 className="font-serif text-6xl sm:text-7xl lg:text-9xl leading-[0.82] tracking-[-0.04em]">
                Our
                <br />
                <span className="text-[#a92129] italic">story.</span>
              </h1>
              <div className="mt-14">
                <div className="border-l-2 border-[#a92129] pl-6 sm:pl-10 py-2">
                  <p className="font-serif text-2xl sm:text-3xl lg:text-4xl leading-[1.35] text-[#181715]/45">
                    Our story is being written.
                  </p>
                  <p className="mt-4 text-sm sm:text-base tracking-wide text-[#181715]/35 max-w-2xl">
                    We are currently preparing our story and training
                    philosophy. Please check back soon to learn more about our
                    journey.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {!loading && aboutContent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-16 flex items-center gap-4"
            >
              <span className="w-8 h-px bg-[#b08a52]" />
              <span className="text-xs tracking-[0.25em] uppercase text-[#181715]/45">
                Our journey, our way
              </span>
            </motion.div>
          )}
        </div>
      </section>

      <section className="relative bg-[#181715] text-[#f4f0e7] px-6 sm:px-10 lg:px-16 py-24 lg:py-32 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto text-center"
        >
          <span className="text-xs tracking-[0.35em] uppercase text-[#b08a52]">
            The Way
          </span>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-8xl leading-[0.9] mt-6">
            Train the body.
            <br />
            <span className="italic text-[#b08a52]">Shape the character.</span>
          </h2>
        </motion.div>
      </section>
    </div>
  );
}
