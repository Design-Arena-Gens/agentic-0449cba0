'use client'

import { useState } from 'react'
import { useBuilderStore } from '@/store/builderStore'
import StylesPanel from './StylesPanel'
import SEOPanel from './SEOPanel'
import CustomCodePanel from './CustomCodePanel'
import { Settings, Code, Search } from 'lucide-react'

export default function RightSidebar() {
  const [activeTab, setActiveTab] = useState<'styles' | 'seo' | 'code'>('styles')
  const { selectedElementId } = useBuilderStore()

  return (
    <aside
      className="w-80 border-l border-[var(--border-color)] bg-[var(--bg-secondary)] flex flex-col"
      role="complementary"
      aria-label="Properties panel"
    >
      <div className="flex border-b border-[var(--border-color)]">
        <button
          onClick={() => setActiveTab('styles')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
            activeTab === 'styles'
              ? 'bg-[var(--bg-primary)] border-b-2 border-[var(--accent)]'
              : 'hover:bg-[var(--bg-tertiary)]'
          }`}
          aria-selected={activeTab === 'styles'}
          role="tab"
        >
          <Settings size={16} />
          Styles
        </button>
        <button
          onClick={() => setActiveTab('seo')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
            activeTab === 'seo'
              ? 'bg-[var(--bg-primary)] border-b-2 border-[var(--accent)]'
              : 'hover:bg-[var(--bg-tertiary)]'
          }`}
          aria-selected={activeTab === 'seo'}
          role="tab"
        >
          <Search size={16} />
          SEO
        </button>
        <button
          onClick={() => setActiveTab('code')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
            activeTab === 'code'
              ? 'bg-[var(--bg-primary)] border-b-2 border-[var(--accent)]'
              : 'hover:bg-[var(--bg-tertiary)]'
          }`}
          aria-selected={activeTab === 'code'}
          role="tab"
        >
          <Code size={16} />
          Code
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin" role="tabpanel">
        {activeTab === 'styles' && (
          <StylesPanel />
        )}
        {activeTab === 'seo' && (
          <SEOPanel />
        )}
        {activeTab === 'code' && (
          <CustomCodePanel />
        )}
      </div>
    </aside>
  )
}
