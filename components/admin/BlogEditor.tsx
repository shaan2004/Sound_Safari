'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Upload, X, Bold, Italic, List, Heading2 } from 'lucide-react';

interface BlogEditorProps {
  initialData?: any;
  isEdit?: boolean;
}

export default function BlogEditor({ initialData, isEdit }: BlogEditorProps) {
  const router = useRouter();
  const editorRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    metaDescription: initialData?.metaDescription || '',
    courseCategory: initialData?.courseCategory || 'phonics-reading',
    status: initialData?.status || 'Draft',
    featuredImage: initialData?.featuredImage || '',
  });

  const [content, setContent] = useState(initialData?.content || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 1024 * 1024) {
      setError('Image must be less than 1MB');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData({ ...formData, featuredImage: reader.result as string });
      setError('');
    };
    reader.readAsDataURL(file);
  };

  const handleFormat = (command: string) => {
    document.execCommand(command, false);
    if (editorRef.current) {
      editorRef.current.focus();
    }
  };

  const generateSlug = (title: string) => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const finalContent = editorRef.current?.innerHTML || content;
    const finalSlug = initialData?.slug || generateSlug(formData.title);

    // Auto-fill hidden schema fields to keep it simple for the user
    const payload = { 
      ...formData, 
      slug: finalSlug,
      metaTitle: formData.title,
      h1: formData.title,
      intro: formData.metaDescription,
      searchIntent: 'informational',
      readTime: Math.max(1, Math.ceil(finalContent.split(' ').length / 200)),
      ctaText: 'Book Free Trial',
      ctaLink: '/contact',
      content: finalContent 
    };

    try {
      const url = isEdit ? `/api/admin/blogs/${initialData._id}` : '/api/admin/blogs';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok) {
        router.push('/admin-sudsfi/blogs');
        router.refresh();
      } else {
        setError(data.error || 'Failed to save blog');
      }
    } catch (err) {
      setError('An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 pb-20">
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-gray-100 sticky top-0 z-20">
        <h1 className="text-xl font-bold font-sniglet text-brand-navy">
          {isEdit ? 'Edit Blog Post' : 'Create New Blog Post'}
        </h1>
        <div className="flex items-center gap-4">
          {error && <span className="text-red-500 text-sm font-inter">{error}</span>}
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-brand-navy text-white px-6 py-2 rounded-xl font-inter font-semibold hover:bg-brand-navy/90 transition disabled:opacity-50"
          >
            {isSubmitting ? 'Saving...' : 'Publish Post'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-brand-navy font-inter mb-1">Title</label>
              <input type="text" name="title" required value={formData.title} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-orange" placeholder="e.g. 5 Fun Ways to Teach Phonics at Home" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-navy font-inter mb-1">SEO Summary / Meta Description</label>
              <textarea name="metaDescription" required value={formData.metaDescription} onChange={handleChange} rows={3} className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-orange" placeholder="Write a concise SEO summary for browser snippets. Recommended under 160 characters." />
              <p className="text-xs text-gray-500 mt-1 font-inter">This text will also automatically be used as the introduction paragraph for the article.</p>
            </div>
          </div>

          {/* WYSIWYG Editor */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-gray-50 p-2 border-b border-gray-100 flex gap-2">
              <button type="button" onClick={() => handleFormat('bold')} className="p-2 hover:bg-gray-200 rounded text-gray-700"><Bold className="w-4 h-4" /></button>
              <button type="button" onClick={() => handleFormat('italic')} className="p-2 hover:bg-gray-200 rounded text-gray-700"><Italic className="w-4 h-4" /></button>
              <button type="button" onClick={() => handleFormat('insertUnorderedList')} className="p-2 hover:bg-gray-200 rounded text-gray-700"><List className="w-4 h-4" /></button>
              <button type="button" onClick={() => handleFormat('formatBlock')} onMouseDown={(e) => { e.preventDefault(); document.execCommand('formatBlock', false, 'H2'); }} className="p-2 hover:bg-gray-200 rounded text-gray-700"><Heading2 className="w-4 h-4" /></button>
            </div>
            <div
              ref={editorRef}
              className="p-6 min-h-[400px] font-inter focus:outline-none prose max-w-none"
              contentEditable
              dangerouslySetInnerHTML={{ __html: content }}
              onInput={(e) => setContent(e.currentTarget.innerHTML)}
            />
          </div>
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-6">
          {/* Featured Image */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <label className="block text-sm font-semibold text-brand-navy font-inter mb-3">Featured Image</label>
            {formData.featuredImage ? (
              <div className="relative rounded-xl overflow-hidden border border-gray-200 aspect-video">
                <Image src={formData.featuredImage} alt="Featured" fill className="object-cover" />
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, featuredImage: '' })}
                  className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full hover:bg-black/70"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:bg-gray-50 transition">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-6 h-6 text-gray-400 mb-2" />
                  <p className="text-xs text-gray-500 font-inter text-center">Choose Image File<br/>Supported: JPG, PNG, WEBP.<br/>File size must be strictly below 1MB.</p>
                </div>
                <input type="file" className="hidden" accept="image/jpeg, image/png, image/webp" onChange={handleImageUpload} />
              </label>
            )}
          </div>

          {/* Status & Category */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-brand-navy font-inter mb-1">Publishing Status</label>
              <select name="status" value={formData.status} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-orange font-inter">
                <option value="Draft">Draft (Hidden from readers)</option>
                <option value="Published">Published</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-navy font-inter mb-1">Course Category</label>
              <select name="courseCategory" value={formData.courseCategory} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-orange font-inter">
                <option value="phonics-reading">Phonics Foundation</option>
                <option value="spelling-rules">Spelling Rules</option>
                <option value="public-speaking">Public Speaking</option>
                <option value="all-in-one-crash-course">All-in-One Crash Course</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
