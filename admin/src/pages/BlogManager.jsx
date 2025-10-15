import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { backendurl } from '../config/constants';
import { Plus, Loader2, Pencil, Trash2, ExternalLink } from 'lucide-react';

const initialForm = {
  title: '',
  excerpt: '',
  image: '',
  link: '',
  category: 'Real Estate',
  published: true,
};

const BlogManager = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

  const authHeaders = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${backendurl}/api/blogs`);
      if (res.data.success) setBlogs(res.data.blogs);
      else toast.error(res.data.message || 'Failed to load blogs');
    } catch (err) {
      console.error(err);
      toast.error('Error loading blogs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBlogs(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form };
      let res;
      if (editingId) {
        res = await axios.put(`${backendurl}/api/blogs/${editingId}`, payload, authHeaders);
      } else {
        res = await axios.post(`${backendurl}/api/blogs`, payload, authHeaders);
      }
      if (res.data.success) {
        toast.success(editingId ? 'Blog updated' : 'Blog created');
        setForm(initialForm);
        setEditingId(null);
        fetchBlogs();
      } else toast.error(res.data.message || 'Failed to save');
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || err.message || 'Error saving blog';
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (blog) => {
    setEditingId(blog._id);
    setForm({
      title: blog.title,
      excerpt: blog.excerpt,
      image: blog.image,
      link: blog.link,
      category: blog.category || 'Real Estate',
      published: blog.published,
    });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this blog?')) return;
    try {
      const res = await axios.delete(`${backendurl}/api/blogs/${id}`, authHeaders);
      if (res.data.success) {
        toast.success('Deleted');
        setBlogs(prev => prev.filter(b => b._id !== id));
      } else toast.error(res.data.message || 'Failed to delete');
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || err.message || 'Error deleting';
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen pt-32 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Blogs</h1>
            <button
              onClick={() => { setEditingId(null); setForm(initialForm); }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Plus className="w-4 h-4" /> New Blog
            </button>
          </div>

          <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
            {loading ? (
              <div className="p-8 text-center text-gray-500">
                <Loader2 className="w-6 h-6 animate-spin inline-block mr-2" /> Loading blogs...
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Published</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {blogs.map((b) => (
                    <tr key={b._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{b.title}</div>
                        <div className="text-sm text-gray-500 line-clamp-1">{b.excerpt}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">{b.category || 'Real Estate'}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 text-xs rounded-full ${b.published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                          {b.published ? 'Yes' : 'No'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex items-center gap-2">
                          <a href={b.link} target="_blank" rel="noreferrer" className="px-2 py-1 text-blue-600 hover:text-blue-800">
                            <ExternalLink className="w-4 h-4" />
                          </a>
                          <button onClick={() => handleEdit(b)} className="px-2 py-1 text-gray-700 hover:text-blue-600">
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDelete(b._id)} className="px-2 py-1 text-red-600 hover:text-red-700">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div>
          <div className="bg-white rounded-lg border shadow-sm p-6 sticky top-28">
            <h2 className="text-xl font-semibold mb-4">{editingId ? 'Edit Blog' : 'Create Blog'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input className="w-full border rounded-lg px-3 py-2" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
              <textarea className="w-full border rounded-lg px-3 py-2" rows="3" placeholder="Excerpt" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} required />
              <input className="w-full border rounded-lg px-3 py-2" placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} required />
              <input className="w-full border rounded-lg px-3 py-2" placeholder="Original Article Link" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} required />
              <div className="grid grid-cols-2 gap-3">
                <input className="border rounded-lg px-3 py-2" placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
              </div>
              <label className="inline-flex items-center gap-2 select-none">
                <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} />
                <span>Published</span>
              </label>
              <button type="submit" disabled={saving} className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                {saving && <Loader2 className="w-4 h-4 animate-spin" />} {editingId ? 'Update' : 'Create'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogManager;


