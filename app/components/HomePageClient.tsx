"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight } from "lucide-react";
import Header from "./Header";
import LinkCard from "./LinkCard";
import CategoryFilter from "./CategoryFilter";

export interface InviteLink {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
  cover: string | null;
  clickCount: number;
  isPublished: boolean;
}

interface HomePageClientProps {
  links: InviteLink[];
}

export default function HomePageClient({ links }: HomePageClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const categories = useMemo(() => {
    const cats = new Set<string>();
    links.forEach((link) => cats.add(link.category));
    return Array.from(cats);
  }, [links]);

  const filteredLinks = useMemo(() => {
    return links.filter((link) => {
      if (!link.isPublished) return false;
      
      const matchesSearch =
        link.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        link.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory =
        !selectedCategory || link.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [links, searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Header onSearch={setSearchQuery} searchQuery={searchQuery} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Premium Invite Collection</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Discover Exclusive
            <br />
            <span className="text-gradient">Invite Links</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Access premium AI tools, VPN services, software, and more through
            exclusive invitation links. Join the waitlist or get instant access
            today.
          </p>
        </motion.section>

        <section className="mb-12">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </section>

        {filteredLinks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredLinks.map((link) => (
              <LinkCard key={link.id} {...link} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 mx-auto mb-6 bg-secondary rounded-full flex items-center justify-center">
              <ArrowUpRight className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              No links found
            </h3>
            <p className="text-muted-foreground">
              {searchQuery || selectedCategory
                ? "Try adjusting your search or filter"
                : "No links have been published yet"}
            </p>
          </motion.div>
        )}

        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-center text-muted-foreground text-sm"
        >
          <p>
            © 2026 Invite Links. All rights reserved.
          </p>
        </motion.footer>
      </main>
    </div>
  );
}
