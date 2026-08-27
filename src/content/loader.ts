import { parse as parseYaml } from 'yaml'
import { contentMap } from './contentMap'
import {
  buildPhasesSchema,
  ContentSchemaError,
  currentStatusSchema,
  demoChaptersSchema,
  demoEnvironmentSchema,
  demoListSchema,
  demoVideoSchema,
  mvpTodaySchema,
  pageFrontmatterSchema,
  parseContentSchema,
  processFlowSchema,
  productDecisionsSchema,
  productHeroSchema,
  productLoopSchema,
  productPositioningSchema,
  productRoadmapSchema,
  productSolutionSchema,
  safetyBoundarySchema,
  scenarioSchema,
  scenarioUniverseSchema,
  technicalArchitectureSchema,
  trustArchitectureSchema,
  validationFindingsSchema,
  videoStatusSchema,
} from './schema'
import type {
  ArchitectureContent,
  BuildContent,
  ContentSection,
  ContentSource,
  DemoContent,
  PageContent,
  PageId,
  ProductStoryContent,
  Scenario,
} from './types'

const sectionHeadingPattern = /^##\s+([a-z0-9-]+)\s*$/gm
const itemHeadingPattern = /^###\s+(.+?)\s*$/gm

function parseMarkdownDocument(markdown: string, fileName: string) {
  const frontmatterMatch = markdown.match(
    /^---\s*\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)([\s\S]*)$/,
  )

  if (!frontmatterMatch) {
    throw new ContentSchemaError(
      fileName,
      'Field: frontmatter\nInvalid value: missing or malformed\nAllowed: YAML enclosed by opening and closing --- lines',
    )
  }

  try {
    return {
      data: parseYaml(frontmatterMatch[1]) as unknown,
      content: frontmatterMatch[2],
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)

    throw new ContentSchemaError(
      fileName,
      `Field: frontmatter\nInvalid value: malformed YAML\nAllowed: valid YAML\nDetails: ${message}`,
    )
  }
}

function parseSections(source: ContentSource, markdownBody: string) {
  const matches = Array.from(markdownBody.matchAll(sectionHeadingPattern))
  const sections: Record<string, ContentSection> = {}

  for (const [index, match] of matches.entries()) {
    const id = match[1]
    const nextMatch = matches[index + 1]
    const bodyStart = (match.index ?? 0) + match[0].length
    const bodyEnd = nextMatch?.index ?? markdownBody.length

    if (!source.allowedSections.includes(id)) {
      throw new ContentSchemaError(
        source.fileName,
        [
          'Field: sections',
          `Invalid value: ${JSON.stringify(id)}`,
          `Allowed: ${source.allowedSections.map((item) => JSON.stringify(item)).join(', ')}`,
        ].join('\n'),
      )
    }

    if (sections[id]) {
      throw new ContentSchemaError(
        source.fileName,
        `Field: sections.${id}\nInvalid value: duplicate section\nAllowed: one section with this id`,
      )
    }

    sections[id] = {
      id,
      body: markdownBody.slice(bodyStart, bodyEnd).trim(),
    }
  }

  for (const requiredSection of source.requiredSections) {
    if (!sections[requiredSection]) {
      throw new ContentSchemaError(
        source.fileName,
        `Field: sections.${requiredSection}\nInvalid value: undefined\nAllowed: required section`,
      )
    }
  }

  return sections
}

function parseFieldValue(itemBody: string, field: string) {
  const match = itemBody.match(new RegExp(`^${field}:\\s*(.+?)\\s*$`, 'm'))
  return match?.[1]
}

interface TitledItem {
  title: string
  body: string
}

function parseTitledItems(section: ContentSection): TitledItem[] {
  const matches = Array.from(section.body.matchAll(itemHeadingPattern))

  return matches.map((match, index) => {
    const nextMatch = matches[index + 1]
    const bodyStart = (match.index ?? 0) + match[0].length
    const bodyEnd = nextMatch?.index ?? section.body.length

    return {
      title: match[1].trim(),
      body: section.body.slice(bodyStart, bodyEnd).trim(),
    }
  })
}

function parseSectionFields(section: ContentSection) {
  const firstItemIndex = section.body.search(itemHeadingPattern)
  const fieldBody = firstItemIndex >= 0 ? section.body.slice(0, firstItemIndex) : section.body

  return parseFields(fieldBody)
}

function parseFields(body: string) {
  return Object.fromEntries(
    Array.from(body.matchAll(/^([a-zA-Z][a-zA-Z0-9]*):\s*(.+?)\s*$/gm), (match) => [
      match[1],
      match[2],
    ]),
  )
}

function parseList(body: string) {
  return Array.from(body.matchAll(/^-\s+(.+?)\s*$/gm), (match) => match[1])
}

function parseInlineList(value: string | undefined) {
  return value
    ?.split(';')
    .map((item) => item.trim())
    .filter(Boolean)
}

function getRequiredSection(
  sections: Readonly<Record<string, ContentSection>>,
  id: string,
  fileName: string,
) {
  const section = sections[id]

  if (!section) {
    throw new ContentSchemaError(
      fileName,
      `Field: sections.${id}\nInvalid value: undefined\nAllowed: required section`,
    )
  }

  return section
}

function parseScenarios(
  section: ContentSection | undefined,
  fileName: string,
): readonly Scenario[] {
  if (!section) {
    return []
  }

  const matches = Array.from(section.body.matchAll(itemHeadingPattern))

  return matches.map((match, index) => {
    const nextMatch = matches[index + 1]
    const bodyStart = (match.index ?? 0) + match[0].length
    const bodyEnd = nextMatch?.index ?? section.body.length
    const itemBody = section.body.slice(bodyStart, bodyEnd).trim()
    const description = itemBody
      .replace(/^status:\s*.+?\s*$/m, '')
      .replace(/^size:\s*.+?\s*$/m, '')
      .trim()

    return parseContentSchema(
      scenarioSchema,
      {
        title: match[1].trim(),
        description,
        status: parseFieldValue(itemBody, 'status'),
        size: parseFieldValue(itemBody, 'size'),
      },
      fileName,
      `scenarios[${index}]`,
    )
  })
}

export function loadPageContent(pageId: PageId): PageContent {
  const source = contentMap[pageId]
  const parsedMarkdown = parseMarkdownDocument(source.markdown, source.fileName)
  const frontmatter = parseContentSchema(
    pageFrontmatterSchema,
    parsedMarkdown.data,
    source.fileName,
    'frontmatter',
  )

  if (frontmatter.page !== pageId) {
    throw new ContentSchemaError(
      source.fileName,
      [
        'Field: frontmatter.page',
        `Invalid value: ${JSON.stringify(frontmatter.page)}`,
        `Allowed: ${JSON.stringify(pageId)}`,
      ].join('\n'),
    )
  }

  const sections = parseSections(source, parsedMarkdown.content)

  return {
    ...frontmatter,
    sections,
    scenarios: parseScenarios(sections.scenarios, source.fileName),
  }
}

export function loadProductStoryContent(): ProductStoryContent {
  const page = loadPageContent('product-story')
  const source = contentMap['product-story']
  const heroSection = getRequiredSection(page.sections, 'hero', source.fileName)
  const scenarioSection = getRequiredSection(
    page.sections,
    'scenarios',
    source.fileName,
  )
  const positioningSection = getRequiredSection(
    page.sections,
    'positioning',
    source.fileName,
  )
  const solutionSection = getRequiredSection(
    page.sections,
    'solution',
    source.fileName,
  )
  const mvpSection = getRequiredSection(
    page.sections,
    'mvp-today',
    source.fileName,
  )
  const roadmapSection = getRequiredSection(
    page.sections,
    'roadmap',
    source.fileName,
  )

  const hero = parseContentSchema(
    productHeroSchema,
    {
      ...parseSectionFields(heroSection),
      events: parseTitledItems(heroSection).map((item) => ({
        title: item.title,
        ...parseFields(item.body),
      })),
    },
    source.fileName,
    'sections.hero',
  )

  const scenarioFields = parseSectionFields(scenarioSection)
  const scenarioUniverse = parseContentSchema(
    scenarioUniverseSchema,
    {
      eyebrow: scenarioFields.eyebrow,
      title: scenarioFields.title,
      description: scenarioFields.description,
      statusLabels: {
        core: scenarioFields.coreLabel,
        mvp: scenarioFields.mvpLabel,
        future: scenarioFields.futureLabel,
      },
      scenarios: [...page.scenarios],
    },
    source.fileName,
    'sections.scenarios',
  )

  const positioning = parseContentSchema(
    productPositioningSchema,
    {
      ...parseSectionFields(positioningSection),
      columns: parseTitledItems(positioningSection).map((item) => ({
        title: item.title,
        ...parseFields(item.body),
        items: parseList(item.body),
      })),
    },
    source.fileName,
    'sections.positioning',
  )

  const solution = parseContentSchema(
    productSolutionSchema,
    {
      ...parseSectionFields(solutionSection),
      layers: parseTitledItems(solutionSection).map((item) => ({
        title: item.title,
        ...parseFields(item.body),
        items: parseList(item.body),
      })),
    },
    source.fileName,
    'sections.solution',
  )

  const mvpToday = parseContentSchema(
    mvpTodaySchema,
    {
      ...parseSectionFields(mvpSection),
      groups: parseTitledItems(mvpSection).map((item) => ({
        title: item.title,
        ...parseFields(item.body),
        items: parseList(item.body),
      })),
    },
    source.fileName,
    'sections.mvp-today',
  )

  const roadmapFields = parseSectionFields(roadmapSection)
  const roadmapItems = parseTitledItems(roadmapSection)
  const [now, next, later] = roadmapItems
  const roadmap = parseContentSchema(
    productRoadmapSchema,
    {
      ...roadmapFields,
      labels: {
        now: now?.title,
        next: next?.title,
        later: later?.title,
      },
      roadmap: {
        now: now ? parseList(now.body) : undefined,
        next: next ? parseList(next.body) : undefined,
        later: later ? parseList(later.body) : undefined,
      },
    },
    source.fileName,
    'sections.roadmap',
  )

  return {
    ...page,
    hero,
    scenarioUniverse,
    positioning,
    solution,
    mvpToday,
    roadmap,
  }
}

export function loadArchitectureContent(): ArchitectureContent {
  const page = loadPageContent('architecture-decisions')
  const source = contentMap['architecture-decisions']
  const loopSection = getRequiredSection(page.sections, 'product-loop', source.fileName)
  const trustSection = getRequiredSection(
    page.sections,
    'trust-architecture',
    source.fileName,
  )
  const technicalSection = getRequiredSection(
    page.sections,
    'technical-architecture',
    source.fileName,
  )
  const decisionsSection = getRequiredSection(
    page.sections,
    'decisions',
    source.fileName,
  )
  const safetySection = getRequiredSection(
    page.sections,
    'ai-safety-boundary',
    source.fileName,
  )

  const productLoop = parseContentSchema(
    productLoopSchema,
    {
      ...parseSectionFields(loopSection),
      nodes: parseTitledItems(loopSection).map((item) => ({
        title: item.title,
        ...parseFields(item.body),
      })),
    },
    source.fileName,
    'sections.product-loop',
  )

  const trustArchitecture = parseContentSchema(
    trustArchitectureSchema,
    {
      ...parseSectionFields(trustSection),
      layers: parseTitledItems(trustSection).map((item) => ({
        title: item.title,
        ...parseFields(item.body),
      })),
    },
    source.fileName,
    'sections.trust-architecture',
  )

  const technicalFields = parseSectionFields(technicalSection)
  const technicalArchitecture = parseContentSchema(
    technicalArchitectureSchema,
    {
      ...technicalFields,
      boundaries: parseInlineList(technicalFields.boundaries),
      layers: parseTitledItems(technicalSection).map((item) => ({
        title: item.title,
        ...parseFields(item.body),
      })),
    },
    source.fileName,
    'sections.technical-architecture',
  )

  const productDecisions = parseContentSchema(
    productDecisionsSchema,
    {
      ...parseSectionFields(decisionsSection),
      decisions: parseTitledItems(decisionsSection).map((item) => ({
        title: item.title,
        ...parseFields(item.body),
      })),
    },
    source.fileName,
    'sections.decisions',
  )

  const safetyFields = parseSectionFields(safetySection)
  const safetyGroups = parseTitledItems(safetySection).map((item) => ({
    title: item.title,
    type: parseFieldValue(item.body, 'type'),
    items: parseList(item.body),
  }))
  const canGroup = safetyGroups.find((group) => group.type === 'can')
  const cannotGroup = safetyGroups.find((group) => group.type === 'cannot')
  const safetyBoundary = parseContentSchema(
    safetyBoundarySchema,
    {
      ...safetyFields,
      canTitle: canGroup?.title,
      cannotTitle: cannotGroup?.title,
      can: canGroup?.items,
      cannot: cannotGroup?.items,
    },
    source.fileName,
    'sections.ai-safety-boundary',
  )

  return {
    ...page,
    productLoop,
    trustArchitecture,
    technicalArchitecture,
    productDecisions,
    safetyBoundary,
  }
}

export function loadBuildContent(): BuildContent {
  const page = loadPageContent('build-process')
  const source = contentMap['build-process']
  const phasesSection = getRequiredSection(page.sections, 'phases', source.fileName)
  const aiCodingSection = getRequiredSection(
    page.sections,
    'ai-coding-management',
    source.fileName,
  )
  const conflictSection = getRequiredSection(
    page.sections,
    'architecture-conflict',
    source.fileName,
  )
  const findingsSection = getRequiredSection(
    page.sections,
    'validation-findings',
    source.fileName,
  )
  const statusSection = getRequiredSection(
    page.sections,
    'current-status',
    source.fileName,
  )

  const phases = parseContentSchema(
    buildPhasesSchema,
    {
      ...parseSectionFields(phasesSection),
      phases: parseTitledItems(phasesSection).map((item) => ({
        title: item.title,
        ...parseFields(item.body),
        outcomes: parseList(item.body),
      })),
    },
    source.fileName,
    'sections.phases',
  )

  const parseProcessFlow = (section: ContentSection, fieldPrefix: string) =>
    parseContentSchema(
      processFlowSchema,
      {
        ...parseSectionFields(section),
        steps: parseTitledItems(section).map((item) => ({
          title: item.title,
          ...parseFields(item.body),
        })),
      },
      source.fileName,
      fieldPrefix,
    )

  const validationFindings = parseContentSchema(
    validationFindingsSchema,
    {
      ...parseSectionFields(findingsSection),
      findings: parseTitledItems(findingsSection).map((item) => ({
        title: item.title,
        ...parseFields(item.body),
        details: parseList(item.body),
      })),
    },
    source.fileName,
    'sections.validation-findings',
  )

  const currentStatus = parseContentSchema(
    currentStatusSchema,
    {
      ...parseSectionFields(statusSection),
      next: parseList(statusSection.body),
    },
    source.fileName,
    'sections.current-status',
  )

  return {
    ...page,
    phases,
    aiCoding: parseProcessFlow(
      aiCodingSection,
      'sections.ai-coding-management',
    ),
    architectureConflict: parseProcessFlow(
      conflictSection,
      'sections.architecture-conflict',
    ),
    validationFindings,
    currentStatus,
  }
}

export function loadDemoContent(): DemoContent {
  const page = loadPageContent('mvp-demo')
  const source = contentMap['mvp-demo']
  const videoSection = getRequiredSection(page.sections, 'video', source.fileName)
  const chaptersSection = getRequiredSection(page.sections, 'chapters', source.fileName)
  const environmentSection = getRequiredSection(
    page.sections,
    'demo-environment',
    source.fileName,
  )
  const capabilitiesSection = getRequiredSection(
    page.sections,
    'capabilities',
    source.fileName,
  )
  const limitationsSection = getRequiredSection(
    page.sections,
    'limitations',
    source.fileName,
  )

  const videoStatus = parseContentSchema(
    videoStatusSchema,
    page.videoStatus,
    source.fileName,
    'frontmatter.videoStatus',
  )
  const video = parseContentSchema(
    demoVideoSchema,
    {
      ...parseSectionFields(videoSection),
      flow: parseList(videoSection.body),
    },
    source.fileName,
    'sections.video',
  )
  const chapters = parseContentSchema(
    demoChaptersSchema,
    {
      ...parseSectionFields(chaptersSection),
      chapters: parseTitledItems(chaptersSection).map((item) => ({
        title: item.title,
        ...parseFields(item.body),
      })),
    },
    source.fileName,
    'sections.chapters',
  )
  const environment = parseContentSchema(
    demoEnvironmentSchema,
    {
      ...parseSectionFields(environmentSection),
      items: parseTitledItems(environmentSection).map((item) => ({
        title: item.title,
        ...parseFields(item.body),
      })),
    },
    source.fileName,
    'sections.demo-environment',
  )
  const parseDemoList = (section: ContentSection, fieldPrefix: string) =>
    parseContentSchema(
      demoListSchema,
      {
        ...parseSectionFields(section),
        items: parseList(section.body),
      },
      source.fileName,
      fieldPrefix,
    )

  return {
    ...page,
    videoStatus,
    video,
    chapters,
    environment,
    validates: parseDemoList(capabilitiesSection, 'sections.capabilities'),
    limitations: parseDemoList(limitationsSection, 'sections.limitations'),
  }
}
