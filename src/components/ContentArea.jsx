import { useRef, useEffect, useCallback } from 'react'
import gsap from 'gsap'
import ThesisView from '../views/ThesisView'
import SignalView from '../views/SignalView'
import TeamView from '../views/TeamView'
import WorkView from '../views/WorkView'
import JoinView from '../views/JoinView'
import ReachView from '../views/ReachView'

const viewComponents = {
  THESIS: ThesisView,
  SIGNAL: SignalView,
  TEAM: TeamView,
  WORK: WorkView,
  JOIN: JoinView,
  REACH: ReachView,
}

export default function ContentArea({ activeView, detailItem, onDetailOpen, onDetailClose }) {
  const containerRef = useRef(null)
  const prevViewRef = useRef(activeView)

  useEffect(() => {
    if (prevViewRef.current !== activeView) {
      const el = containerRef.current
      if (!el) return
      // Animate in
      gsap.fromTo(
        el.children,
        { x: 30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.3, ease: 'power2.out', stagger: 0.04 }
      )
      prevViewRef.current = activeView
    }
  }, [activeView])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    if (detailItem !== null) {
      gsap.fromTo(
        el.children,
        { x: 30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.3, ease: 'power2.out', stagger: 0.04 }
      )
    }
  }, [detailItem])

  const ViewComponent = viewComponents[activeView]

  return (
    <div
      ref={containerRef}
      className="h-full overflow-y-auto overflow-x-hidden p-6 md:p-8 scrollbar-thin"
    >
      <ViewComponent
        detailItem={detailItem}
        onDetailOpen={onDetailOpen}
        onDetailClose={onDetailClose}
      />
    </div>
  )
}
