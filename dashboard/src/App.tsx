import { useState } from 'react';
import { Header } from './components/Header';
import { LiveView } from './components/LiveView';
import { ResultsView } from './components/ResultsView';
import { useStatus } from './useStatus';
import type { Tab } from './types';
import './App.css';

function App() {
  const [tab, setTab] = useState<Tab>('live');
  const poll = useStatus();

  return (
    <>
      <Header tab={tab} onTabChange={setTab} />
      <main className="content">
        {tab === 'live' ? <LiveView poll={poll} /> : <ResultsView />}
      </main>
    </>
  );
}

export default App;
