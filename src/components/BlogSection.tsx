import { Heart, MessageCircle } from "lucide-react";

const posts = [
  {
    author: "Arjun Mehta",
    date: "Feb 20, 2025",
    caption: "Just wrapped up an amazing session on React Server Components! The future of web development is here. 🚀",
    likes: 42,
    comments: 8,
  },
  {
    author: "Priya Sharma",
    date: "Feb 15, 2025",
    caption: "Our team won 2nd place at HackFest 2025! Big shoutout to the Arena crew for the incredible support. 🏆",
    likes: 78,
    comments: 15,
  },
  {
    author: "Rahul Dev",
    date: "Feb 10, 2025",
    caption: "Exploring the intersection of AI and mobile apps — here's a sneak peek at our latest project using on-device ML. 🤖",
    likes: 56,
    comments: 12,
  },
];

const BlogSection = () => {
  return (
    <section id="blog" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Blog</span>
          </h2>
          <p className="text-muted-foreground">Latest updates from our community.</p>
        </div>

        <div className="max-w-lg mx-auto space-y-6">
          {posts.map((post, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden hover:shadow-glow transition-all duration-300">
              {/* Post header */}
              <div className="flex items-center gap-3 p-4 pb-0">
                <div className="h-10 w-10 rounded-full gradient-bg flex items-center justify-center text-primary-foreground font-bold text-sm">
                  {post.author.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-card-foreground">{post.author}</p>
                  <p className="text-xs text-muted-foreground">{post.date}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <p className="text-sm text-card-foreground leading-relaxed">{post.caption}</p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-6 px-4 pb-4 text-muted-foreground">
                <button className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors">
                  <Heart className="h-4 w-4" /> {post.likes}
                </button>
                <button className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors">
                  <MessageCircle className="h-4 w-4" /> {post.comments}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
