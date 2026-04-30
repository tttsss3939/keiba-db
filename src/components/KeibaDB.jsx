import { useState, useMemo, useEffect } from 'react'

const NAVY = '#0D1B3E'
const GOLD = '#C9A84C'
const GOLD_LIGHT = '#F0D080'
const HEADER_BG = '#1A2F5A'
const ALT = 'rgba(255,255,255,0.04)'

const SAMPLE_DATA = [
  { race_id:'2025_0601_Tokyo_01', date:'2025/06/01', venue:'東京', race_no:'1R', race_name:'2歳新馬', distance:1600, surface:'芝', condition:'良', finish:1, horse:'サンプルスター', sex:'牡', sire:'キタサンブラック', dam:'', dam_sire:'ディープインパクト', time:'1:36.2', last3f:33.8, pass:'3-3-2', jockey:'ルメール', trainer:'国枝栄', weight:468, win_flag:'Y', win_date:'2025/07/13' },
  { race_id:'2025_0601_Tokyo_01', date:'2025/06/01', venue:'東京', race_no:'1R', race_name:'2歳新馬', distance:1600, surface:'芝', condition:'良', finish:2, horse:'テストホース', sex:'牝', sire:'エピファネイア', dam:'', dam_sire:'ハーツクライ', time:'1:36.5', last3f:34.1, pass:'1-1-1', jockey:'川田将雅', trainer:'藤原英昭', weight:452, win_flag:'N', win_date:'' },
  { race_id:'2025_0601_Tokyo_02', date:'2025/06/01', venue:'東京', race_no:'2R', race_name:'2歳新馬', distance:1400, surface:'芝', condition:'良', finish:1, horse:'ゴールドフラッシュ', sex:'牡', sire:'モーリス', dam:'', dam_sire:'キングカメハメハ', time:'1:22.1', last3f:33.2, pass:'2-2-1', jockey:'戸崎圭太', trainer:'堀宣行', weight:474, win_flag:'Y', win_date:'2025/07/06' },
  { race_id:'2025_0601_Tokyo_02', date:'2025/06/01', venue:'東京', race_no:'2R', race_name:'2歳新馬', distance:1400, surface:'芝', condition:'良', finish:2, horse:'シルバーウィング', sex:'牝', sire:'ロードカナロア', dam:'', dam_sire:'ディープインパクト', time:'1:22.4', last3f:33.5, pass:'4-4-3', jockey:'横山武史', trainer:'木村哲也', weight:446, win_flag:'Y', win_date:'2025/08/03' },
  { race_id:'2025_0608_Hanshin_03', date:'2025/06/08', venue:'阪神', race_no:'3R', race_name:'2歳新馬', distance:1800, surface:'芝', condition:'稍重', finish:1, horse:'ネイビードリーム', sex:'牡', sire:'ハービンジャー', dam:'', dam_sire:'ステイゴールド', time:'1:50.3', last3f:34.6, pass:'5-5-4', jockey:'武豊', trainer:'池江泰寿', weight:490, win_flag:'N', win_date:'' },
]

const STORAGE_KEY = 'keibadb_v1'

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return SAMPLE_DATA
}

function saveData(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)) } catch {}
}

const thS = { background: HEADER_BG, color: GOLD, padding: '8px 10px', fontSize: 11, fontWeight: 'bold', textAlign: 'center', whiteSpace: 'nowrap', borderBottom: `2px solid ${GOLD}` }
const tdS = (i) => ({ padding: '7px 10px', fontSize: 12, color: '#ccd', background: i % 2 === 0 ? ALT : 'transparent', textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', whiteSpace: 'nowrap' })

export default function KeibaDB() {
  const [data, setData] = useState(loadData)
  const [tab, setTab] = useState('search')
  const [qHorse, setQHorse] = useState('')
  const [qRace, setQRace] = useState('')
  const [qSire, setQSire] = useState('')
  const [csv, setCsv] = useState('')
  const [msg, setMsg] = useState('')

  useEffect(() => { saveData(data) }, [data])

  const filtered = useMemo(() => data.filter(r =>
    r.horse.includes(qHorse) &&
    (r.race_name.includes(qRace) || r.venue.includes(qRace) || r.date.includes(qRace)) &&
    (qSire === '' || r.sire.includes(qSire))
  ), [data, qHorse, qRace, qSire])

  const sireStats = useMemo(() => {
    const m = {}
    data.forEach(r => {
      if (!r.sire) return
      if (!m[r.sire]) m[r.sire] = { sire: r.sire, runs: 0, wins: 0, top3: 0, winUp: 0 }
      m[r.sire].runs++
      if (r.finish === 1) m[r.sire].wins++
      if (r.finish <= 3) m[r.sire].top3++
      if (r.win_flag === 'Y') m[r.sire].winUp++
    })
    return Object.values(m).sort((a, b) => b.wins - a.wins || b.winUp - a.winUp)
  }, [data])

  const raceLevel = useMemo(() => {
    const m = {}
    data.forEach(r => {
      if (!m[r.race_id]) m[r.race_id] = { race_id: r.race_id, date: r.date, venue: r.venue, race_name: r.race_name, distance: r.distance, surface: r.surface, total: 0, winUp: 0 }
      m[r.race_id].total++
      if (r.win_flag === 'Y') m[r.race_id].winUp++
    })
    return Object.values(m).map(r => ({ ...r, rate: r.total > 0 ? r.winUp / r.total : 0 })).sort((a, b) => b.rate - a.rate)
  }, [data])

  const handleImport = () => {
    try {
      const lines = csv.trim().split('\n').filter(l => l.trim())
      const rows = []
      lines.forEach(line => {
        const c = line.split(',')
        if (c.length < 20 || c[0].startsWith('race_id')) return
        rows.push({
          race_id: c[0]?.trim(), date: c[1]?.trim(), venue: c[2]?.trim(),
          race_no: c[3]?.trim(), race_name: c[4]?.trim(), distance: parseInt(c[5]) || 0,
          surface: c[6]?.trim(), condition: c[7]?.trim(), finish: parseInt(c[8]) || 0,
          horse: c[9]?.trim(), sex: c[10]?.trim(), sire: c[11]?.trim() || '',
          dam: c[12]?.trim() || '', dam_sire: c[13]?.trim() || '',
          time: c[14]?.trim(), last3f: parseFloat(c[15]) || 0,
          pass: c[16]?.trim(), jockey: c[17]?.trim(), trainer: c[18]?.trim(),
          weight: parseInt(c[19]) || 0, win_flag: c[20]?.trim() || 'N',
          win_date: c[21]?.trim() || ''
        })
      })
      if (rows.length === 0) { setMsg('⚠️ 有効なデータが見つかりませんでした'); return }
      setData(prev => [...prev, ...rows])
      setMsg(`✅ ${rows.length}行を追加・保存しました`)
      setCsv('')
    } catch { setMsg('⚠️ 読み込みエラー') }
  }

  const handleReset = () => {
    if (window.confirm('全データをサンプルデータにリセットしますか？')) {
      setData(SAMPLE_DATA)
      setMsg('🔄 リセットしました')
    }
  }

  const handleWinFlag = (horse, raceId) => {
    const date = window.prompt(`${horse} の勝ち上がり日を入力（例：2025/07/13）`)
    if (!date) return
    setData(prev => prev.map(r =>
      r.horse === horse && r.race_id === raceId ? { ...r, win_flag: 'Y', win_date: date } : r
    ))
  }

  const pct = (n, d) => d > 0 ? (n / d * 100).toFixed(1) + '%' : '-'
  const levelColor = r => r >= 0.4 ? '#f1c40f' : r >= 0.25 ? '#2ecc71' : r >= 0.1 ? '#3498db' : '#7f8c8d'
  const levelLabel = r => r >= 0.4 ? '🔥 超ハイレベル' : r >= 0.25 ? '⭐ ハイレベル' : r >= 0.1 ? '📊 標準' : '通常'

  const inS = {
    background: 'rgba(255,255,255,0.06)', border: `1px solid ${GOLD}40`,
    borderRadius: 6, color: '#fff', padding: '8px 12px', fontSize: 13,
    outline: 'none', width: '100%',
  }
  const tabS = (t) => ({
    padding: '10px 16px', background: tab === t ? GOLD : 'transparent',
    color: tab === t ? NAVY : GOLD, border: `1px solid ${GOLD}`,
    borderRadius: 6, fontWeight: 'bold', fontSize: 12, transition: 'all 0.2s',
  })

  return (
    <div style={{ minHeight: '100vh', background: NAVY }}>
      {/* ヘッダー */}
      <div style={{ background: 'linear-gradient(135deg, #0D1B3E, #1A2F5A)', borderBottom: `2px solid ${GOLD}`, padding: '20px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 'bold', color: GOLD, fontFamily: "'Noto Serif JP', serif" }}>2歳戦データベース</div>
            <div style={{ fontSize: 11, color: GOLD_LIGHT, opacity: 0.7, marginTop: 2 }}>
              {data.length}件収録 ／ 勝ち上がり {data.filter(r => r.win_flag === 'Y').length}頭
              <span style={{ marginLeft: 10, color: '#2ecc71' }}>● localStorage保存中</span>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
          {[['search','🔍 検索'], ['sire','🏆 種牡馬'], ['level','📊 レースレベル'], ['import','📥 データ追加']].map(([t, l]) => (
            <button key={t} style={tabS(t)} onClick={() => setTab(t)}>{l}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: '20px 16px', maxWidth: 960, margin: '0 auto' }}>

        {/* 検索 */}
        {tab === 'search' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 14 }}>
              {[['🐴 馬名', qHorse, setQHorse], ['🏟️ レース・場所・日付', qRace, setQRace], ['👨‍👦 種牡馬', qSire, setQSire]].map(([ph, v, s]) => (
                <div key={ph}>
                  <div style={{ fontSize: 10, color: GOLD_LIGHT, marginBottom: 4 }}>{ph}</div>
                  <input style={inS} placeholder="絞り込み..." value={v} onChange={e => s(e.target.value)} />
                </div>
              ))}
            </div>
            <div style={{ fontSize: 11, color: '#666', marginBottom: 10 }}>{filtered.length}件ヒット</div>
            <div style={{ overflowX: 'auto', borderRadius: 8, border: `1px solid ${GOLD}30` }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr>
                  {['日付','場所','レース','距','着','馬名','性','父','母父','タイム','上がり','騎手','勝ち上がり','操作'].map(h => <th key={h} style={thS}>{h}</th>)}
                </tr></thead>
                <tbody>
                  {filtered.slice(0, 100).map((r, i) => (
                    <tr key={i}>
                      <td style={tdS(i)}>{r.date}</td>
                      <td style={tdS(i)}>{r.venue}</td>
                      <td style={{ ...tdS(i), textAlign: 'left', maxWidth: 120 }}>{r.race_name}</td>
                      <td style={tdS(i)}>{r.distance}</td>
                      <td style={{ ...tdS(i), color: r.finish === 1 ? GOLD : r.finish <= 3 ? '#2ecc71' : '#ccd', fontWeight: r.finish === 1 ? 'bold' : 'normal' }}>{r.finish}</td>
                      <td style={{ ...tdS(i), textAlign: 'left', fontWeight: 'bold', color: '#fff' }}>{r.horse}</td>
                      <td style={tdS(i)}>{r.sex}</td>
                      <td style={{ ...tdS(i), color: GOLD_LIGHT }}>{r.sire || '-'}</td>
                      <td style={tdS(i)}>{r.dam_sire || '-'}</td>
                      <td style={tdS(i)}>{r.time}</td>
                      <td style={tdS(i)}>{r.last3f}</td>
                      <td style={tdS(i)}>{r.jockey}</td>
                      <td style={{ ...tdS(i), color: r.win_flag === 'Y' ? '#2ecc71' : '#666', fontSize: 11 }}>
                        {r.win_flag === 'Y' ? `✅ ${r.win_date}` : '－'}
                      </td>
                      <td style={tdS(i)}>
                        {r.win_flag !== 'Y' && (
                          <button onClick={() => handleWinFlag(r.horse, r.race_id)} style={{
                            fontSize: 10, padding: '2px 8px', background: 'transparent',
                            border: `1px solid ${GOLD}60`, color: GOLD, borderRadius: 4,
                          }}>勝ち上がり✓</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 種牡馬 */}
        {tab === 'sire' && (
          <div>
            <div style={{ fontSize: 12, color: GOLD_LIGHT, opacity: 0.7, marginBottom: 14 }}>種牡馬別成績ランキング</div>
            <div style={{ overflowX: 'auto', borderRadius: 8, border: `1px solid ${GOLD}30` }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr>
                  {['#','種牡馬','出走','勝利','勝率','複勝','複勝率','勝ち上がり','勝ち上がり率'].map(h => <th key={h} style={thS}>{h}</th>)}
                </tr></thead>
                <tbody>
                  {sireStats.map((s, i) => (
                    <tr key={i}>
                      <td style={{ ...tdS(i), color: i === 0 ? GOLD : i === 1 ? '#C0C0C0' : i === 2 ? '#CD7F32' : '#ccd', fontWeight: i < 3 ? 'bold' : 'normal' }}>
                        {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
                      </td>
                      <td style={{ ...tdS(i), textAlign: 'left', fontWeight: 'bold', color: GOLD_LIGHT, fontSize: 13 }}>{s.sire}</td>
                      <td style={tdS(i)}>{s.runs}</td>
                      <td style={{ ...tdS(i), color: s.wins > 0 ? '#f1c40f' : '#ccd', fontWeight: s.wins > 0 ? 'bold' : 'normal' }}>{s.wins}</td>
                      <td style={{ ...tdS(i), color: s.wins / s.runs >= 0.3 ? '#f1c40f' : s.wins / s.runs >= 0.15 ? '#2ecc71' : '#ccd' }}>{pct(s.wins, s.runs)}</td>
                      <td style={tdS(i)}>{s.top3}</td>
                      <td style={tdS(i)}>{pct(s.top3, s.runs)}</td>
                      <td style={{ ...tdS(i), color: s.winUp > 0 ? '#2ecc71' : '#ccd' }}>{s.winUp}</td>
                      <td style={{ ...tdS(i), color: s.winUp / s.runs >= 0.3 ? '#2ecc71' : '#ccd', fontWeight: 'bold' }}>{pct(s.winUp, s.runs)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* レースレベル */}
        {tab === 'level' && (
          <div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
              {[['🔥 超ハイレベル','40%以上','#f1c40f'],['⭐ ハイレベル','25〜39%','#2ecc71'],['📊 標準','10〜24%','#3498db'],['通常','10%未満','#7f8c8d']].map(([l, p, c]) => (
                <div key={l} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${c}40`, borderRadius: 6, padding: '5px 12px', fontSize: 11 }}>
                  <span style={{ color: c, fontWeight: 'bold' }}>{l}</span>
                  <span style={{ color: '#888', marginLeft: 6 }}>{p}</span>
                </div>
              ))}
            </div>
            <div style={{ overflowX: 'auto', borderRadius: 8, border: `1px solid ${GOLD}30` }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr>
                  {['日付','場所','レース名','距離','芝ダ','出走','勝ち上がり','勝ち上がり率','認定'].map(h => <th key={h} style={thS}>{h}</th>)}
                </tr></thead>
                <tbody>
                  {raceLevel.map((r, i) => (
                    <tr key={i}>
                      <td style={tdS(i)}>{r.date}</td>
                      <td style={tdS(i)}>{r.venue}</td>
                      <td style={{ ...tdS(i), textAlign: 'left' }}>{r.race_name}</td>
                      <td style={tdS(i)}>{r.distance}m</td>
                      <td style={{ ...tdS(i), color: r.surface === '芝' ? '#2ecc71' : '#e67e22' }}>{r.surface}</td>
                      <td style={tdS(i)}>{r.total}</td>
                      <td style={{ ...tdS(i), color: r.winUp > 0 ? '#2ecc71' : '#ccd' }}>{r.winUp}</td>
                      <td style={{ ...tdS(i), color: levelColor(r.rate), fontWeight: 'bold', fontSize: 15 }}>{(r.rate * 100).toFixed(1)}%</td>
                      <td style={{ ...tdS(i), color: levelColor(r.rate), fontSize: 11 }}>{levelLabel(r.rate)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* データ追加 */}
        {tab === 'import' && (
          <div>
            <div style={{ fontSize: 13, color: GOLD_LIGHT, marginBottom: 6 }}>ClaudeのCSV出力をここに貼り付けてください</div>
            <div style={{ fontSize: 11, color: '#888', marginBottom: 12, lineHeight: 1.7 }}>
              ヘッダー行は自動スキップ。複数レース分まとめて貼り付けOK。<br />
              <span style={{ color: '#2ecc71' }}>データはlocalStorageに自動保存されます。</span>
            </div>
            <textarea style={{ ...inS, minHeight: 160, resize: 'vertical', lineHeight: 1.5 }}
              placeholder={'race_id,開催日,開催場所,...\n2025_0601_Tokyo_01,2025/06/01,...'}
              value={csv} onChange={e => setCsv(e.target.value)} />
            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <button onClick={handleImport} style={{
                flex: 1, background: GOLD, color: NAVY, border: 'none', borderRadius: 8,
                padding: '12px', fontWeight: 'bold', fontSize: 14,
              }}>📥 DBに追加する</button>
              <button onClick={handleReset} style={{
                padding: '12px 20px', background: 'transparent', color: '#e74c3c',
                border: '1px solid #e74c3c', borderRadius: 8, fontSize: 13,
              }}>🔄 リセット</button>
            </div>
            {msg && <div style={{ marginTop: 10, fontSize: 13, color: msg.startsWith('✅') || msg.startsWith('🔄') ? '#2ecc71' : '#e74c3c' }}>{msg}</div>}

            <div style={{ marginTop: 24, background: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: 14, border: `1px solid ${GOLD}20` }}>
              <div style={{ fontSize: 12, color: GOLD, fontWeight: 'bold', marginBottom: 8 }}>📋 CSVフォーマット（列順）</div>
              <div style={{ fontSize: 11, color: '#888', lineHeight: 2, fontFamily: 'monospace' }}>
                race_id, 開催日, 開催場所, レース番号, レース名, 距離, 芝ダート, 馬場状態,<br />
                着順, 馬名, 性別, 父, 母, 母父, タイム, 上がり3F, 通過順,<br />
                騎手, 調教師, 馬体重, 勝ち上がりFlag, 勝ち上がり日
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
