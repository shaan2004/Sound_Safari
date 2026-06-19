'use client';

import React from 'react';
import BlogEditor from '@/components/admin/BlogEditor';

export default function NewBlogPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <BlogEditor isEdit={false} />
    </div>
  );
}
