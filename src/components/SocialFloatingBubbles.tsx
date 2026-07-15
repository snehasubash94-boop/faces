"use client";

import { motion } from "motion/react";

export default function SocialFloatingBubbles() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 items-end pointer-events-none">
      {/* Instagram Bubble */}
      <motion.a
        href="https://www.instagram.com/nyz.crypt?igsh=MTN6Ym9tMGYxYW10ag=="
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="pointer-events-auto w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-[0_8px_30px_rgb(221,42,123,0.3)] hover:shadow-[0_8px_40px_rgb(221,42,123,0.5)] border border-white/20 transition-all duration-300"
        aria-label="Contact us on Instagram"
      >
        <svg className="w-6 h-6 md:w-7 md:h-7 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      </motion.a>

      {/* WhatsApp Bubble */}
      <motion.a
        href="https://wa.me/919995175417"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="pointer-events-auto w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.3)] hover:shadow-[0_8px_40px_rgba(37,211,102,0.5)] border border-white/20 transition-all duration-300"
        aria-label="Contact us on WhatsApp"
      >
        <svg className="w-6.5 h-6.5 md:w-7.5 md:h-7.5 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.66.986 3.278 1.498 4.795 1.499 5.429 0 9.847-4.385 9.85-9.778.001-2.614-1.015-5.07-2.859-6.918C16.59 2.11 14.135.093 11.516.093c-5.437 0-9.86 4.386-9.863 9.778-.002 2.012.52 3.979 1.512 5.702l-.993 3.624 3.738-.979a9.78 9.78 0 004.147.936zm8.41-5.728c-.294-.147-1.743-.86-2.012-.958-.269-.098-.465-.147-.66.147-.196.294-.759.958-.931 1.154-.171.196-.343.22-.637.073-.294-.147-1.243-.458-2.37-1.464-.877-.783-1.47-1.75-1.642-2.044-.171-.294-.018-.453.129-.6l.391-.453c.13-.157.174-.269.26-.45.086-.18.043-.342-.021-.49-.064-.147-.565-1.36-.775-1.865-.203-.489-.413-.423-.565-.431-.147-.008-.314-.009-.481-.009-.168 0-.441.063-.671.314-.23.252-.877.857-.877 2.093s.9 2.43 1.026 2.6c.126.17 1.77 2.704 4.29 3.793.599.259 1.067.414 1.431.53.602.19 1.15.163 1.583.099.483-.072 1.743-.711 1.99-1.398.247-.687.247-1.275.172-1.398-.075-.124-.269-.196-.563-.343z" />
        </svg>
      </motion.a>
    </div>
  );
}
