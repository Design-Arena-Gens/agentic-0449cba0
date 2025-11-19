'use client'

import { useEffect } from 'react'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import { useBuilderStore } from '@/store/builderStore'
import Toolbar from '@/components/Toolbar'
import LeftSidebar from '@/components/LeftSidebar'
import Canvas from '@/components/Canvas'
import RightSidebar from '@/components/RightSidebar'

export default function Home() {
  const { isDarkMode } = useBuilderStore()

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <Toolbar />
        <div className="flex-1 flex overflow-hidden">
          <LeftSidebar />
          <Canvas />
          <RightSidebar />
        </div>
      </div>
    </DndProvider>
  )
}
