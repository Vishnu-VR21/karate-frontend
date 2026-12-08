import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import config from "../../../utlis/config";
import { toast } from "sonner";

function GalleryImage({ image }) {
  const imageUrl = image
    ? image.startsWith("http")
      ? image
      : `${config.imgurl}${image}`
    : "";

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt="Gallery"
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

export default function Gallery() {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const hasFetched = useRef(false);

  const fetchGallery = async () => {
    try {
      setLoading(true);

      const response = await axios.get(`${config.baseurl}list_galleries/`);

      if (response.data?.status) {
        setGallery(response.data.data || []);
      } else {
        setGallery([]);
        toast.error(response.data?.message || "Failed to fetch gallery.");
      }
    } catch (error) {
      console.error("Error fetching galleries:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.detail ||
        "Failed to fetch galleries.";

      toast.error(backendMessage);
      setGallery([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (hasFetched.current) return;

    hasFetched.current = true;
    fetchGallery();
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
                Moments
              </span>
            </div>
            <h1 className="font-serif text-6xl sm:text-7xl lg:text-9xl leading-[0.82]">
              Our
              <br />
              <span className="text-[#a92129] italic">gallery.</span>
            </h1>
            <p className="mt-10 max-w-2xl text-lg sm:text-xl leading-8 text-[#181715]/60">
              A collection of moments, training sessions and memories from our
              martial arts journey.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-6 sm:px-10 lg:px-16 pb-28">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="animate-pulse">
                  <div className="aspect-4/3 bg-[#e9e2d5]" />
                  <div className="pt-5">
                    <div className="h-7 w-2/3 bg-[#181715]/10 rounded" />
                    <div className="mt-3 h-4 w-1/2 bg-[#181715]/10 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : gallery.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gallery.map((item, index) => (
                <motion.article
                  key={item.id || index}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.7, delay: index * 0.06 }}
                  className="group"
                >
                  <div className="aspect-4/3 overflow-hidden">
                    <GalleryImage image={item.image} />
                  </div>
                  <div className="flex justify-between items-start gap-5 pt-5">
                    <div>
                      <h2 className="font-serif text-2xl sm:text-3xl">
                        {item.title || "Gallery"}
                      </h2>
                      <p className="mt-2 text-sm text-[#181715]/50 leading-6">
                        {item.description || ""}
                      </p>
                    </div>
                    <span className="text-xs text-[#a92129] font-semibold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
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
                写
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl mt-6">
                Gallery coming soon.
              </h2>
              <p className="mt-4 max-w-md text-sm sm:text-base leading-7 text-[#181715]/50">
                Our gallery is currently being prepared. Please check back soon
                to explore moments from our martial arts journey.
              </p>
              <div className="mt-7 w-12 h-px bg-[#a92129]" />
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
