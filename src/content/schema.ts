import { z } from 'zod'
import type {
  BuildPhasesContent,
  CurrentStatusContent,
  Decision,
  DemoChaptersContent,
  DemoEnvironmentContent,
  DemoEnvironmentItem,
  DemoListContent,
  DemoVideoContent,
  FlowNode,
  HealthRecordEvent,
  MvpCapabilityGroup,
  MvpTodayContent,
  PageFrontmatter,
  Phase,
  PositioningColumn,
  ProductHeroContent,
  ProductDecisionsContent,
  ProductLoopContent,
  ProductPositioningContent,
  ProductRoadmapContent,
  ProductSolutionContent,
  Roadmap,
  Scenario,
  ScenarioUniverseContent,
  SectionHeader,
  ProcessFlowContent,
  ProcessStep,
  SafetyBoundaryContent,
  SolutionLayer,
  TechnicalArchitectureContent,
  TechnicalLayer,
  TrustArchitectureContent,
  TrustLayer,
  ValidationFinding,
  ValidationFindingsContent,
  VideoChapter,
} from './types'

const nonEmptyString = z.string().trim().min(1)

export const scenarioStatusSchema = z.enum(['core', 'mvp', 'future'])
export const scenarioSizeSchema = z.enum(['small', 'medium', 'large'])

export const scenarioSchema: z.ZodType<Scenario> = z
  .object({
    title: nonEmptyString,
    description: nonEmptyString,
    status: scenarioStatusSchema,
    size: scenarioSizeSchema,
  })
  .strict()

export const decisionSchema: z.ZodType<Decision> = z
  .object({
    id: nonEmptyString,
    title: nonEmptyString,
    problem: nonEmptyString,
    decision: nonEmptyString,
    reason: nonEmptyString,
    impact: nonEmptyString,
  })
  .strict()

export const phaseSchema: z.ZodType<Phase> = z
  .object({
    id: nonEmptyString,
    title: nonEmptyString,
    subtitle: nonEmptyString,
    goal: nonEmptyString,
    outcomes: z.array(nonEmptyString),
    decision: nonEmptyString,
    status: nonEmptyString,
  })
  .strict()

export const roadmapSchema: z.ZodType<Roadmap> = z
  .object({
    now: z.array(nonEmptyString),
    next: z.array(nonEmptyString),
    later: z.array(nonEmptyString),
  })
  .strict()

export const videoChapterSchema: z.ZodType<VideoChapter> = z
  .object({
    time: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
  })
  .strict()

export const videoStatusSchema = z.enum(['placeholder', 'ready'])

export const sectionHeaderSchema: z.ZodType<SectionHeader> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
  })
  .strict()

export const healthRecordEventSchema: z.ZodType<HealthRecordEvent> = z
  .object({
    title: nonEmptyString,
    kind: nonEmptyString,
    description: nonEmptyString,
  })
  .strict()

export const productHeroSchema: z.ZodType<ProductHeroContent> = z
  .object({
    eyebrow: nonEmptyString,
    meta: nonEmptyString,
    visualTitle: nonEmptyString,
    visualDescription: nonEmptyString,
    visualStatus: nonEmptyString,
    events: z.array(healthRecordEventSchema).min(1),
  })
  .strict()

export const scenarioUniverseSchema: z.ZodType<ScenarioUniverseContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    statusLabels: z
      .object({
        core: nonEmptyString,
        mvp: nonEmptyString,
        future: nonEmptyString,
      })
      .strict(),
    scenarios: z.array(scenarioSchema).min(1),
  })
  .strict()

export const positioningColumnSchema: z.ZodType<PositioningColumn> = z
  .object({
    title: nonEmptyString,
    type: z.enum(['is-not', 'is']),
    items: z.array(nonEmptyString).min(1),
  })
  .strict()

export const productPositioningSchema: z.ZodType<ProductPositioningContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    callout: nonEmptyString,
    columns: z.array(positioningColumnSchema).length(2),
  })
  .strict()

export const solutionLayerSchema: z.ZodType<SolutionLayer> = z
  .object({
    title: nonEmptyString,
    subtitle: nonEmptyString,
    description: nonEmptyString,
    items: z.array(nonEmptyString).min(1),
  })
  .strict()

export const productSolutionSchema: z.ZodType<ProductSolutionContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    flowLabel: nonEmptyString,
    layers: z.array(solutionLayerSchema).length(3),
  })
  .strict()

export const mvpCapabilityGroupSchema: z.ZodType<MvpCapabilityGroup> = z
  .object({
    title: nonEmptyString,
    status: z.enum(['current', 'future']),
    note: nonEmptyString,
    items: z.array(nonEmptyString).min(1),
  })
  .strict()

export const mvpTodaySchema: z.ZodType<MvpTodayContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    groups: z.array(mvpCapabilityGroupSchema).length(2),
  })
  .strict()

export const productRoadmapSchema: z.ZodType<ProductRoadmapContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    futureNotice: nonEmptyString,
    labels: z
      .object({
        now: nonEmptyString,
        next: nonEmptyString,
        later: nonEmptyString,
      })
      .strict(),
    roadmap: roadmapSchema,
  })
  .strict()

export const flowNodeSchema: z.ZodType<FlowNode> = z
  .object({
    title: nonEmptyString,
    description: nonEmptyString,
  })
  .strict()

export const productLoopSchema: z.ZodType<ProductLoopContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    nodes: z.array(flowNodeSchema).min(1),
  })
  .strict()

export const trustLayerSchema: z.ZodType<TrustLayer> = z
  .object({
    id: nonEmptyString,
    label: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    status: z.enum(['evidence', 'candidate', 'trusted', 'derived']),
  })
  .strict()

export const trustArchitectureSchema: z.ZodType<TrustArchitectureContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    statement: nonEmptyString,
    trustedNote: nonEmptyString,
    layers: z.array(trustLayerSchema).min(1),
  })
  .strict()

export const technicalLayerSchema: z.ZodType<TechnicalLayer> = z
  .object({
    title: nonEmptyString,
    technology: nonEmptyString,
    description: nonEmptyString,
  })
  .strict()

export const technicalArchitectureSchema: z.ZodType<TechnicalArchitectureContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    dataLabel: nonEmptyString,
    dataValue: nonEmptyString,
    dataDescription: nonEmptyString,
    boundariesLabel: nonEmptyString,
    boundaries: z.array(nonEmptyString).min(1),
    layers: z.array(technicalLayerSchema).min(1),
  })
  .strict()

export const productDecisionsSchema: z.ZodType<ProductDecisionsContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    problemLabel: nonEmptyString,
    decisionLabel: nonEmptyString,
    reasonLabel: nonEmptyString,
    impactLabel: nonEmptyString,
    decisions: z.array(decisionSchema).min(1),
  })
  .strict()

export const safetyBoundarySchema: z.ZodType<SafetyBoundaryContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    canTitle: nonEmptyString,
    cannotTitle: nonEmptyString,
    can: z.array(nonEmptyString).min(1),
    cannot: z.array(nonEmptyString).min(1),
  })
  .strict()

export const buildPhasesSchema: z.ZodType<BuildPhasesContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    phaseLabel: nonEmptyString,
    goalLabel: nonEmptyString,
    outcomesLabel: nonEmptyString,
    decisionLabel: nonEmptyString,
    phases: z.array(phaseSchema).min(1),
  })
  .strict()

export const processStepSchema: z.ZodType<ProcessStep> = z
  .object({
    title: nonEmptyString,
    description: nonEmptyString,
  })
  .strict()

export const processFlowSchema: z.ZodType<ProcessFlowContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    callout: nonEmptyString,
    steps: z.array(processStepSchema).min(1),
  })
  .strict()

export const validationFindingSchema: z.ZodType<ValidationFinding> = z
  .object({
    id: nonEmptyString,
    title: nonEmptyString,
    classification: z.enum([
      'observed',
      'observed-with-future-validation',
    ]),
    summary: nonEmptyString,
    result: nonEmptyString,
    details: z.array(nonEmptyString).min(1),
  })
  .strict()

export const validationFindingsSchema: z.ZodType<ValidationFindingsContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    observedLabel: nonEmptyString,
    futureValidationLabel: nonEmptyString,
    resultLabel: nonEmptyString,
    findings: z.array(validationFindingSchema).min(1),
  })
  .strict()

export const currentStatusSchema: z.ZodType<CurrentStatusContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    phaseLabel: nonEmptyString,
    nextLabel: nonEmptyString,
    next: z.array(nonEmptyString).min(1),
  })
  .strict()

export const demoVideoSchema: z.ZodType<DemoVideoContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    coverTitle: nonEmptyString,
    coverDescription: nonEmptyString,
    videoPath: nonEmptyString,
    flow: z.array(nonEmptyString).min(1),
  })
  .strict()

export const demoChaptersSchema: z.ZodType<DemoChaptersContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    chapters: z.array(videoChapterSchema).min(1),
  })
  .strict()

export const demoEnvironmentItemSchema: z.ZodType<DemoEnvironmentItem> = z
  .object({
    title: nonEmptyString,
    description: nonEmptyString,
  })
  .strict()

export const demoEnvironmentSchema: z.ZodType<DemoEnvironmentContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    dataLabel: nonEmptyString,
    dataValue: nonEmptyString,
    items: z.array(demoEnvironmentItemSchema).min(1),
  })
  .strict()

export const demoListSchema: z.ZodType<DemoListContent> = z
  .object({
    eyebrow: nonEmptyString,
    title: nonEmptyString,
    description: nonEmptyString,
    futureNotice: nonEmptyString.optional(),
    items: z.array(nonEmptyString).min(1),
  })
  .strict()

export const pageFrontmatterSchema: z.ZodType<PageFrontmatter> = z
  .object({
    page: z.enum([
      'product-story',
      'architecture-decisions',
      'build-process',
      'mvp-demo',
    ]),
    title: nonEmptyString,
    subtitle: nonEmptyString,
    description: nonEmptyString,
    status: nonEmptyString.optional(),
    videoStatus: videoStatusSchema.optional(),
  })
  .strict()

function getValueAtPath(value: unknown, path: readonly PropertyKey[]) {
  return path.reduce<unknown>((current, key) => {
    if (current === null || typeof current !== 'object') {
      return undefined
    }

    return Reflect.get(current, key)
  }, value)
}

function formatFieldPath(path: readonly PropertyKey[]) {
  return path.reduce<string>((result, part) => {
    if (typeof part === 'number') {
      return `${result}[${part}]`
    }

    return result ? `${result}.${String(part)}` : String(part)
  }, '')
}

function formatAllowedValues(issue: z.core.$ZodIssue) {
  if (issue.code === 'invalid_value' && 'values' in issue) {
    return Array.from(issue.values, (value) => JSON.stringify(value)).join(', ')
  }

  return issue.message
}

export class ContentSchemaError extends Error {
  constructor(fileName: string, details: string) {
    super(`[Content Schema Error] ${fileName}\n${details}`)
    this.name = 'ContentSchemaError'
  }
}

export function parseContentSchema<T>(
  schema: z.ZodType<T>,
  value: unknown,
  fileName: string,
  fieldPrefix = '',
): T {
  const result = schema.safeParse(value)

  if (result.success) {
    return result.data
  }

  const details = result.error.issues
    .map((issue) => {
      const issuePath = formatFieldPath(issue.path)
      const field = [fieldPrefix, issuePath].filter(Boolean).join('.') || '(root)'
      const currentValue = getValueAtPath(value, issue.path)

      return [
        `Field: ${field}`,
        `Invalid value: ${JSON.stringify(currentValue)}`,
        `Allowed: ${formatAllowedValues(issue)}`,
      ].join('\n')
    })
    .join('\n\n')

  throw new ContentSchemaError(fileName, details)
}
