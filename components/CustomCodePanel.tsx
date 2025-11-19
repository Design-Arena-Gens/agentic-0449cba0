'use client'

import { useState } from 'react'
import { useBuilderStore } from '@/store/builderStore'

export default function CustomCodePanel() {
  const { pages, currentPageId, updatePageCustomCode } = useBuilderStore()
  const [activeTab, setActiveTab] = useState<'css' | 'js'>('css')

  const currentPage = pages.find(p => p.id === currentPageId)

  if (!currentPage) return null

  const handleCSSChange = (value: string) => {
    updatePageCustomCode(currentPageId, value, undefined)
  }

  const handleJSChange = (value: string) => {
    updatePageCustomCode(currentPageId, undefined, value)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-[var(--border-color)]">
        <h3 className="text-sm font-semibold mb-2 text-[var(--text-primary)]">
          Custom Code
        </h3>
        <p className="text-xs text-[var(--text-secondary)]">
          Add custom CSS or JavaScript to enhance your page
        </p>
      </div>

      <div className="flex border-b border-[var(--border-color)]">
        <button
          onClick={() => setActiveTab('css')}
          className={`flex-1 px-4 py-2 text-xs font-medium transition-colors ${
            activeTab === 'css'
              ? 'bg-[var(--bg-primary)] border-b-2 border-[var(--accent)]'
              : 'hover:bg-[var(--bg-tertiary)]'
          }`}
          aria-selected={activeTab === 'css'}
          role="tab"
        >
          Custom CSS
        </button>
        <button
          onClick={() => setActiveTab('js')}
          className={`flex-1 px-4 py-2 text-xs font-medium transition-colors ${
            activeTab === 'js'
              ? 'bg-[var(--bg-primary)] border-b-2 border-[var(--accent)]'
              : 'hover:bg-[var(--bg-tertiary)]'
          }`}
          aria-selected={activeTab === 'js'}
          role="tab"
        >
          Custom JS
        </button>
      </div>

      <div className="flex-1 p-4" role="tabpanel">
        {activeTab === 'css' ? (
          <div className="space-y-3">
            <div>
              <label
                htmlFor="custom-css"
                className="block text-xs font-medium text-[var(--text-secondary)] mb-2"
              >
                CSS Styles
              </label>
              <textarea
                id="custom-css"
                value={currentPage.customCSS || ''}
                onChange={(e) => handleCSSChange(e.target.value)}
                placeholder="/* Add your custom CSS here */
body {
  font-family: 'Arial', sans-serif;
}

.custom-class {
  color: #0d6efd;
}"
                className="w-full h-64 px-3 py-2 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded text-xs font-mono outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
                spellCheck={false}
                aria-label="Custom CSS"
              />
            </div>
            <div className="text-xs text-[var(--text-secondary)]">
              <p className="mb-2 font-medium">Tips:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Use custom CSS to override default styles</li>
                <li>Target elements by their HTML tags or classes</li>
                <li>Test responsiveness with media queries</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div>
              <label
                htmlFor="custom-js"
                className="block text-xs font-medium text-[var(--text-secondary)] mb-2"
              >
                JavaScript Code
              </label>
              <textarea
                id="custom-js"
                value={currentPage.customJS || ''}
                onChange={(e) => handleJSChange(e.target.value)}
                placeholder="// Add your custom JavaScript here
document.addEventListener('DOMContentLoaded', function() {
  console.log('Page loaded');

  // Your code here
});"
                className="w-full h-64 px-3 py-2 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded text-xs font-mono outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
                spellCheck={false}
                aria-label="Custom JavaScript"
              />
            </div>
            <div className="text-xs text-[var(--text-secondary)]">
              <p className="mb-2 font-medium">Tips:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Use event listeners for interactivity</li>
                <li>Access DOM elements with querySelector</li>
                <li>Test in browser console before adding</li>
              </ul>
            </div>
            <div className="p-3 bg-yellow-500 bg-opacity-10 border border-yellow-500 rounded">
              <p className="text-xs text-yellow-600 dark:text-yellow-400">
                ⚠️ Be careful with custom JavaScript. Test thoroughly before publishing.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
