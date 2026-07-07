import { prisma } from "@/app/lib/prisma";
import { motion } from "framer-motion";
import { Link2, Eye, TrendingUp, Clock } from "lucide-react";

export default async function DashboardPage() {
  const stats = await prisma.$transaction([
    prisma.inviteLink.count(),
    prisma.inviteLink.count({ where: { isPublished: true } }),
    prisma.inviteLink.aggregate({
      _sum: { clickCount: true },
    }),
    prisma.inviteLink.findMany({
      take: 5,
      orderBy: { updatedAt: "desc" },
      select: {
        id: true,
        title: true,
        clickCount: true,
        updatedAt: true,
      },
    }),
  ]);

  const [totalLinks, publishedLinks, totalClicks, recentLinks] = stats;

  const statCards = [
    {
      title: "Total Links",
      value: totalLinks,
      icon: Link2,
      color: "from-blue-500 to-cyan-400",
    },
    {
      title: "Published",
      value: publishedLinks,
      icon: Eye,
      color: "from-green-500 to-emerald-400",
    },
    {
      title: "Total Clicks",
      value: totalClicks._sum.clickCount || 0,
      icon: TrendingUp,
      color: "from-purple-500 to-pink-400",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, here is your overview
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-2xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">{stat.title}</p>
                <p className="text-3xl font-bold text-foreground mt-2">
                  {stat.value.toLocaleString()}
                </p>
              </div>
              <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon className="w-7 h-7 text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glass rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-foreground">Recent Links</h2>
          <a
            href="/admin/links"
            className="text-primary hover:text-primary/80 text-sm font-medium"
          >
            View all
          </a>
        </div>
        
        <div className="space-y-4">
          {recentLinks.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No links found
            </p>
          ) : (
            recentLinks.map((link) => (
              <motion.div
                key={link.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
              >
                <div>
                  <p className="font-medium text-foreground">{link.title}</p>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {link.clickCount} clicks
                    </span>
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {new Date(link.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <a
                  href={`/admin/links/edit/${link.id}`}
                  className="text-primary hover:text-primary/80 text-sm font-medium"
                >
                  Edit
                </a>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
