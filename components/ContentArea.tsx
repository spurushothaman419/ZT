import React, { useEffect, useState, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { Chapter, Lab } from '../types';
import { generateChapterContent } from '../services/geminiService';
import { Button } from './Button';
import { BookOpen, Play, RefreshCw, ExternalLink, Copy, Check, ShieldCheck } from 'lucide-react';

interface ContentAreaProps {
  activeItem: Chapter | Lab;
}

export const ContentArea: React.FC<ContentAreaProps> = ({ activeItem }) => {
  const [content, setContent] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Cache content to avoid re-fetching on every render, rudimentary caching
  const cache = useRef<Record<string, string>>({});

  const fetchContent = async (force = false) => {
    if (!force && cache.current[activeItem.id]) {
      setContent(cache.current[activeItem.id]);
      return;
    }

    setLoading(true);
    try {
      const type = activeItem.type === 'lab' ? 'lab' : 'summary';
      const generated = await generateChapterContent(activeItem.title, type);
      cache.current[activeItem.id] = generated;
      setContent(generated);
    } catch (e) {
      setContent("Failed to load content.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContent();
  }, [activeItem]);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-12 min-h-screen">
      <header className="mb-8 pb-6 border-b border-cyber-700">
        <div className="flex items-center space-x-3 text-cyber-accent mb-2">
          {activeItem.type === 'lab' ? <Play size={20} /> : <BookOpen size={20} />}
          <span className="text-sm font-mono uppercase tracking-widest">
            {activeItem.type === 'lab' ? 'Interactive Laboratory' : 'Course Material'}
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
          {activeItem.title}
        </h1>
        
        <div className="flex flex-wrap gap-4">
          <Button 
            variant="primary" 
            onClick={() => fetchContent(true)} 
            isLoading={loading}
            icon={<RefreshCw size={16} />}
          >
            {loading ? 'Generating AI Guide...' : 'Regenerate Content'}
          </Button>
          
          <Button 
            variant="secondary" 
            onClick={handleCopy}
            icon={copied ? <Check size={16} /> : <Copy size={16} />}
          >
            {copied ? 'Copied' : 'Copy to Clipboard'}
          </Button>
        </div>
      </header>

      <main className="prose prose-invert prose-cyber max-w-none">
        {loading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-4 bg-cyber-700 rounded w-3/4"></div>
            <div className="h-4 bg-cyber-700 rounded w-1/2"></div>
            <div className="h-4 bg-cyber-700 rounded w-5/6"></div>
            <div className="h-32 bg-cyber-800 rounded border border-cyber-700 mt-8"></div>
          </div>
        ) : (
          <div className="markdown-body">
             <ReactMarkdown
              components={{
                h2: ({node, ...props}) => <h2 className="text-2xl font-bold text-cyber-100 mt-8 mb-4 border-l-4 border-cyber-accent pl-4" {...props} />,
                h3: ({node, ...props}) => <h3 className="text-xl font-semibold text-cyber-200 mt-6 mb-3" {...props} />,
                ul: ({node, ...props}) => <ul className="list-disc pl-6 space-y-2 text-cyber-300" {...props} />,
                ol: ({node, ...props}) => <ol className="list-decimal pl-6 space-y-2 text-cyber-300" {...props} />,
                li: ({node, ...props}) => <li className="pl-2" {...props} />,
                code: ({node, className, children, ...props}: any) => {
                  const match = /language-(\w+)/.exec(className || '')
                  return !className?.includes('language-') ? (
                    <code className="bg-cyber-800 text-cyber-accent px-1.5 py-0.5 rounded font-mono text-sm" {...props}>
                      {children}
                    </code>
                  ) : (
                    <div className="relative group mt-4 mb-4">
                      <div className="absolute top-2 right-2 px-2 py-1 text-xs text-cyber-500 bg-cyber-900 rounded border border-cyber-700 uppercase">
                        {match ? match[1] : 'code'}
                      </div>
                      <pre className="bg-cyber-900 border border-cyber-700 p-4 rounded-lg overflow-x-auto text-sm font-mono text-cyber-300">
                        {children}
                      </pre>
                    </div>
                  )
                },
                blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-cyber-500 pl-4 italic text-cyber-400 my-4" {...props} />,
                p: ({node, ...props}) => <p className="text-cyber-300 leading-relaxed mb-4" {...props} />,
                a: ({node, ...props}) => <a className="text-cyber-accent hover:text-white underline underline-offset-4" target="_blank" rel="noopener noreferrer" {...props} />
              }}
             >
               {content}
             </ReactMarkdown>
          </div>
        )}
      </main>

      {activeItem.type === 'lab' && !loading && (
        <div className="mt-12 p-6 bg-cyber-900 border border-cyber-danger/30 rounded-lg">
          <h3 className="text-lg font-bold text-cyber-danger mb-2 flex items-center">
            <ShieldCheck className="mr-2" size={20} />
            Safety Warning
          </h3>
          <p className="text-cyber-400 text-sm">
            This is a simulation/guide. Do not run generated commands on production systems without verification. 
            Zero Trust policies can disrupt connectivity if misconfigured. Always test in a sandbox environment first.
          </p>
        </div>
      )}
    </div>
  );
};