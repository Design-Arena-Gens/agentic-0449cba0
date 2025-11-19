'use client'

import { useRef, useState } from 'react'
import { useDrop, useDrag } from 'react-dnd'
import { useBuilderStore, type Element, type StyleProperties } from '@/store/builderStore'

interface CanvasElementProps {
  element: Element
}

export default function CanvasElement({ element }: CanvasElementProps) {
  const {
    selectedElementId,
    hoveredElementId,
    currentBreakpoint,
    setSelectedElement,
    setHoveredElement,
    addElement,
    moveElement,
    updateElement,
    isPreviewMode
  } = useBuilderStore()

  const ref = useRef<HTMLDivElement>(null)
  const [isEditing, setIsEditing] = useState(false)

  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'ELEMENT',
    item: { id: element.id },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging()
    })
  }), [element.id])

  const [{ isOver }, drop] = useDrop(() => ({
    accept: ['COMPONENT', 'ELEMENT'],
    drop: (item: any, monitor) => {
      if (monitor.didDrop()) return

      if (item.template) {
        addElement(item.template, element.id)
      } else if (item.id && item.id !== element.id) {
        moveElement(item.id, element.id, element.children.length)
      }
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver({ shallow: true })
    })
  }), [element.id])

  drag(drop(ref as any))

  const isSelected = selectedElementId === element.id
  const isHovered = hoveredElementId === element.id

  const mergeStyles = (): StyleProperties => {
    const baseStyles = element.styles.desktop || {}

    if (currentBreakpoint === 'tablet') {
      return { ...baseStyles, ...element.styles.tablet }
    }

    if (currentBreakpoint === 'mobile') {
      return { ...baseStyles, ...element.styles.mobile }
    }

    return baseStyles
  }

  const styles = mergeStyles()

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!isPreviewMode) {
      setSelectedElement(element.id)
    }
  }

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!isPreviewMode && (element.type === 'p' || element.type === 'h1' || element.type === 'h2' || element.type === 'h3' || element.type === 'button' || element.type === 'a')) {
      setIsEditing(true)
    }
  }

  const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
    setIsEditing(false)
    const newContent = e.currentTarget.textContent || ''
    if (newContent !== element.content) {
      updateElement(element.id, { content: newContent })
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      ;(e.target as HTMLElement).blur()
    }
  }

  const handleMouseEnter = () => {
    if (!isPreviewMode) {
      setHoveredElement(element.id)
    }
  }

  const handleMouseLeave = () => {
    if (!isPreviewMode) {
      setHoveredElement(null)
    }
  }

  const renderElement = () => {
    const Tag = element.type as keyof JSX.IntrinsicElements
    const commonProps = {
      style: styles as React.CSSProperties,
      onClick: handleClick,
      onDoubleClick: handleDoubleClick,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      ...(element.attributes || {})
    }

    const outlineStyle = !isPreviewMode && (isSelected || isHovered)
      ? {
          outline: `2px solid ${isSelected ? '#0d6efd' : '#6c757d'}`,
          outlineOffset: '2px'
        }
      : {}

    if (element.type === 'img') {
      return (
        <Tag
          {...commonProps}
          style={{ ...styles, ...outlineStyle } as React.CSSProperties}
        />
      )
    }

    if (element.type === 'input' || element.type === 'textarea') {
      return (
        <Tag
          {...commonProps}
          style={{ ...styles, ...outlineStyle } as React.CSSProperties}
        />
      )
    }

    return (
      <Tag
        {...commonProps}
        style={{ ...styles, ...outlineStyle } as React.CSSProperties}
        contentEditable={isEditing}
        suppressContentEditableWarning
        onBlur={handleBlur as any}
        onKeyDown={handleKeyDown as any}
      >
        {isEditing ? element.content : element.content}
        {element.children.map(child => (
          <CanvasElement key={child.id} element={child} />
        ))}
      </Tag>
    )
  }

  return (
    <div
      ref={ref}
      style={{
        opacity: isDragging ? 0.5 : 1,
        position: 'relative'
      }}
      className={isOver ? 'ring-2 ring-blue-400 ring-opacity-50' : ''}
    >
      {renderElement()}
    </div>
  )
}
