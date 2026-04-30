import { useState } from 'react'
import KeibaDB from './components/KeibaDB.jsx'
import PostGenerator from './components/PostGenerator.jsx'

const NAVY = '#0D1B3E'
const GOLD = '#C9A84C'

export default function App() {
  const [page, setPage] = useState('db')

  return (
    <div style={{ minHeight: '100vh', background: NAVY }}>
      {/* グローバルナビ */}
      <div style={{
        background: 'linear-gradient(90deg, #060e20, #0D1B3E)',
        borderBottom: `1px solid ${GOLD}40`,
        padding: '0 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 0,
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ fontSize: 18, marginRight: 20, padding: '14px 0', color: GOLD, fontFamily: "'Noto Serif JP', serif", fontWeight: 'bold' }}>
          🏇 2歳戦DB
        </div>
        {[['db', '📊 データベース'], ['post', '✏️ 投稿作成']].map(([id, label]) => (
          <button key={id} onClick={() => setPage(id)} style={{
            padding: '16px 20px',
            background: 'transparent',
            color: page === id ? GOLD : '#666',
            border: 'none',
            borderBottom: page === id ? `2px solid ${GOLD}` : '2px solid transparent',
            fontSize: 13,
            fontWeight: page === id ? 'bold' : 'normal',
            transition: 'all 0.2s',
          }}>{label}</button>
        ))}
      </div>

      {page === 'db'   && <KeibaDB />}
      {page === 'post' && <PostGenerator />}
    </div>
  )
}
