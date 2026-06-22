import { useState, useCallback } from 'react'
import StatusBar from './components/StatusBar'
import Sidebar from './components/Sidebar'
import TickerBar from './components/TickerBar'
import ContentArea from './components/ContentArea'
import DataPanel from './components/DataPanel'
import { arrangements } from './data/content'

export default function App() {
  const [activeView, setActiveView] = useState('THESIS')
  const [detailItem, setDetailItem] = useState(null)

  const handleViewChange = useCallback((view) => {
    setDetailItem(null)
    setActiveView(view)
  }, [])

  const handleDetailOpen = useCallback((item) => {
    setDetailItem(item)
  }, [])

  const handleDetailClose = useCallback(() => {
    setDetailItem(null)
  }, [])

  return (
    <div className="flex flex-col h-full w-full bg-bg">
      <StatusBar />

      <div className="flex flex-1 min-h-0">
        {/* Sidebar - desktop only */}
        <div className="hidden md:block">
          <Sidebar activeView={activeView} onViewChange={handleViewChange} />
        </div>

        {/* Main viewport */}
        <div className="flex flex-1 min-w-0 border-t border-border">
          {/* Content area */}
          <div className="flex-1 min-w-0 md:w-[62%] md:flex-none border-r border-border">
            <ContentArea
              activeView={activeView}
              detailItem={detailItem}
              onDetailOpen={handleDetailOpen}
              onDetailClose={handleDetailClose}
            />
          </div>

          {/* Data panel - desktop only */}
          <div className="hidden md:flex md:w-[38%] flex-col">
            <DataPanel
              activeView={activeView}
              arrangement={arrangements[activeView]}
            />
          </div>
        </div>
      </div>

      {/* Ticker bar - desktop only */}
      <div className="hidden md:block">
        <TickerBar />
      </div>

      {/* Mobile bottom tab bar */}
      <div className="md:hidden">
        <Sidebar activeView={activeView} onViewChange={handleViewChange} mobile />
      </div>
    </div>
  )
}
