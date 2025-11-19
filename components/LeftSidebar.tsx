'use client'

import { useState } from 'react'
import { useBuilderStore } from '@/store/builderStore'
import { ChevronRight, ChevronDown, Trash2, Layers } from 'lucide-react'
import ComponentLibrary from './ComponentLibrary'
import type { Element } from '@/store/builderStore'

export default function LeftSidebar() {
  const [activeTab, setActiveTab] = useState<'elements' | 'components'>('components')
  const { pages, currentPageId, selectedElementId, setSelectedElement, deleteElement } =
    useBuilderStore()

  const currentPage = pages.find(p => p.id === currentPageId)

  return (
    <aside
      className="w-64 border-r border-[var(--border-color)] bg-[var(--bg-secondary)] flex flex-col"
      role="complementary"
      aria-label="Left sidebar"
    >
      <div className="flex border-b border-[var(--border-color)]">
        <button
          onClick={() => setActiveTab('components')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'components'
              ? 'bg-[var(--bg-primary)] border-b-2 border-[var(--accent)]'
              : 'hover:bg-[var(--bg-tertiary)]'
          }`}
          aria-selected={activeTab === 'components'}
          role="tab"
        >
          Components
        </button>
        <button
          onClick={() => setActiveTab('elements')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'elements'
              ? 'bg-[var(--bg-primary)] border-b-2 border-[var(--accent)]'
              : 'hover:bg-[var(--bg-tertiary)]'
          }`}
          aria-selected={activeTab === 'elements'}
          role="tab"
        >
          Layers
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-4" role="tabpanel">
        {activeTab === 'components' ? (
          <ComponentLibrary />
        ) : (
          <ElementTree
            elements={currentPage?.elements || []}
            selectedId={selectedElementId}
            onSelect={setSelectedElement}
            onDelete={deleteElement}
          />
        )}
      </div>
    </aside>
  )
}

interface ElementTreeProps {
  elements: Element[]
  selectedId: string | null
  onSelect: (id: string) => void
  onDelete: (id: string) => void
  level?: number
}

function ElementTree({ elements, selectedId, onSelect, onDelete, level = 0 }: ElementTreeProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})

  const toggleExpand = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }))
  }

  if (elements.length === 0) {
    return (
      <div className="text-sm text-[var(--text-secondary)] text-center py-8">
        <Layers size={32} className="mx-auto mb-2 opacity-50" />
        No elements yet. Drag components from the Components tab to get started.
      </div>
    )
  }

  return (
    <nav aria-label="Element hierarchy">
      <ul role="tree">
        {elements.map(element => (
          <li key={element.id} role="treeitem" aria-expanded={expanded[element.id]}>
            <div
              className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer hover:bg-[var(--bg-tertiary)] transition-colors ${
                selectedId === element.id ? 'bg-[var(--accent)] text-white' : ''
              }`}
              style={{ paddingLeft: `${level * 16 + 8}px` }}
              onClick={() => onSelect(element.id)}
            >
              {element.children.length > 0 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleExpand(element.id)
                  }}
                  className="p-0.5 hover:bg-[var(--bg-primary)] rounded"
                  aria-label={expanded[element.id] ? 'Collapse' : 'Expand'}
                >
                  {expanded[element.id] ? (
                    <ChevronDown size={14} />
                  ) : (
                    <ChevronRight size={14} />
                  )}
                </button>
              )}
              <span className="flex-1 text-sm truncate">
                {element.type}
                {element.content && `: ${element.content.substring(0, 20)}`}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onDelete(element.id)
                }}
                className="p-1 opacity-0 group-hover:opacity-100 hover:bg-red-500 hover:text-white rounded transition-all"
                aria-label={`Delete ${element.type}`}
              >
                <Trash2 size={14} />
              </button>
            </div>

            {expanded[element.id] && element.children.length > 0 && (
              <ElementTree
                elements={element.children}
                selectedId={selectedId}
                onSelect={onSelect}
                onDelete={onDelete}
                level={level + 1}
              />
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
