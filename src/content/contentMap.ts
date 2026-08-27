import productStoryMarkdown from '../../content/page1-product-story.md?raw'
import architectureDecisionsMarkdown from '../../content/page2-architecture-decisions.md?raw'
import buildProcessMarkdown from '../../content/page3-build-process.md?raw'
import mvpDemoMarkdown from '../../content/page4-mvp-demo.md?raw'
import type { ContentSource, PageId } from './types'

export const contentMap = {
  'product-story': {
    fileName: 'content/page1-product-story.md',
    markdown: productStoryMarkdown,
    allowedSections: [
      'hero',
      'positioning',
      'scenarios',
      'solution',
      'mvp-today',
      'roadmap',
    ],
    requiredSections: [
      'hero',
      'scenarios',
      'positioning',
      'solution',
      'mvp-today',
      'roadmap',
    ],
  },
  'architecture-decisions': {
    fileName: 'content/page2-architecture-decisions.md',
    markdown: architectureDecisionsMarkdown,
    allowedSections: [
      'product-loop',
      'trust-architecture',
      'technical-architecture',
      'decisions',
      'ai-safety-boundary',
    ],
    requiredSections: [
      'product-loop',
      'trust-architecture',
      'technical-architecture',
      'decisions',
      'ai-safety-boundary',
    ],
  },
  'build-process': {
    fileName: 'content/page3-build-process.md',
    markdown: buildProcessMarkdown,
    allowedSections: [
      'phases',
      'ai-coding-management',
      'architecture-conflict',
      'validation-findings',
      'current-status',
    ],
    requiredSections: [
      'phases',
      'ai-coding-management',
      'architecture-conflict',
      'validation-findings',
      'current-status',
    ],
  },
  'mvp-demo': {
    fileName: 'content/page4-mvp-demo.md',
    markdown: mvpDemoMarkdown,
    allowedSections: [
      'video',
      'chapters',
      'demo-environment',
      'capabilities',
      'limitations',
    ],
    requiredSections: [
      'video',
      'chapters',
      'demo-environment',
      'capabilities',
      'limitations',
    ],
  },
} satisfies Record<PageId, ContentSource>
