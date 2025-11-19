'use client'

import { useBuilderStore } from '@/store/builderStore'

export default function SEOPanel() {
  const { pages, currentPageId, updatePageSEO } = useBuilderStore()

  const currentPage = pages.find(p => p.id === currentPageId)

  if (!currentPage) return null

  const handleChange = (field: 'title' | 'description' | 'keywords', value: string) => {
    updatePageSEO(currentPageId, { [field]: value })
  }

  return (
    <div className="p-4 space-y-6">
      <div>
        <h3 className="text-sm font-semibold mb-4 text-[var(--text-primary)]">
          SEO Settings
        </h3>
        <p className="text-xs text-[var(--text-secondary)] mb-4">
          Configure meta tags and SEO properties for this page
        </p>
      </div>

      <div>
        <label
          htmlFor="seo-title"
          className="block text-xs font-medium text-[var(--text-secondary)] mb-2"
        >
          Page Title
        </label>
        <input
          id="seo-title"
          type="text"
          value={currentPage.seo.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="Enter page title"
          className="w-full px-3 py-2 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded text-sm outline-none focus:ring-2 focus:ring-[var(--accent)]"
          aria-label="Page title"
        />
        <p className="text-xs text-[var(--text-secondary)] mt-1">
          {currentPage.seo.title.length}/60 characters
        </p>
      </div>

      <div>
        <label
          htmlFor="seo-description"
          className="block text-xs font-medium text-[var(--text-secondary)] mb-2"
        >
          Meta Description
        </label>
        <textarea
          id="seo-description"
          value={currentPage.seo.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Enter meta description"
          rows={4}
          className="w-full px-3 py-2 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded text-sm outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
          aria-label="Meta description"
        />
        <p className="text-xs text-[var(--text-secondary)] mt-1">
          {currentPage.seo.description.length}/160 characters
        </p>
      </div>

      <div>
        <label
          htmlFor="seo-keywords"
          className="block text-xs font-medium text-[var(--text-secondary)] mb-2"
        >
          Keywords
        </label>
        <input
          id="seo-keywords"
          type="text"
          value={currentPage.seo.keywords}
          onChange={(e) => handleChange('keywords', e.target.value)}
          placeholder="keyword1, keyword2, keyword3"
          className="w-full px-3 py-2 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded text-sm outline-none focus:ring-2 focus:ring-[var(--accent)]"
          aria-label="Keywords"
        />
        <p className="text-xs text-[var(--text-secondary)] mt-1">
          Separate keywords with commas
        </p>
      </div>

      <div className="pt-4 border-t border-[var(--border-color)]">
        <h4 className="text-xs font-semibold mb-2 text-[var(--text-primary)]">
          SEO Best Practices
        </h4>
        <ul className="text-xs text-[var(--text-secondary)] space-y-2">
          <li className="flex items-start gap-2">
            <span className={currentPage.seo.title.length > 0 && currentPage.seo.title.length <= 60 ? 'text-green-500' : 'text-yellow-500'}>
              •
            </span>
            <span>Keep titles under 60 characters</span>
          </li>
          <li className="flex items-start gap-2">
            <span className={currentPage.seo.description.length > 0 && currentPage.seo.description.length <= 160 ? 'text-green-500' : 'text-yellow-500'}>
              •
            </span>
            <span>Keep descriptions under 160 characters</span>
          </li>
          <li className="flex items-start gap-2">
            <span className={currentPage.seo.keywords.length > 0 ? 'text-green-500' : 'text-yellow-500'}>
              •
            </span>
            <span>Include relevant keywords</span>
          </li>
        </ul>
      </div>

      <div className="pt-4 border-t border-[var(--border-color)]">
        <h4 className="text-xs font-semibold mb-2 text-[var(--text-primary)]">
          Accessibility
        </h4>
        <p className="text-xs text-[var(--text-secondary)]">
          Ensure all images have alt text, use semantic HTML, and provide proper ARIA labels for interactive elements.
        </p>
      </div>
    </div>
  )
}
