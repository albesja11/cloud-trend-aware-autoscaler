import type {Tab} from '../types';

interface HeaderProps{
    tab: Tab;
    onTabChange: (tab: Tab) => void;
}

export function Header({tab, onTabChange}: HeaderProps) {
    return(
        <header className="Header">
            <h1>Autoscaler Dashboard</h1>
            <nav className = "nav">
              <button className={tab === 'live' ? 'active' : ''} onClick={() => onTabChange('live')}>Live View</button>
              <button className={tab === 'results' ? 'active' : ''} onClick={() => onTabChange('results')}>Results</button>
            </nav>
        </header>
    )
}