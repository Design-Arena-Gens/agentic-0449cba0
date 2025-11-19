'use client'

import { useDrag } from 'react-dnd'
import {
  Type,
  Square,
  Image,
  Mouse,
  Layout,
  Menu,
  ArrowRight,
  PlayCircle,
  Grid3X3
} from 'lucide-react'

interface ComponentTemplate {
  type: string
  label: string
  icon: React.ReactNode
  template: any
}

const components: ComponentTemplate[] = [
  {
    type: 'div',
    label: 'Container',
    icon: <Square size={20} />,
    template: {
      type: 'div',
      content: '',
      styles: {
        desktop: {
          display: 'flex',
          flexDirection: 'column',
          padding: '20px',
          backgroundColor: '#f0f0f0',
          borderRadius: '8px',
          minHeight: '100px'
        },
        tablet: {},
        mobile: {}
      },
      children: []
    }
  },
  {
    type: 'text',
    label: 'Text',
    icon: <Type size={20} />,
    template: {
      type: 'p',
      content: 'Edit this text',
      styles: {
        desktop: {
          fontSize: '16px',
          lineHeight: '1.5',
          color: '#333333'
        },
        tablet: {},
        mobile: {}
      },
      children: []
    }
  },
  {
    type: 'heading',
    label: 'Heading',
    icon: <Type size={20} />,
    template: {
      type: 'h2',
      content: 'Heading',
      styles: {
        desktop: {
          fontSize: '32px',
          fontWeight: '700',
          lineHeight: '1.2',
          color: '#222222',
          marginBottom: '16px'
        },
        tablet: {},
        mobile: {}
      },
      children: []
    }
  },
  {
    type: 'button',
    label: 'Button',
    icon: <Mouse size={20} />,
    template: {
      type: 'button',
      content: 'Click me',
      styles: {
        desktop: {
          padding: '12px 24px',
          backgroundColor: '#0d6efd',
          color: '#ffffff',
          border: 'none',
          borderRadius: '6px',
          fontSize: '16px',
          fontWeight: '600',
          cursor: 'pointer'
        },
        tablet: {},
        mobile: {}
      },
      attributes: {
        'aria-label': 'Button'
      },
      children: []
    }
  },
  {
    type: 'image',
    label: 'Image',
    icon: <Image size={20} />,
    template: {
      type: 'img',
      content: '',
      styles: {
        desktop: {
          width: '100%',
          maxWidth: '400px',
          height: 'auto',
          borderRadius: '8px'
        },
        tablet: {},
        mobile: {}
      },
      attributes: {
        src: 'https://via.placeholder.com/400x300',
        alt: 'Placeholder image'
      },
      children: []
    }
  },
  {
    type: 'navbar',
    label: 'Navbar',
    icon: <Menu size={20} />,
    template: {
      type: 'nav',
      content: '',
      styles: {
        desktop: {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 32px',
          backgroundColor: '#ffffff',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        },
        tablet: {},
        mobile: {}
      },
      attributes: {
        role: 'navigation',
        'aria-label': 'Main navigation'
      },
      children: [
        {
          type: 'div',
          content: 'Logo',
          styles: {
            desktop: { fontSize: '20px', fontWeight: '700' },
            tablet: {},
            mobile: {}
          },
          children: []
        },
        {
          type: 'div',
          content: '',
          styles: {
            desktop: { display: 'flex', gap: '24px' },
            tablet: {},
            mobile: {}
          },
          children: [
            {
              type: 'a',
              content: 'Home',
              styles: {
                desktop: { textDecoration: 'none', color: '#333' },
                tablet: {},
                mobile: {}
              },
              attributes: { href: '#' },
              children: []
            },
            {
              type: 'a',
              content: 'About',
              styles: {
                desktop: { textDecoration: 'none', color: '#333' },
                tablet: {},
                mobile: {}
              },
              attributes: { href: '#' },
              children: []
            },
            {
              type: 'a',
              content: 'Contact',
              styles: {
                desktop: { textDecoration: 'none', color: '#333' },
                tablet: {},
                mobile: {}
              },
              attributes: { href: '#' },
              children: []
            }
          ]
        }
      ]
    }
  },
  {
    type: 'hero',
    label: 'Hero Section',
    icon: <Layout size={20} />,
    template: {
      type: 'section',
      content: '',
      styles: {
        desktop: {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '80px 40px',
          backgroundColor: '#0d6efd',
          color: '#ffffff',
          textAlign: 'center',
          minHeight: '400px'
        },
        tablet: {},
        mobile: {}
      },
      children: [
        {
          type: 'h1',
          content: 'Welcome to Your Website',
          styles: {
            desktop: {
              fontSize: '48px',
              fontWeight: '700',
              marginBottom: '24px'
            },
            tablet: {},
            mobile: {}
          },
          children: []
        },
        {
          type: 'p',
          content: 'Build amazing websites with our no-code builder',
          styles: {
            desktop: {
              fontSize: '20px',
              marginBottom: '32px',
              maxWidth: '600px'
            },
            tablet: {},
            mobile: {}
          },
          children: []
        },
        {
          type: 'button',
          content: 'Get Started',
          styles: {
            desktop: {
              padding: '16px 32px',
              backgroundColor: '#ffffff',
              color: '#0d6efd',
              border: 'none',
              borderRadius: '8px',
              fontSize: '18px',
              fontWeight: '600',
              cursor: 'pointer'
            },
            tablet: {},
            mobile: {}
          },
          children: []
        }
      ]
    }
  },
  {
    type: 'grid',
    label: 'Grid Layout',
    icon: <Grid3X3 size={20} />,
    template: {
      type: 'div',
      content: '',
      styles: {
        desktop: {
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '24px',
          padding: '40px'
        },
        tablet: {
          gridTemplateColumns: 'repeat(2, 1fr)'
        },
        mobile: {
          gridTemplateColumns: '1fr'
        }
      },
      children: [
        {
          type: 'div',
          content: '',
          styles: {
            desktop: {
              padding: '24px',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px',
              textAlign: 'center'
            },
            tablet: {},
            mobile: {}
          },
          children: [
            {
              type: 'h3',
              content: 'Feature 1',
              styles: {
                desktop: { fontSize: '24px', marginBottom: '12px' },
                tablet: {},
                mobile: {}
              },
              children: []
            },
            {
              type: 'p',
              content: 'Description of feature 1',
              styles: {
                desktop: { fontSize: '14px', color: '#666' },
                tablet: {},
                mobile: {}
              },
              children: []
            }
          ]
        },
        {
          type: 'div',
          content: '',
          styles: {
            desktop: {
              padding: '24px',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px',
              textAlign: 'center'
            },
            tablet: {},
            mobile: {}
          },
          children: [
            {
              type: 'h3',
              content: 'Feature 2',
              styles: {
                desktop: { fontSize: '24px', marginBottom: '12px' },
                tablet: {},
                mobile: {}
              },
              children: []
            },
            {
              type: 'p',
              content: 'Description of feature 2',
              styles: {
                desktop: { fontSize: '14px', color: '#666' },
                tablet: {},
                mobile: {}
              },
              children: []
            }
          ]
        },
        {
          type: 'div',
          content: '',
          styles: {
            desktop: {
              padding: '24px',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px',
              textAlign: 'center'
            },
            tablet: {},
            mobile: {}
          },
          children: [
            {
              type: 'h3',
              content: 'Feature 3',
              styles: {
                desktop: { fontSize: '24px', marginBottom: '12px' },
                tablet: {},
                mobile: {}
              },
              children: []
            },
            {
              type: 'p',
              content: 'Description of feature 3',
              styles: {
                desktop: { fontSize: '14px', color: '#666' },
                tablet: {},
                mobile: {}
              },
              children: []
            }
          ]
        }
      ]
    }
  },
  {
    type: 'form',
    label: 'Form',
    icon: <ArrowRight size={20} />,
    template: {
      type: 'form',
      content: '',
      styles: {
        desktop: {
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          maxWidth: '400px',
          padding: '24px',
          backgroundColor: '#ffffff',
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        },
        tablet: {},
        mobile: {}
      },
      children: [
        {
          type: 'input',
          content: '',
          styles: {
            desktop: {
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px'
            },
            tablet: {},
            mobile: {}
          },
          attributes: {
            type: 'text',
            placeholder: 'Name',
            'aria-label': 'Name'
          },
          children: []
        },
        {
          type: 'input',
          content: '',
          styles: {
            desktop: {
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px'
            },
            tablet: {},
            mobile: {}
          },
          attributes: {
            type: 'email',
            placeholder: 'Email',
            'aria-label': 'Email'
          },
          children: []
        },
        {
          type: 'textarea',
          content: '',
          styles: {
            desktop: {
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px',
              minHeight: '100px',
              resize: 'vertical'
            },
            tablet: {},
            mobile: {}
          },
          attributes: {
            placeholder: 'Message',
            'aria-label': 'Message'
          },
          children: []
        },
        {
          type: 'button',
          content: 'Submit',
          styles: {
            desktop: {
              padding: '12px',
              backgroundColor: '#0d6efd',
              color: '#ffffff',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer'
            },
            tablet: {},
            mobile: {}
          },
          attributes: {
            type: 'submit'
          },
          children: []
        }
      ]
    }
  }
]

function DraggableComponent({ component }: { component: ComponentTemplate }) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'COMPONENT',
    item: { template: component.template },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging()
    })
  }))

  return (
    <div
      ref={drag as any}
      className={`flex items-center gap-3 p-3 bg-[var(--bg-primary)] hover:bg-[var(--bg-tertiary)] rounded-lg cursor-move transition-all border border-[var(--border-color)] ${
        isDragging ? 'opacity-50' : ''
      }`}
      role="button"
      aria-label={`Drag ${component.label} component`}
      tabIndex={0}
    >
      <div className="text-[var(--accent)]">{component.icon}</div>
      <span className="text-sm font-medium">{component.label}</span>
    </div>
  )
}

export default function ComponentLibrary() {
  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold text-[var(--text-secondary)] uppercase mb-3">
        Basic Elements
      </h3>
      {components.slice(0, 5).map(component => (
        <DraggableComponent key={component.type} component={component} />
      ))}

      <h3 className="text-xs font-semibold text-[var(--text-secondary)] uppercase mb-3 mt-6">
        Components
      </h3>
      {components.slice(5).map(component => (
        <DraggableComponent key={component.type} component={component} />
      ))}
    </div>
  )
}
