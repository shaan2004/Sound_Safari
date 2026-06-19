'use client';

import React, { useEffect, useState } from 'react';
import BlogEditor from '@/components/admin/BlogEditor';

export default function EditBlogPage({ params }: { params: { id: string } }) {
  const [initialData, setInitialData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(`/api/admin/blogs/${params.id}`);
        const data = await res.json();
        if (data.success) {
          setInitialData(data.blog);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBlog();
  }, [params.id]);

  if (isLoading) {
    return <div className="p-8 text-center text-gray-500 font-inter">Loading editor...</div>;
  }

  if (!initialData) {
    return <div className="p-8 text-center text-red-500 font-inter">Blog not found</div>;
  }

  return (
    <div className="max-w-5xl mx-auto">
      <BlogEditor isEdit={true} initialData={initialData} />
    </div>
  );
}
