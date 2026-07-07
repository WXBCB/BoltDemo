"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Eye } from "lucide-react";
import Image from "next/image";

interface LinkCardProps {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
  cover: string | null;
  clickCount: number;
}

export default function LinkCard({
  id,
  title,
  description,
  url,
  category,
  cover,
  clickCount,
}: LinkCardProps) {
  const handleClick = async () => {
    try {
      await fetch(`/api/click/${id}`, {
        method: "POST",
        keepalive: true,
      });
    } catch {
    }
    
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.3 }}
      onClick={handleClick}
      className="group glass rounded-2xl overflow-hidden shadow-lg card-hover cursor-pointer"
    >
      <div className="relative h-48 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800">
        {cover ? (
          <Image
            src={cover}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            priority={false}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/20 dark:bg-black/20 rounded-2xl flex items-center justify-center">
              <ArrowUpRight className="w-8 h-8 text-white/80" />
            </div>
          </div>
        )}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-black/60 dark:bg-black/80 backdrop-blur-sm text-white text-xs font-medium rounded-full">
            {category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {description}
        </p>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-muted-foreground text-xs">
            <Eye className="w-4 h-4" />
            {clickCount.toLocaleString()} clicks
          </span>
          <div className="flex items-center gap-1 text-primary text-sm font-medium group-hover:translate-x-1 transition-transform">
            Visit
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
