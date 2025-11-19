'use client'

import { useBuilderStore } from '@/store/builderStore'
import {
  Undo2,
  Redo2,
  Monitor,
  Tablet,
  Smartphone,
  Eye,
  Moon,
  Sun,
  Download,
  Settings,
  Plus
} from 'lucide-react'

export default function Toolbar() {
  const {
    currentBreakpoint,
    setBreakpoint,
    isDarkMode,
    toggleDarkMode,
    undo,
    redo,
    togglePreviewMode,
    isPreviewMode,
    exportHTML,
    addPage,
    pages,
    currentPageId,
    setCurrentPage
  } = useBuilderStore()

  const handleExport = () => {
    const html = exportHTML()
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'website.html'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleAddPage = () => {
    const name = prompt('Enter page name:')
    if (name) addPage(name)
  }

  const currentPage = pages.find(p => p.id === currentPageId)

  return (
    <header
      className="h-14 border-b border-[var(--border-color)] bg-[var(--bg-secondary)] flex items-center justify-between px-4"
      role="banner"
    >
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-bold">NoCode Builder</h1>

        <div className="flex items-center gap-2">
          <button
            onClick={undo}
            className="p-2 hover:bg-[var(--bg-tertiary)] rounded transition-colors"
            aria-label="Undo"
            title="Undo (Ctrl+Z)"
          >
            <Undo2 size={18} />
          </button>
          <button
            onClick={redo}
            className="p-2 hover:bg-[var(--bg-tertiary)] rounded transition-colors"
            aria-label="Redo"
            title="Redo (Ctrl+Y)"
          >
            <Redo2 size={18} />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 bg-[var(--bg-tertiary)] rounded p-1">
          <button
            onClick={() => setBreakpoint('desktop')}
            className={`p-2 rounded transition-colors ${
              currentBreakpoint === 'desktop'
                ? 'bg-[var(--accent)] text-white'
                : 'hover:bg-[var(--bg-primary)]'
            }`}
            aria-label="Desktop view"
            aria-pressed={currentBreakpoint === 'desktop'}
          >
            <Monitor size={18} />
          </button>
          <button
            onClick={() => setBreakpoint('tablet')}
            className={`p-2 rounded transition-colors ${
              currentBreakpoint === 'tablet'
                ? 'bg-[var(--accent)] text-white'
                : 'hover:bg-[var(--bg-primary)]'
            }`}
            aria-label="Tablet view"
            aria-pressed={currentBreakpoint === 'tablet'}
          >
            <Tablet size={18} />
          </button>
          <button
            onClick={() => setBreakpoint('mobile')}
            className={`p-2 rounded transition-colors ${
              currentBreakpoint === 'mobile'
                ? 'bg-[var(--accent)] text-white'
                : 'hover:bg-[var(--bg-primary)]'
            }`}
            aria-label="Mobile view"
            aria-pressed={currentBreakpoint === 'mobile'}
          >
            <Smartphone size={18} />
          </button>
        </div>

        <select
          value={currentPageId}
          onChange={(e) => setCurrentPage(e.target.value)}
          className="px-3 py-2 bg-[var(--bg-tertiary)] rounded border border-[var(--border-color)] outline-none focus:ring-2 focus:ring-[var(--accent)]"
          aria-label="Select page"
        >
          {pages.map(page => (
            <option key={page.id} value={page.id}>
              {page.name}
            </option>
          ))}
        </select>

        <button
          onClick={handleAddPage}
          className="p-2 hover:bg-[var(--bg-tertiary)] rounded transition-colors"
          aria-label="Add new page"
          title="Add new page"
        >
          <Plus size={18} />
        </button>

        <button
          onClick={togglePreviewMode}
          className={`flex items-center gap-2 px-4 py-2 rounded transition-colors ${
            isPreviewMode
              ? 'bg-[var(--accent)] text-white'
              : 'bg-[var(--bg-tertiary)] hover:bg-[var(--bg-primary)]'
          }`}
          aria-label={isPreviewMode ? 'Exit preview' : 'Preview'}
          aria-pressed={isPreviewMode}
        >
          <Eye size={18} />
          Preview
        </button>

        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 bg-[var(--accent)] text-white rounded hover:opacity-90 transition-opacity"
          aria-label="Export HTML"
        >
          <Download size={18} />
          Export
        </button>

        <button
          onClick={toggleDarkMode}
          className="p-2 hover:bg-[var(--bg-tertiary)] rounded transition-colors"
          aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  )
}
