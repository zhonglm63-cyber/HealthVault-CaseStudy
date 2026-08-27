export type ScenarioStatus = 'core' | 'mvp' | 'future'

export type ScenarioSize = 'small' | 'medium' | 'large'

export interface Scenario {
  title: string
  description: string
  status: ScenarioStatus
  size: ScenarioSize
}

export interface Decision {
  id: string
  title: string
  problem: string
  decision: string
  reason: string
  impact: string
}

export interface Phase {
  id: string
  title: string
  subtitle: string
  goal: string
  outcomes: string[]
  decision: string
  status: string
}

export interface Roadmap {
  now: string[]
  next: string[]
  later: string[]
}

export interface VideoChapter {
  time: string
  title: string
  description: string
}

export type VideoStatus = 'placeholder' | 'ready'

export type PageId =
  | 'product-story'
  | 'architecture-decisions'
  | 'build-process'
  | 'mvp-demo'

export interface PageFrontmatter {
  page: PageId
  title: string
  subtitle: string
  description: string
  status?: string
  videoStatus?: VideoStatus
}

export interface ContentSection {
  id: string
  body: string
}

export interface PageContent extends PageFrontmatter {
  sections: Readonly<Record<string, ContentSection>>
  scenarios: readonly Scenario[]
}

export interface SectionHeader {
  eyebrow: string
  title: string
  description: string
}

export interface HealthRecordEvent {
  title: string
  kind: string
  description: string
}

export interface ProductHeroContent {
  eyebrow: string
  meta: string
  visualTitle: string
  visualDescription: string
  visualStatus: string
  events: HealthRecordEvent[]
}

export interface ScenarioStatusLabels {
  core: string
  mvp: string
  future: string
}

export interface ScenarioUniverseContent extends SectionHeader {
  statusLabels: ScenarioStatusLabels
  scenarios: Scenario[]
}

export interface PositioningColumn {
  title: string
  type: 'is-not' | 'is'
  items: string[]
}

export interface ProductPositioningContent extends SectionHeader {
  callout: string
  columns: PositioningColumn[]
}

export interface SolutionLayer {
  title: string
  subtitle: string
  description: string
  items: string[]
}

export interface ProductSolutionContent extends SectionHeader {
  flowLabel: string
  layers: SolutionLayer[]
}

export interface MvpCapabilityGroup {
  title: string
  status: 'current' | 'future'
  note: string
  items: string[]
}

export interface MvpTodayContent extends SectionHeader {
  groups: MvpCapabilityGroup[]
}

export interface ProductRoadmapContent extends SectionHeader {
  futureNotice: string
  labels: {
    now: string
    next: string
    later: string
  }
  roadmap: Roadmap
}

export interface ProductStoryContent extends PageContent {
  hero: ProductHeroContent
  scenarioUniverse: ScenarioUniverseContent
  positioning: ProductPositioningContent
  solution: ProductSolutionContent
  mvpToday: MvpTodayContent
  roadmap: ProductRoadmapContent
}

export interface FlowNode {
  title: string
  description: string
}

export interface ProductLoopContent extends SectionHeader {
  nodes: FlowNode[]
}

export interface TrustLayer {
  id: string
  label: string
  title: string
  description: string
  status: 'evidence' | 'candidate' | 'trusted' | 'derived'
}

export interface TrustArchitectureContent extends SectionHeader {
  statement: string
  trustedNote: string
  layers: TrustLayer[]
}

export interface TechnicalLayer {
  title: string
  technology: string
  description: string
}

export interface TechnicalArchitectureContent extends SectionHeader {
  dataLabel: string
  dataValue: string
  dataDescription: string
  boundariesLabel: string
  boundaries: string[]
  layers: TechnicalLayer[]
}

export interface ProductDecisionsContent extends SectionHeader {
  problemLabel: string
  decisionLabel: string
  reasonLabel: string
  impactLabel: string
  decisions: Decision[]
}

export interface SafetyBoundaryContent extends SectionHeader {
  canTitle: string
  cannotTitle: string
  can: string[]
  cannot: string[]
}

export interface ArchitectureContent extends PageContent {
  productLoop: ProductLoopContent
  trustArchitecture: TrustArchitectureContent
  technicalArchitecture: TechnicalArchitectureContent
  productDecisions: ProductDecisionsContent
  safetyBoundary: SafetyBoundaryContent
}

export interface BuildPhasesContent extends SectionHeader {
  phaseLabel: string
  goalLabel: string
  outcomesLabel: string
  decisionLabel: string
  phases: Phase[]
}

export interface ProcessStep {
  title: string
  description: string
}

export interface ProcessFlowContent extends SectionHeader {
  callout: string
  steps: ProcessStep[]
}

export type FindingClassification =
  | 'observed'
  | 'observed-with-future-validation'

export interface ValidationFinding {
  id: string
  title: string
  classification: FindingClassification
  summary: string
  result: string
  details: string[]
}

export interface ValidationFindingsContent extends SectionHeader {
  observedLabel: string
  futureValidationLabel: string
  resultLabel: string
  findings: ValidationFinding[]
}

export interface CurrentStatusContent extends SectionHeader {
  phaseLabel: string
  nextLabel: string
  next: string[]
}

export interface BuildContent extends PageContent {
  phases: BuildPhasesContent
  aiCoding: ProcessFlowContent
  architectureConflict: ProcessFlowContent
  validationFindings: ValidationFindingsContent
  currentStatus: CurrentStatusContent
}

export interface DemoVideoContent extends SectionHeader {
  coverTitle: string
  coverDescription: string
  videoPath: string
  flow: string[]
}

export interface DemoChaptersContent extends SectionHeader {
  chapters: VideoChapter[]
}

export interface DemoEnvironmentItem {
  title: string
  description: string
}

export interface DemoEnvironmentContent extends SectionHeader {
  dataLabel: string
  dataValue: string
  items: DemoEnvironmentItem[]
}

export interface DemoListContent extends SectionHeader {
  futureNotice?: string
  items: string[]
}

export interface DemoContent extends PageContent {
  videoStatus: VideoStatus
  video: DemoVideoContent
  chapters: DemoChaptersContent
  environment: DemoEnvironmentContent
  validates: DemoListContent
  limitations: DemoListContent
}

export interface ContentSource {
  fileName: string
  markdown: string
  allowedSections: readonly string[]
  requiredSections: readonly string[]
}
