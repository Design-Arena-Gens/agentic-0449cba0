'use client'

import { useBuilderStore, type StyleProperties } from '@/store/builderStore'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { useState } from 'react'

export default function StylesPanel() {
  const { selectedElementId, pages, currentPageId, updateElementStyle, currentBreakpoint } =
    useBuilderStore()

  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    typography: true,
    layout: true,
    spacing: false,
    background: false,
    border: false,
    effects: false,
    position: false
  })

  if (!selectedElementId) {
    return (
      <div className="p-6 text-center text-[var(--text-secondary)]">
        <Settings className="mx-auto mb-3 opacity-50" size={32} />
        <p className="text-sm">Select an element to edit its styles</p>
      </div>
    )
  }

  const currentPage = pages.find(p => p.id === currentPageId)
  const findElement = (elements: any[], id: string): any => {
    for (const el of elements) {
      if (el.id === id) return el
      if (el.children) {
        const found = findElement(el.children, id)
        if (found) return found
      }
    }
    return null
  }

  const element = currentPage ? findElement(currentPage.elements, selectedElementId) : null
  if (!element) return null

  const styles = element.styles[currentBreakpoint] || {}

  const handleStyleChange = (property: string, value: string) => {
    updateElementStyle(selectedElementId, currentBreakpoint, { [property]: value })
  }

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  const Section = ({ title, name, children }: { title: string; name: string; children: React.ReactNode }) => (
    <div className="border-b border-[var(--border-color)]">
      <button
        onClick={() => toggleSection(name)}
        className="w-full flex items-center justify-between p-4 hover:bg-[var(--bg-tertiary)] transition-colors"
        aria-expanded={expandedSections[name]}
      >
        <span className="font-medium text-sm">{title}</span>
        {expandedSections[name] ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
      </button>
      {expandedSections[name] && (
        <div className="p-4 pt-0 space-y-3">
          {children}
        </div>
      )}
    </div>
  )

  const InputField = ({
    label,
    property,
    type = 'text',
    placeholder = ''
  }: {
    label: string
    property: string
    type?: string
    placeholder?: string
  }) => (
    <div>
      <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
        {label}
      </label>
      <input
        type={type}
        value={styles[property as keyof StyleProperties] || ''}
        onChange={(e) => handleStyleChange(property, e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded text-sm outline-none focus:ring-2 focus:ring-[var(--accent)]"
      />
    </div>
  )

  const SelectField = ({
    label,
    property,
    options
  }: {
    label: string
    property: string
    options: { value: string; label: string }[]
  }) => (
    <div>
      <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
        {label}
      </label>
      <select
        value={styles[property as keyof StyleProperties] || ''}
        onChange={(e) => handleStyleChange(property, e.target.value)}
        className="w-full px-3 py-2 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded text-sm outline-none focus:ring-2 focus:ring-[var(--accent)]"
      >
        <option value="">Default</option>
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )

  return (
    <div className="text-sm">
      <div className="p-4 bg-[var(--bg-tertiary)] border-b border-[var(--border-color)]">
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold">{element.type}</span>
          <span className="text-xs px-2 py-1 bg-[var(--accent)] text-white rounded">
            {currentBreakpoint}
          </span>
        </div>
        <p className="text-xs text-[var(--text-secondary)]">
          Editing styles for {currentBreakpoint} breakpoint
        </p>
      </div>

      <Section title="Typography" name="typography">
        <InputField label="Font Size" property="fontSize" placeholder="16px" />
        <SelectField
          label="Font Weight"
          property="fontWeight"
          options={[
            { value: '300', label: 'Light' },
            { value: '400', label: 'Normal' },
            { value: '500', label: 'Medium' },
            { value: '600', label: 'Semi Bold' },
            { value: '700', label: 'Bold' }
          ]}
        />
        <InputField label="Line Height" property="lineHeight" placeholder="1.5" />
        <SelectField
          label="Text Align"
          property="textAlign"
          options={[
            { value: 'left', label: 'Left' },
            { value: 'center', label: 'Center' },
            { value: 'right', label: 'Right' },
            { value: 'justify', label: 'Justify' }
          ]}
        />
        <InputField label="Color" property="color" type="color" />
        <SelectField
          label="Text Decoration"
          property="textDecoration"
          options={[
            { value: 'none', label: 'None' },
            { value: 'underline', label: 'Underline' },
            { value: 'line-through', label: 'Line Through' }
          ]}
        />
      </Section>

      <Section title="Layout" name="layout">
        <SelectField
          label="Display"
          property="display"
          options={[
            { value: 'block', label: 'Block' },
            { value: 'inline-block', label: 'Inline Block' },
            { value: 'flex', label: 'Flex' },
            { value: 'grid', label: 'Grid' },
            { value: 'none', label: 'None' }
          ]}
        />
        {(styles.display === 'flex' || !styles.display) && (
          <>
            <SelectField
              label="Flex Direction"
              property="flexDirection"
              options={[
                { value: 'row', label: 'Row' },
                { value: 'column', label: 'Column' },
                { value: 'row-reverse', label: 'Row Reverse' },
                { value: 'column-reverse', label: 'Column Reverse' }
              ]}
            />
            <SelectField
              label="Justify Content"
              property="justifyContent"
              options={[
                { value: 'flex-start', label: 'Start' },
                { value: 'center', label: 'Center' },
                { value: 'flex-end', label: 'End' },
                { value: 'space-between', label: 'Space Between' },
                { value: 'space-around', label: 'Space Around' }
              ]}
            />
            <SelectField
              label="Align Items"
              property="alignItems"
              options={[
                { value: 'flex-start', label: 'Start' },
                { value: 'center', label: 'Center' },
                { value: 'flex-end', label: 'End' },
                { value: 'stretch', label: 'Stretch' }
              ]}
            />
            <InputField label="Gap" property="gap" placeholder="16px" />
          </>
        )}
        <InputField label="Width" property="width" placeholder="auto" />
        <InputField label="Height" property="height" placeholder="auto" />
        <InputField label="Max Width" property="maxWidth" placeholder="none" />
        <InputField label="Min Height" property="minHeight" placeholder="none" />
      </Section>

      <Section title="Spacing" name="spacing">
        <InputField label="Padding" property="padding" placeholder="0px" />
        <InputField label="Margin" property="margin" placeholder="0px" />
      </Section>

      <Section title="Background" name="background">
        <InputField label="Background Color" property="backgroundColor" type="color" />
        <InputField label="Background Image" property="backgroundImage" placeholder="url(...)" />
        <SelectField
          label="Background Size"
          property="backgroundSize"
          options={[
            { value: 'auto', label: 'Auto' },
            { value: 'cover', label: 'Cover' },
            { value: 'contain', label: 'Contain' }
          ]}
        />
        <SelectField
          label="Background Position"
          property="backgroundPosition"
          options={[
            { value: 'center', label: 'Center' },
            { value: 'top', label: 'Top' },
            { value: 'bottom', label: 'Bottom' },
            { value: 'left', label: 'Left' },
            { value: 'right', label: 'Right' }
          ]}
        />
      </Section>

      <Section title="Border" name="border">
        <InputField label="Border" property="border" placeholder="1px solid #000" />
        <InputField label="Border Radius" property="borderRadius" placeholder="0px" />
        <InputField label="Border Width" property="borderWidth" placeholder="1px" />
        <InputField label="Border Color" property="borderColor" type="color" />
        <SelectField
          label="Border Style"
          property="borderStyle"
          options={[
            { value: 'solid', label: 'Solid' },
            { value: 'dashed', label: 'Dashed' },
            { value: 'dotted', label: 'Dotted' },
            { value: 'double', label: 'Double' },
            { value: 'none', label: 'None' }
          ]}
        />
      </Section>

      <Section title="Effects" name="effects">
        <InputField
          label="Box Shadow"
          property="boxShadow"
          placeholder="0 2px 4px rgba(0,0,0,0.1)"
        />
      </Section>

      <Section title="Position" name="position">
        <SelectField
          label="Position"
          property="position"
          options={[
            { value: 'static', label: 'Static' },
            { value: 'relative', label: 'Relative' },
            { value: 'absolute', label: 'Absolute' },
            { value: 'fixed', label: 'Fixed' },
            { value: 'sticky', label: 'Sticky' }
          ]}
        />
        {styles.position && styles.position !== 'static' && (
          <>
            <InputField label="Top" property="top" placeholder="auto" />
            <InputField label="Right" property="right" placeholder="auto" />
            <InputField label="Bottom" property="bottom" placeholder="auto" />
            <InputField label="Left" property="left" placeholder="auto" />
            <InputField label="Z-Index" property="zIndex" placeholder="auto" />
          </>
        )}
      </Section>
    </div>
  )
}

function Settings({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}
