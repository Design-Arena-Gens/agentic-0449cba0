'use client'

import { useDrop } from 'react-dnd'
import { useBuilderStore, type Element } from '@/store/builderStore'
import CanvasElement from './CanvasElement'

export default function Canvas() {
  const {
    pages,
    currentPageId,
    currentBreakpoint,
    addElement,
    isPreviewMode
  } = useBuilderStore()

  const currentPage = pages.find(p => p.id === currentPageId)

  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'COMPONENT',
    drop: (item: { template: any }) => {
      addElement(item.template)
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver()
    })
  }))

  const getCanvasWidth = () => {
    switch (currentBreakpoint) {
      case 'mobile':
        return '375px'
      case 'tablet':
        return '768px'
      default:
        return '100%'
    }
  }

  return (
    <main
      className="flex-1 bg-[var(--bg-tertiary)] overflow-auto scrollbar-thin"
      role="main"
      aria-label="Canvas"
    >
      <div className="min-h-full flex items-start justify-center p-8">
        <div
          ref={drop as any}
          className={`bg-white transition-all duration-300 min-h-[600px] ${
            isOver ? 'ring-4 ring-[var(--accent)] ring-opacity-50' : ''
          } ${isPreviewMode ? '' : 'shadow-2xl'}`}
          style={{
            width: getCanvasWidth(),
            maxWidth: '100%'
          }}
          role="region"
          aria-label="Design canvas"
        >
          {currentPage?.elements.length === 0 ? (
            <div className="flex items-center justify-center h-[600px] text-gray-400 text-center p-8">
              <div>
                <svg
                  className="mx-auto mb-4 w-16 h-16 opacity-50"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
                <p className="text-lg font-medium mb-2">Drag components here to start building</p>
                <p className="text-sm">Select components from the left sidebar and drop them onto the canvas</p>
              </div>
            </div>
          ) : (
            currentPage?.elements.map(element => (
              <CanvasElement key={element.id} element={element} />
            ))
          )}
        </div>
      </div>
    </main>
  )
}
