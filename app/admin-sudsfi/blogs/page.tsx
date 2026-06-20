'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { FileEdit, Trash2, Plus, Globe, FileDown, ChevronDown } from 'lucide-react';

export default function AdminBlogList() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchBlogs = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/admin/blogs');
      const data = await res.json();
      if (data.success) {
        setBlogs(data.blogs);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      await fetch(`/api/admin/blogs/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      fetchBlogs();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const deleteBlog = async (id: string) => {
    if (!confirm('Are you sure you want to delete this post?')) return;
    try {
      await fetch(`/api/admin/blogs/${id}`, { method: 'DELETE' });
      fetchBlogs();
    } catch (err) {
      alert('Failed to delete post');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold font-sniglet text-brand-navy">Blog Posts</h1>
        <Link
          href="/admin-sudsfi/blogs/new"
          className="flex items-center gap-2 bg-brand-orange text-white px-4 py-2 rounded-xl font-inter font-semibold hover:bg-[#E55A00] transition"
        >
          <Plus className="w-4 h-4" />
          Create New Post
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-gray-500 font-inter">Loading posts...</div>
        ) : blogs.length === 0 ? (
          <div className="p-8 text-center text-gray-500 font-inter">No blog posts found. Create one!</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm font-inter">
              <thead className="bg-gray-50 text-gray-500 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 font-semibold">Title & Course</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {blogs.map((blog) => (
                  <tr key={blog._id} className="hover:bg-gray-50/50 transition">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-brand-navy mb-1">{blog.title}</div>
                      <div className="text-xs text-brand-orange bg-brand-orange/10 inline-block px-2 py-0.5 rounded-md font-semibold">
                        {blog.courseCategory}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="relative inline-block select-none">
                        <select
                          value={blog.status}
                          onChange={(e) => updateStatus(blog._id, e.target.value)}
                          className={`appearance-none cursor-pointer pl-3 pr-8 py-1.5 rounded-full text-xs font-bold transition-colors border focus:outline-none focus:ring-2 focus:ring-brand-orange/40 ${
                            blog.status === 'Published'
                              ? 'bg-brand-green/10 text-brand-green border-brand-green/20 hover:bg-brand-green/20'
                              : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
                          }`}
                        >
                          <option value="Draft">DRAFT</option>
                          <option value="Published">PUBLISHED</option>
                        </select>
                        <span className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-current">
                          <ChevronDown className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {new Date(blog.publishDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/admin-sudsfi/blogs/${blog._id}`}
                          className="p-2 text-brand-navy hover:bg-brand-navy/10 rounded-lg transition"
                          title="Edit"
                        >
                          <FileEdit className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => deleteBlog(blog._id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
