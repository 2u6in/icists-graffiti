import { useEffect, useState } from 'react';
import StatusBar from './components/StatusBar';
import TabBar from './components/TabBar';
import HomeTab from './screens/HomeTab';
import StoreTab from './screens/StoreTab';
import ResultsTab from './screens/ResultsTab';
import MeTab from './screens/MeTab';
import ScanFlow from './screens/ScanFlow';
import AnalyzingFlow from './screens/AnalyzingFlow';

/** How long the simulated lab analysis runs before the report lands. */
const ANALYSIS_MS = 10000;

export default function App() {
  const [tab, setTab] = useState('home');
  const [flow, setFlow] = useState(null); // null | 'scan' | 'analyzing'
  const [plan, setPlan] = useState('quarter');
  const [sel, setSel] = useState(0);
  const [metric, setMetric] = useState(2);
  const [showNew, setShowNew] = useState(false);

  // Analysis finishes on its own and drops the user into the new report.
  useEffect(() => {
    if (flow !== 'analyzing') return;
    const id = setTimeout(() => {
      setFlow(null);
      setTab('results');
      setSel(0);
      setShowNew(true);
    }, ANALYSIS_MS);
    return () => clearTimeout(id);
  }, [flow]);

  const goTab = (next) => {
    setFlow(null);
    setTab(next);
  };

  const openSession = (i) => {
    setFlow(null);
    setTab('results');
    setSel(i);
  };

  return (
    <div className="stage">
      <div className="phone">
        <div className="screen">
          {flow === 'scan' && <ScanFlow onClose={() => goTab('home')} onRecognized={() => setFlow('analyzing')} />}
          {flow === 'analyzing' && <AnalyzingFlow onBackground={() => goTab('home')} />}

          {!flow && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', background: '#F3F0E9' }}>
              <StatusBar />

              <main style={{ flex: 1, overflow: 'auto', padding: '8px 18px 12px' }}>
                {/* Keying on the tab replays the staggered card entrance. */}
                {tab === 'home' && <HomeTab key="home" onOpenSession={openSession} />}
                {tab === 'store' && <StoreTab key="store" plan={plan} onPickPlan={setPlan} />}
                {tab === 'results' && (
                  <ResultsTab
                    key="results"
                    sel={sel}
                    metric={metric}
                    showNew={showNew && sel === 0}
                    onPickSession={setSel}
                    onPickMetric={setMetric}
                  />
                )}
                {tab === 'me' && <MeTab key="me" />}
              </main>

              <TabBar tab={tab} onSelect={goTab} onScan={() => setFlow('scan')} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
