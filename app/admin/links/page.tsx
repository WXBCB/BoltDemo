import { prisma } from "@/app/lib/prisma";
import { motion } from "framer-motion";
import { Eye, EyeOff, Edit, Trash2, ArrowUp, ArrowDown } from "lucide-react";

export default async function LinksPage() {
  const links = await prisma.inviteLink.findMany({
    orderBy: { sortOrder: "asc" },
  });

  const categories = await prisma.inviteLink.findMany({
    distinct: ["category"],
    select: { category: true },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Invite Links</h1>
          <p className="text-muted-foreground mt-1">
            Manage all your invite links
          </p>
        </div>
        <a
          href="/admin/links/new"
          className="px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-xl transition-all"
        >
          Add New Link
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <div
            key={cat.category}
            className="glass rounded-xl p-4 flex items-center justify-between"
          >
            <span className="font-medium text-foreground">{cat.category}</span>
            <span className="text-muted-foreground">
              {links.filter((l) => l.category === cat.category).length} links
            </span>
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">
                  Title
                </th>
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">
                  Category
                </th>
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">
                  Clicks
                </th>
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">
                  Status
                </th>
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {links.map((link, index) => (
                <motion.tr
                  key={link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-border/30 hover:bg-secondary/30 transition-colors"
                >
                  <td className="py-4 px-6">
                    <p className="font-medium text-foreground">{link.title}</p>
                    <p className="text-sm text-muted-foreground truncate max-w-xs">
                      {link.description}
                    </p>
                  </td>
                  <td className="py-4 px-6">
                    <span className="px-3 py-1 bg-secondary rounded-full text-sm text-foreground">
                      {link.category}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-muted-foreground">
                    {link.clickCount}
                  </td>
                  <td className="py-4 px-6">
                    {link.isPublished ? (
                      <span className="flex items-center gap-2 text-green-600 dark:text-green-400">
                        <Eye className="w-4 h-4" />
                        <span className="text-sm">Published</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-2 text-muted-foreground">
                        <EyeOff className="w-4 h-4" />
                        <span className="text-sm">Draft</span>
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <a
                        href={`/admin/links/edit/${link.id}`}
                        className="p-2 rounded-lg hover:bg-secondary/50 transition-colors"
                      >
                        <Edit className="w-4 h-4 text-muted-foreground" />
                      </a>
                      <form
                        action={`/api/links/${link.id}`}
                        method="POST"
                        className="inline"
                      >
                        <input
                          type="hidden"
                          name="_method"
                          value="DELETE"
                        />
                        <button
                          type="submit"
                          className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      </form>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
