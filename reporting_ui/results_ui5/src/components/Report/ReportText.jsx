import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const ReportText = ({ content }) => {
  if (!content) return null;

  return (
    <div className="prose prose-lg max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ node, ...props }) => (
            <h1 className="text-4xl text-[#1F2933] font-medium tracking-tight mb-6 mt-8 first:mt-0" {...props} />
          ),
          h2: ({ node, ...props }) => (
            <h2 className="text-3xl text-[#1F2933] font-medium mb-4 mt-8" {...props} />
          ),
          h3: ({ node, ...props }) => (
            <h3 className="text-2xl text-[#1F2933] font-medium mb-3 mt-6" {...props} />
          ),
          h4: ({ node, ...props }) => (
            <h4 className="text-xl text-[#1F2933] font-medium mb-2 mt-4" {...props} />
          ),
          p: ({ node, ...props }) => (
            <p className="text-base text-[#6B7280] leading-relaxed mb-4" {...props} />
          ),
          ul: ({ node, ...props }) => (
            <ul className="list-disc list-inside text-base text-[#6B7280] mb-4 space-y-2" {...props} />
          ),
          ol: ({ node, ...props }) => (
            <ol className="list-decimal list-inside text-base text-[#6B7280] mb-4 space-y-2" {...props} />
          ),
          li: ({ node, ...props }) => (
            <li className="text-base text-[#6B7280] leading-relaxed" {...props} />
          ),
          strong: ({ node, ...props }) => (
            <strong className="font-medium text-[#1F2933]" {...props} />
          ),
          table: ({ node, ...props }) => (
            <div className="overflow-x-auto my-6">
              <table className="min-w-full border-collapse border border-[#E5E7EB]" {...props} />
            </div>
          ),
          thead: ({ node, ...props }) => (
            <thead className="bg-[#F9FAFB]" {...props} />
          ),
          th: ({ node, ...props }) => (
            <th className="border border-[#E5E7EB] px-4 py-3 text-left text-sm font-medium text-[#1F2933]" {...props} />
          ),
          td: ({ node, ...props }) => (
            <td className="border border-[#E5E7EB] px-4 py-3 text-sm text-[#6B7280]" {...props} />
          ),
          blockquote: ({ node, ...props }) => (
            <blockquote className="border-l-4 border-[#F24A1D] pl-4 italic text-[#6B7280] my-4" {...props} />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default ReportText;

