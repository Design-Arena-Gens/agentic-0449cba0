import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'

export type Breakpoint = 'desktop' | 'tablet' | 'mobile'

export interface StyleProperties {
  // Typography
  fontSize?: string
  fontWeight?: string
  fontFamily?: string
  lineHeight?: string
  textAlign?: string
  color?: string
  textDecoration?: string

  // Layout
  display?: string
  flexDirection?: string
  justifyContent?: string
  alignItems?: string
  gap?: string
  padding?: string
  margin?: string
  width?: string
  height?: string
  maxWidth?: string
  minHeight?: string

  // Background
  backgroundColor?: string
  backgroundImage?: string
  backgroundSize?: string
  backgroundPosition?: string

  // Border
  border?: string
  borderRadius?: string
  borderWidth?: string
  borderColor?: string
  borderStyle?: string

  // Shadow
  boxShadow?: string

  // Position
  position?: string
  top?: string
  left?: string
  right?: string
  bottom?: string
  zIndex?: string
}

export interface Element {
  id: string
  type: string
  content?: string
  styles: Record<Breakpoint, StyleProperties>
  attributes?: Record<string, string>
  children: Element[]
  parentId?: string
}

export interface Page {
  id: string
  name: string
  path: string
  elements: Element[]
  seo: {
    title: string
    description: string
    keywords: string
  }
  customCSS?: string
  customJS?: string
}

interface BuilderState {
  pages: Page[]
  currentPageId: string
  selectedElementId: string | null
  hoveredElementId: string | null
  currentBreakpoint: Breakpoint
  isDarkMode: boolean
  history: { pages: Page[]; currentPageId: string }[]
  historyIndex: number
  isPreviewMode: boolean

  // Actions
  addPage: (name: string) => void
  deletePage: (id: string) => void
  setCurrentPage: (id: string) => void
  updatePageSEO: (id: string, seo: Partial<Page['seo']>) => void
  updatePageCustomCode: (id: string, css?: string, js?: string) => void

  addElement: (element: Omit<Element, 'id'>, parentId?: string) => void
  updateElement: (id: string, updates: Partial<Element>) => void
  deleteElement: (id: string) => void
  moveElement: (id: string, newParentId: string | null, index: number) => void

  setSelectedElement: (id: string | null) => void
  setHoveredElement: (id: string | null) => void

  updateElementStyle: (id: string, breakpoint: Breakpoint, styles: StyleProperties) => void
  setBreakpoint: (breakpoint: Breakpoint) => void
  toggleDarkMode: () => void

  undo: () => void
  redo: () => void
  saveHistory: () => void

  togglePreviewMode: () => void
  exportHTML: () => string
}

const defaultStyles: Record<Breakpoint, StyleProperties> = {
  desktop: {},
  tablet: {},
  mobile: {}
}

const createInitialPage = (): Page => ({
  id: uuidv4(),
  name: 'Home',
  path: '/',
  elements: [],
  seo: {
    title: 'New Page',
    description: '',
    keywords: ''
  }
})

export const useBuilderStore = create<BuilderState>((set, get) => ({
  pages: [createInitialPage()],
  currentPageId: '',
  selectedElementId: null,
  hoveredElementId: null,
  currentBreakpoint: 'desktop',
  isDarkMode: false,
  history: [],
  historyIndex: -1,
  isPreviewMode: false,

  addPage: (name: string) => {
    const newPage: Page = {
      id: uuidv4(),
      name,
      path: `/${name.toLowerCase().replace(/\s+/g, '-')}`,
      elements: [],
      seo: {
        title: name,
        description: '',
        keywords: ''
      }
    }

    set((state) => ({
      pages: [...state.pages, newPage],
      currentPageId: newPage.id
    }))
    get().saveHistory()
  },

  deletePage: (id: string) => {
    set((state) => {
      const newPages = state.pages.filter(p => p.id !== id)
      const newCurrentPageId = state.currentPageId === id
        ? (newPages[0]?.id || '')
        : state.currentPageId

      return {
        pages: newPages,
        currentPageId: newCurrentPageId
      }
    })
    get().saveHistory()
  },

  setCurrentPage: (id: string) => {
    set({ currentPageId: id, selectedElementId: null })
  },

  updatePageSEO: (id: string, seo: Partial<Page['seo']>) => {
    set((state) => ({
      pages: state.pages.map(page =>
        page.id === id
          ? { ...page, seo: { ...page.seo, ...seo } }
          : page
      )
    }))
    get().saveHistory()
  },

  updatePageCustomCode: (id: string, css?: string, js?: string) => {
    set((state) => ({
      pages: state.pages.map(page =>
        page.id === id
          ? {
              ...page,
              customCSS: css !== undefined ? css : page.customCSS,
              customJS: js !== undefined ? js : page.customJS
            }
          : page
      )
    }))
    get().saveHistory()
  },

  addElement: (element: Omit<Element, 'id'>, parentId?: string) => {
    const newElement: Element = {
      ...element,
      id: uuidv4(),
      styles: element.styles || defaultStyles,
      children: element.children || []
    }

    set((state) => {
      const currentPage = state.pages.find(p => p.id === state.currentPageId)
      if (!currentPage) return state

      const addToParent = (elements: Element[]): Element[] => {
        if (!parentId) {
          return [...elements, newElement]
        }

        return elements.map(el => {
          if (el.id === parentId) {
            return {
              ...el,
              children: [...el.children, { ...newElement, parentId: el.id }]
            }
          }
          if (el.children.length > 0) {
            return {
              ...el,
              children: addToParent(el.children)
            }
          }
          return el
        })
      }

      return {
        pages: state.pages.map(page =>
          page.id === state.currentPageId
            ? { ...page, elements: addToParent(page.elements) }
            : page
        ),
        selectedElementId: newElement.id
      }
    })
    get().saveHistory()
  },

  updateElement: (id: string, updates: Partial<Element>) => {
    set((state) => {
      const updateInTree = (elements: Element[]): Element[] => {
        return elements.map(el => {
          if (el.id === id) {
            return { ...el, ...updates }
          }
          if (el.children.length > 0) {
            return { ...el, children: updateInTree(el.children) }
          }
          return el
        })
      }

      return {
        pages: state.pages.map(page =>
          page.id === state.currentPageId
            ? { ...page, elements: updateInTree(page.elements) }
            : page
        )
      }
    })
    get().saveHistory()
  },

  deleteElement: (id: string) => {
    set((state) => {
      const deleteFromTree = (elements: Element[]): Element[] => {
        return elements
          .filter(el => el.id !== id)
          .map(el => ({
            ...el,
            children: deleteFromTree(el.children)
          }))
      }

      return {
        pages: state.pages.map(page =>
          page.id === state.currentPageId
            ? { ...page, elements: deleteFromTree(page.elements) }
            : page
        ),
        selectedElementId: state.selectedElementId === id ? null : state.selectedElementId
      }
    })
    get().saveHistory()
  },

  moveElement: (id: string, newParentId: string | null, index: number) => {
    set((state) => {
      const currentPage = state.pages.find(p => p.id === state.currentPageId)
      if (!currentPage) return state

      let elementToMove: Element | null = null

      const removeElement = (elements: Element[]): Element[] => {
        return elements.reduce((acc, el) => {
          if (el.id === id) {
            elementToMove = el
            return acc
          }
          return [...acc, { ...el, children: removeElement(el.children) }]
        }, [] as Element[])
      }

      const insertElement = (elements: Element[]): Element[] => {
        if (!elementToMove) return elements

        if (!newParentId) {
          const newElements = [...elements]
          newElements.splice(index, 0, { ...elementToMove, parentId: undefined } as Element)
          return newElements
        }

        return elements.map(el => {
          if (el.id === newParentId) {
            const newChildren = [...el.children]
            newChildren.splice(index, 0, { ...elementToMove, parentId: el.id } as Element)
            return { ...el, children: newChildren }
          }
          return { ...el, children: insertElement(el.children) }
        })
      }

      const withoutElement = removeElement(currentPage.elements)
      const withElement = insertElement(withoutElement)

      return {
        pages: state.pages.map(page =>
          page.id === state.currentPageId
            ? { ...page, elements: withElement }
            : page
        )
      }
    })
    get().saveHistory()
  },

  setSelectedElement: (id: string | null) => {
    set({ selectedElementId: id })
  },

  setHoveredElement: (id: string | null) => {
    set({ hoveredElementId: id })
  },

  updateElementStyle: (id: string, breakpoint: Breakpoint, styles: StyleProperties) => {
    set((state) => {
      const updateInTree = (elements: Element[]): Element[] => {
        return elements.map(el => {
          if (el.id === id) {
            return {
              ...el,
              styles: {
                ...el.styles,
                [breakpoint]: {
                  ...el.styles[breakpoint],
                  ...styles
                }
              }
            }
          }
          if (el.children.length > 0) {
            return { ...el, children: updateInTree(el.children) }
          }
          return el
        })
      }

      return {
        pages: state.pages.map(page =>
          page.id === state.currentPageId
            ? { ...page, elements: updateInTree(page.elements) }
            : page
        )
      }
    })
    get().saveHistory()
  },

  setBreakpoint: (breakpoint: Breakpoint) => {
    set({ currentBreakpoint: breakpoint })
  },

  toggleDarkMode: () => {
    set((state) => ({ isDarkMode: !state.isDarkMode }))
  },

  saveHistory: () => {
    set((state) => {
      const newHistory = state.history.slice(0, state.historyIndex + 1)
      newHistory.push({
        pages: JSON.parse(JSON.stringify(state.pages)),
        currentPageId: state.currentPageId
      })

      return {
        history: newHistory.slice(-50),
        historyIndex: Math.min(newHistory.length - 1, 49)
      }
    })
  },

  undo: () => {
    set((state) => {
      if (state.historyIndex <= 0) return state

      const previousState = state.history[state.historyIndex - 1]
      return {
        pages: previousState.pages,
        currentPageId: previousState.currentPageId,
        historyIndex: state.historyIndex - 1,
        selectedElementId: null
      }
    })
  },

  redo: () => {
    set((state) => {
      if (state.historyIndex >= state.history.length - 1) return state

      const nextState = state.history[state.historyIndex + 1]
      return {
        pages: nextState.pages,
        currentPageId: nextState.currentPageId,
        historyIndex: state.historyIndex + 1,
        selectedElementId: null
      }
    })
  },

  togglePreviewMode: () => {
    set((state) => ({ isPreviewMode: !state.isPreviewMode }))
  },

  exportHTML: () => {
    const state = get()
    const currentPage = state.pages.find(p => p.id === state.currentPageId)
    if (!currentPage) return ''

    const renderElement = (element: Element): string => {
      const styles = element.styles.desktop
      const styleString = Object.entries(styles)
        .map(([key, value]) => `${key.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${value}`)
        .join('; ')

      const attrs = element.attributes
        ? Object.entries(element.attributes).map(([k, v]) => `${k}="${v}"`).join(' ')
        : ''

      const tag = element.type === 'text' ? 'p' : element.type
      const children = element.children.map(renderElement).join('\n')
      const content = element.content || ''

      return `<${tag} style="${styleString}" ${attrs}>${content}${children}</${tag}>`
    }

    const bodyContent = currentPage.elements.map(renderElement).join('\n')

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${currentPage.seo.title}</title>
  <meta name="description" content="${currentPage.seo.description}">
  <meta name="keywords" content="${currentPage.seo.keywords}">
  <style>${currentPage.customCSS || ''}</style>
</head>
<body>
  ${bodyContent}
  <script>${currentPage.customJS || ''}</script>
</body>
</html>`
  }
}))

// Initialize with first page selected
setTimeout(() => {
  const store = useBuilderStore.getState()
  if (store.pages.length > 0 && !store.currentPageId) {
    store.setCurrentPage(store.pages[0].id)
    store.saveHistory()
  }
}, 0)
