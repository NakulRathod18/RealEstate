import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { Backendurl } from '../App';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Calendar, ExternalLink, Loader, Filter } from 'lucide-react';
import { toast } from 'react-toastify';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25 } }
};

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${Backendurl}/api/blogs`);
        if (res.data.success) setBlogs(res.data.blogs);
        else toast.error(res.data.message || 'Failed to load blogs');
      } catch (err) {
        console.error(err);
        toast.error('Error loading blogs');
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const categories = useMemo(() => {
    const set = new Set(['All']);
    blogs.forEach(b => set.add(b.category || 'Real Estate'));
    return Array.from(set);
  }, [blogs]);

  const filtered = useMemo(() => {
    return blogs.filter(b => {
      const matchesCategory = category === 'All' || (b.category || 'Real Estate') === category;
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch = !q || b.title.toLowerCase().includes(q) || b.excerpt.toLowerCase().includes(q) || (b.tags || []).some(t => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [blogs, searchTerm, category]);

  return (
    <section className="py-32 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Latest Blogs</h1>
          <p className="text-gray-600">Curated real estate insights from around the web</p>
        </div>

        <div className="mb-10 flex flex-col lg:flex-row gap-4 items-center justify-between">
          <div className="relative w-full max-w-md">
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search blogs, tags, topics..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-gray-200 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 bg-white/80"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>

          <div className="flex items-center gap-3">
            <Filter className="w-4 h-4 text-gray-500" />
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${category === c ? 'bg-blue-600 text-white' : 'bg-white border text-gray-700 hover:bg-blue-50'}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="py-24 text-center text-gray-500"><Loader className="w-6 h-6 inline mr-2 animate-spin" /> Loading blogs...</div>
        ) : (
          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" variants={containerVariants} initial="hidden" animate="visible">
            <AnimatePresence>
              {filtered.map((post) => (
                <motion.div key={post._id} variants={cardVariants} className="bg-white rounded-2xl border hover:shadow-xl transition overflow-hidden">
                  <div className="relative">
                    <img src={post.image} alt={post.title} className="w-full h-56 object-cover" />
                    <span className="absolute top-4 left-4 px-3 py-1 bg-blue-600 text-white rounded-full text-xs">{post.category || 'Real Estate'}</span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                      <div className="flex items-center"><Calendar className="w-3 h-3 mr-2 text-blue-500" />{new Date(post.publishedAt).toLocaleDateString()}</div>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{post.title}</h3>
                    <p className="text-gray-600 text-sm line-clamp-3 mb-4">{post.excerpt}</p>
                    <a href={post.link} target="_blank" rel="noreferrer" className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium">
                      Read full article <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Blogs;


