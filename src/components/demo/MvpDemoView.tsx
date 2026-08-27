import { useRef, useState } from 'react'
import type { DemoContent, DemoListContent } from '../../content/types'
import { usePageReveal } from '../../hooks/usePageReveal'
import { CaseStudyHero } from '../case-study/CaseStudyHero'
import { CaseStudySectionHeader } from '../case-study/CaseStudySectionHeader'

interface MvpDemoViewProps {
  content: DemoContent
}

function timeToSeconds(time: string) {
  return time
    .split(':')
    .map(Number)
    .reduce((total, part) => total * 60 + part, 0)
}

function DemoListSection({
  content,
  titleId,
  variant,
}: {
  content: DemoListContent
  titleId: string
  variant: 'validates' | 'limitations'
}) {
  return (
    <section
      className={`case-section demo-list-section demo-list-section--${variant}`}
      aria-labelledby={titleId}
    >
      <CaseStudySectionHeader content={content} titleId={titleId} />
      {content.futureNotice ? (
        <p className="demo-list-section__notice">{content.futureNotice}</p>
      ) : null}
      <ol>
        {content.items.map((item, index) => (
          <li key={item}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <p>{item}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function MvpDemoView({ content }: MvpDemoViewProps) {
  const pageRef = usePageReveal()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [activeChapter, setActiveChapter] = useState<string | null>(null)
  const { video, chapters, environment, validates, limitations } = content

  const seekToChapter = (time: string) => {
    if (content.videoStatus !== 'ready' || !videoRef.current) {
      return
    }

    videoRef.current.currentTime = timeToSeconds(time)
    videoRef.current.focus()
    setActiveChapter(time)
  }

  return (
    <div ref={pageRef} className="case-page demo-page">
      <CaseStudyHero content={content} />

      <section className="case-section demo-video" aria-labelledby="demo-video-title">
        <CaseStudySectionHeader content={video} titleId="demo-video-title" />
        <div className="demo-video__frame">
          {content.videoStatus === 'ready' ? (
            <video ref={videoRef} controls preload="metadata" aria-label={video.coverTitle}>
              <source src={video.videoPath} type="video/mp4" />
            </video>
          ) : (
            <div className="demo-cover" role="img" aria-label={video.coverTitle}>
              <div className="demo-cover__heading">
                <span>{content.status}</span>
                <h3>{video.coverTitle}</h3>
                <p>{video.coverDescription}</p>
              </div>
              <ol>
                {video.flow.map((step, index) => (
                  <li key={step}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <strong>{step}</strong>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </section>

      <section className="case-section demo-chapters" aria-labelledby="demo-chapters-title">
        <CaseStudySectionHeader content={chapters} titleId="demo-chapters-title" />
        <ol className="demo-chapters__list">
          {chapters.chapters.map((chapter) => (
            <li key={`${chapter.time}-${chapter.title}`}>
              <button
                type="button"
                className={activeChapter === chapter.time ? 'is-active' : ''}
                disabled={content.videoStatus !== 'ready'}
                onClick={() => seekToChapter(chapter.time)}
              >
                <time>{chapter.time}</time>
                <span>
                  <strong>{chapter.title}</strong>
                  <small>{chapter.description}</small>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </section>

      <section className="case-section demo-environment" aria-labelledby="demo-environment-title">
        <CaseStudySectionHeader content={environment} titleId="demo-environment-title" />
        <div className="demo-environment__data">
          <span>{environment.dataLabel}</span>
          <strong>{environment.dataValue}</strong>
        </div>
        <dl className="demo-environment__grid">
          {environment.items.map((item) => (
            <div key={item.title}>
              <dt>{item.title}</dt>
              <dd>{item.description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <DemoListSection
        content={validates}
        titleId="demo-validates-title"
        variant="validates"
      />
      <DemoListSection
        content={limitations}
        titleId="demo-limitations-title"
        variant="limitations"
      />
    </div>
  )
}
