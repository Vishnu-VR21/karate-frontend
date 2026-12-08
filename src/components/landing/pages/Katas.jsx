import { FaArrowRight } from "react-icons/fa";
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import config from "../../../utlis/config";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

function KataImage({ image, name }) {
  if (image) {
    return (
      <img
        src={image ? `${config.imgurl}${image}` : ""}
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

export default function Katas() {
  const [katas, setKatas] = useState([]);
  const [loading, setLoading] = useState(true);
  const hasFetched = useRef(false);
  const navigate = useNavigate();

  const fetchKatas = async () => {
    try {
      setLoading(true);

      const response = await axios.get(`${config.baseurl}list_katas/`);

      if (response.data?.status) {
        setKatas(response.data.data || []);
      } else {
        setKatas([]);
        toast.error(response.data?.message || "Failed to fetch katas.");
      }
    } catch (error) {
      console.error("Error fetching katas:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.detail ||
        "Failed to fetch katas.";

      toast.error(backendMessage);
      setKatas([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (hasFetched.current) return;

    hasFetched.current = true;
    fetchKatas();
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
                Our Practice
              </span>
            </div>
            <h1 className="font-serif text-6xl sm:text-7xl lg:text-9xl leading-[0.82]">
              The art of
              <br />
              <span className="text-[#a92129] italic">kata.</span>
            </h1>
            <p className="mt-10 max-w-2xl text-lg sm:text-xl leading-8 text-[#181715]/60">
              Explore the forms and movements that form an important part of our
              karate practice.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-6 sm:px-10 lg:px-16 pb-28">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="bg-[#e9e2d5] overflow-hidden animate-pulse"
                >
                  <div className="aspect-4/3 bg-[#181715]/5" />
                  <div className="p-7 sm:p-8">
                    <div className="h-8 w-3/4 bg-[#181715]/10 rounded" />
                    <div className="mt-7 h-3 w-24 bg-[#181715]/10 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : katas.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {katas.map((kata, index) => (
                <motion.article
                  key={kata.id || index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.7, delay: index * 0.08 }}
                  className="group bg-[#e9e2d5] overflow-hidden"
                >
                  <div className="aspect-4/3 overflow-hidden">
                    <KataImage image={kata.image} name={kata.name || "Kata"} />
                  </div>
                  <div className="p-7 sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <h2 className="font-serif text-3xl">
                        {kata.name || "Kata"}
                      </h2>
                      <span className="text-xs text-[#181715]/30">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div
                      onClick={() => navigate("/contact_us")}
                      className="mt-7 flex items-center gap-3 text-xs tracking-[0.18em] uppercase font-semibold cursor-pointer"
                    >
                      Learn More
                      <FaArrowRight className="text-[#a92129] text-[10px] transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="min-h-105 flex flex-col items-center justify-center text-center bg-[#e9e2d5]/50 px-6"
            >
              <span className="font-serif text-7xl sm:text-8xl text-[#a92129]/50">
                型
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl mt-6">
                Katas coming soon.
              </h2>
              <p className="mt-4 max-w-md text-sm sm:text-base leading-7 text-[#181715]/50">
                Our kata collection is currently being prepared. Please check
                back soon to explore our forms and movements.
              </p>
              <div className="mt-7 w-12 h-px bg-[#a92129]" />
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
