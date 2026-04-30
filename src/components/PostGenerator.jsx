import { useState } from 'react'

const NAVY = '#0D1B3E'
const GOLD = '#C9A84C'
const GOLD_LIGHT = '#F0D080'

const DEFAULT = {
  weekly: {
    date: '2025年6月1日（日）', venue: '東京・阪神', count: 8,
    races: [
      { race: '東京1R', horse: 'サンプルスター', sire: 'キタサンブラック', time: '1:36.2', last3f: '33.8', comment: '好位から抜け出し完勝。動きが違う' },
      { race: '東京2R', horse: 'ゴールドフラッシュ', sire: 'モーリス', time: '1:22.1', last3f: '33.2', comment: '出遅れから豪快な差し切り。末脚えぐい' },
      { race: '阪神3R', horse: 'ネイビードリーム', sire: 'ハービンジャー', time: '1:50.3', last3f: '34.6', comment: '稍重でも全く動じず。パワー型' },
    ],
    pick: 'サンプルスター', pick_comment: '好位抜け出しの横綱競馬。次走は要注目',
  },
  sire: {
    week: '6月第1週', total_races: 8,
    ranking: [
      { rank:1, sire:'キタサンブラック', wins:3, runs:5, win_pct:'60.0', up_pct:'40.0' },
      { rank:2, sire:'モーリス',         wins:2, runs:4, win_pct:'50.0', up_pct:'50.0' },
      { rank:3, sire:'エピファネイア',   wins:1, runs:6, win_pct:'16.7', up_pct:'33.3' },
      { rank:4, sire:'ハービンジャー',   wins:1, runs:3, win_pct:'33.3', up_pct:'33.3' },
      { rank:5, sire:'ロードカナロア',   wins:0, runs:4, win_pct:'0.0',  up_pct:'25.0' },
    ],
  },
  pickup: {
    horse: 'サンプルスター', race: '東京1R 2歳新馬', date: '2025年6月1日',
    sire: 'キタサンブラック', dam_sire: 'ディープインパクト',
    time: '1:36.2', last3f: '33.8', pass: '3-3-2', jockey: 'C.ルメール', weight: '468kg',
    rating: 'A',
    tags: ['好位差し', '末脚鋭い', '血統◎', '次走期待'],
    comment: '好位3番手追走から直線でスムーズに抜け出し。上がり33.8秒は同日最速。父キタサンブラック×母父ディープインパクトという黄金配合。次走以降の重賞戦線でも楽しみな存在。',
  },
}

function WeeklyCard({ d }) {
  return (
    <div style={{ width:600, background:'linear-gradient(160deg,#0a1628,#0D1B3E,#162040)', borderRadius:16, overflow:'hidden', position:'relative', fontFamily:"'Noto Serif JP',serif", boxShadow:'0 20px 60px rgba(0,0,0,0.6)' }}>
      <div style={{ position:'absolute', top:0, left:0, right:0, height:3, background:`linear-gradient(90deg,transparent,${GOLD},${GOLD_LIGHT},${GOLD},transparent)` }} />
      <div style={{ padding:'28px 32px 20px', borderBottom:`1px solid ${GOLD}30` }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
          <div>
            <div style={{ fontSize:11, color:GOLD, letterSpacing:'0.2em', marginBottom:6 }}>WEEKLY REPORT</div>
            <div style={{ fontSize:22, fontWeight:'bold', color:'#fff', lineHeight:1.3 }}>{d.date}<br/><span style={{ color:GOLD }}>新馬戦レポート</span></div>
          </div>
          <div style={{ textAlign:'right' }}>
            <div style={{ fontSize:11, color:'#aaa' }}>開催</div>
            <div style={{ fontSize:15, color:GOLD_LIGHT, fontWeight:'bold' }}>{d.venue}</div>
            <div style={{ fontSize:28, fontWeight:'bold', color:GOLD, marginTop:4 }}>{d.count}<span style={{ fontSize:13, color:'#aaa' }}>R</span></div>
          </div>
        </div>
      </div>
      <div style={{ padding:'16px 32px' }}>
        <div style={{ fontSize:10, color:GOLD, letterSpacing:'0.15em', marginBottom:12 }}>── RACE RESULTS ──</div>
        {d.races.map((r,i) => (
          <div key={i} style={{ display:'flex', gap:12, alignItems:'flex-start', padding:'10px 0', borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ minWidth:72, fontSize:11, color:GOLD_LIGHT, paddingTop:2 }}>{r.race}</div>
            <div style={{ flex:1 }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:3 }}>
                <span style={{ fontSize:15, fontWeight:'bold', color:'#fff' }}>🥇 {r.horse}</span>
                <span style={{ fontSize:11, color:GOLD, background:`${GOLD}18`, padding:'2px 7px', borderRadius:4 }}>{r.sire}</span>
              </div>
              <div style={{ display:'flex', gap:14, fontSize:11, color:'#aaa' }}><span>⏱ {r.time}</span><span>上がり {r.last3f}</span></div>
              <div style={{ fontSize:11, color:'#8ca0c0', marginTop:3 }}>💬 {r.comment}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ margin:'0 32px 28px', background:`linear-gradient(135deg,${GOLD}15,${GOLD}08)`, border:`1px solid ${GOLD}50`, borderRadius:10, padding:'14px 18px' }}>
        <div style={{ fontSize:10, color:GOLD, letterSpacing:'0.15em', marginBottom:8 }}>🔥 今週の注目馬</div>
        <div style={{ fontSize:17, fontWeight:'bold', color:GOLD_LIGHT }}>{d.pick}</div>
        <div style={{ fontSize:12, color:'#bbb', marginTop:4 }}>{d.pick_comment}</div>
      </div>
      <div style={{ padding:'10px 32px 16px', borderTop:`1px solid ${GOLD}20`, display:'flex', justifyContent:'space-between' }}>
        <div style={{ fontSize:10, color:'#555' }}>🏇 2歳戦データベース</div>
        <div style={{ fontSize:10, color:GOLD }}>#新馬戦 #2歳戦 #競馬</div>
      </div>
    </div>
  )
}

function SireCard({ d }) {
  const medal = ['🥇','🥈','🥉','4️⃣','5️⃣']
  const barColors = [GOLD,'#C0C0C0','#CD7F32','#4a90d9','#7f8c8d']
  return (
    <div style={{ width:600, background:'linear-gradient(170deg,#060e20,#0D1B3E,#0a1525)', borderRadius:16, overflow:'hidden', fontFamily:"'Noto Serif JP',serif", boxShadow:'0 20px 60px rgba(0,0,0,0.7)', position:'relative' }}>
      <div style={{ position:'absolute', top:0, left:0, right:0, height:3, background:`linear-gradient(90deg,transparent,${GOLD},${GOLD_LIGHT},${GOLD},transparent)` }} />
      <div style={{ padding:'28px 32px 18px', textAlign:'center', borderBottom:`1px solid ${GOLD}25` }}>
        <div style={{ fontSize:11, color:GOLD, letterSpacing:'0.25em', marginBottom:8 }}>SIRE RANKING</div>
        <div style={{ fontSize:24, fontWeight:'bold', color:'#fff' }}>種牡馬別成績</div>
        <div style={{ fontSize:13, color:GOLD_LIGHT, marginTop:4 }}>{d.week} ／ {d.total_races}レース集計</div>
      </div>
      <div style={{ padding:'20px 32px 24px' }}>
        {d.ranking.map((s,i) => (
          <div key={i} style={{ marginBottom: i<d.ranking.length-1?16:0, background:i===0?`linear-gradient(90deg,${GOLD}18,transparent)`:'transparent', borderRadius:8, padding:'10px 12px', border:i===0?`1px solid ${GOLD}35`:'1px solid transparent' }}>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:7 }}>
              <span style={{ fontSize:18, minWidth:28 }}>{medal[i]}</span>
              <span style={{ fontSize:17, fontWeight:'bold', color:i===0?GOLD_LIGHT:'#ddd', flex:1 }}>{s.sire}</span>
              <div style={{ textAlign:'right' }}>
                <span style={{ fontSize:22, fontWeight:'bold', color:i===0?GOLD:'#bbb' }}>{s.wins}</span>
                <span style={{ fontSize:11, color:'#666' }}>勝</span>
                <span style={{ fontSize:12, color:'#777', marginLeft:6 }}>/{s.runs}戦</span>
              </div>
            </div>
            <div style={{ display:'flex', gap:16 }}>
              {[['勝率',s.win_pct,barColors[i]],['勝ち上がり率',s.up_pct,'#2ecc71']].map(([l,v,c])=>(
                <div key={l} style={{ flex:1 }}>
                  <div style={{ fontSize:10, color:'#666', marginBottom:3 }}>{l}</div>
                  <div style={{ background:'rgba(255,255,255,0.06)', borderRadius:4, height:6, overflow:'hidden' }}>
                    <div style={{ width:`${v}%`, height:'100%', background:c, borderRadius:4 }} />
                  </div>
                  <div style={{ fontSize:11, color:c, marginTop:2, fontWeight:'bold' }}>{v}%</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ padding:'10px 32px 16px', borderTop:`1px solid ${GOLD}20`, display:'flex', justifyContent:'space-between' }}>
        <div style={{ fontSize:10, color:'#555' }}>🏇 2歳戦データベース</div>
        <div style={{ fontSize:10, color:GOLD }}>#種牡馬 #新馬戦 #競馬データ</div>
      </div>
    </div>
  )
}

function PickupCard({ d }) {
  return (
    <div style={{ width:600, background:'linear-gradient(145deg,#080f22,#0D1B3E,#0e1e3a)', borderRadius:16, overflow:'hidden', fontFamily:"'Noto Serif JP',serif", boxShadow:'0 20px 60px rgba(0,0,0,0.7)', position:'relative' }}>
      <div style={{ position:'absolute', top:0, left:0, right:0, height:3, background:`linear-gradient(90deg,transparent,${GOLD},${GOLD_LIGHT},${GOLD},transparent)` }} />
      <div style={{ position:'absolute', right:-40, top:-40, width:200, height:200, borderRadius:'50%', background:`radial-gradient(circle,${GOLD}12 0%,transparent 70%)`, pointerEvents:'none' }} />
      <div style={{ padding:'28px 32px 0' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
          <div>
            <div style={{ fontSize:11, color:GOLD, letterSpacing:'0.2em', marginBottom:6 }}>🔥 PICK UP</div>
            <div style={{ fontSize:28, fontWeight:'bold', color:'#fff', lineHeight:1.2 }}>{d.horse}</div>
            <div style={{ fontSize:13, color:'#8a9fc0', marginTop:5 }}>{d.race} ／ {d.date}</div>
          </div>
          <div style={{ width:56, height:56, borderRadius:'50%', background:`linear-gradient(135deg,${GOLD},${GOLD_LIGHT})`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:26, fontWeight:'bold', color:NAVY, boxShadow:`0 0 20px ${GOLD}60` }}>{d.rating}</div>
        </div>
      </div>
      <div style={{ margin:'20px 32px 0', background:`${GOLD}12`, border:`1px solid ${GOLD}30`, borderRadius:8, padding:'10px 16px', display:'flex', gap:24 }}>
        <div><div style={{ fontSize:10, color:'#666', marginBottom:2 }}>父</div><div style={{ fontSize:14, fontWeight:'bold', color:GOLD_LIGHT }}>{d.sire}</div></div>
        <div style={{ width:1, background:`${GOLD}30` }} />
        <div><div style={{ fontSize:10, color:'#666', marginBottom:2 }}>母父</div><div style={{ fontSize:14, fontWeight:'bold', color:GOLD_LIGHT }}>{d.dam_sire}</div></div>
      </div>
      <div style={{ margin:'16px 32px 0', display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr', gap:10 }}>
        {[['⏱ タイム',d.time],['🔥 上がり3F',d.last3f],['📍 通過順',d.pass],['⚖️ 馬体重',d.weight]].map(([l,v])=>(
          <div key={l} style={{ background:'rgba(255,255,255,0.04)', borderRadius:8, padding:'10px 8px', textAlign:'center', border:'1px solid rgba(255,255,255,0.07)' }}>
            <div style={{ fontSize:10, color:'#666', marginBottom:4 }}>{l}</div>
            <div style={{ fontSize:14, fontWeight:'bold', color:'#ddd' }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ margin:'14px 32px 0', display:'flex', gap:6, flexWrap:'wrap' }}>
        {d.tags.map(t=><span key={t} style={{ fontSize:11, background:`${GOLD}20`, border:`1px solid ${GOLD}40`, color:GOLD_LIGHT, padding:'3px 10px', borderRadius:20 }}>#{t}</span>)}
      </div>
      <div style={{ margin:'16px 32px 24px', background:'rgba(255,255,255,0.03)', borderLeft:`3px solid ${GOLD}`, borderRadius:'0 8px 8px 0', padding:'12px 16px' }}>
        <div style={{ fontSize:10, color:GOLD, marginBottom:6 }}>📝 注目ポイント</div>
        <div style={{ fontSize:13, color:'#bbb', lineHeight:1.7 }}>{d.comment}</div>
      </div>
      <div style={{ padding:'0 32px 20px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div style={{ fontSize:12, color:'#aaa' }}>鞍上：<span style={{ color:'#fff', fontWeight:'bold' }}>{d.jockey}</span></div>
        <div style={{ fontSize:10, color:GOLD }}>#注目馬 #新馬戦 #競馬</div>
      </div>
      <div style={{ padding:'10px 32px 14px', borderTop:`1px solid ${GOLD}20`, display:'flex', justifyContent:'space-between' }}>
        <div style={{ fontSize:10, color:'#555' }}>🏇 2歳戦データベース</div>
        <div style={{ fontSize:10, color:'#555' }}>スクショ・シェア歓迎</div>
      </div>
    </div>
  )
}

const TEXTS = {
  weekly: d => `🏇 ${d.date} 新馬戦まとめ\n\n今週は${d.venue}で${d.count}レース施行。\n全レースを追いかけたので結果と感想をまとめます👇\n\n🔥 今週の注目馬：${d.pick}\n${d.pick_comment}\n\n詳細は画像で↓\n\n#新馬戦 #2歳戦 #競馬 #競馬好きと繋がりたい`,
  sire:   d => `📊 種牡馬ランキング更新【${d.week}】\n\n新馬戦${d.total_races}レース集計しました。\n今週のトップは${d.ranking[0].sire}！勝率${d.ranking[0].win_pct}%は圧巻。\n\n全ランキングは画像で↓\n勝ち上がり率まで追いかけてます🔍\n\n#種牡馬 #新馬戦データ #競馬 #競馬分析`,
  pickup: d => `🔥 注目馬ピックアップ\n\n【${d.horse}】${d.race}\n\n父${d.sire}×母父${d.dam_sire}という配合。\n上がり${d.last3f}秒は同日No.1タイム。\n\n個人的評価：${d.rating}ランク\n次走以降も絶対に目を離せない一頭です👁️\n\n#注目馬 #新馬戦 #競馬 #穴馬`,
}

export default function PostGenerator() {
  const [type, setType] = useState('weekly')
  const [copied, setCopied] = useState(false)

  const text = TEXTS[type](DEFAULT[type])

  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div style={{ minHeight:'100vh', background:'#060d1a', fontFamily:"'Noto Serif JP',serif", color:'#fff', padding:'24px 16px' }}>
      <div style={{ textAlign:'center', marginBottom:28 }}>
        <div style={{ fontSize:13, color:GOLD, letterSpacing:'0.2em', marginBottom:6 }}>POST GENERATOR</div>
        <div style={{ fontSize:22, fontWeight:'bold', color:'#fff' }}>X投稿フォーマット</div>
        <div style={{ fontSize:12, color:'#666', marginTop:4 }}>画像＋テキストのセットを生成</div>
      </div>
      <div style={{ display:'flex', justifyContent:'center', gap:10, marginBottom:28, flexWrap:'wrap' }}>
        {[['weekly','📅 週末まとめ'],['sire','🏆 種牡馬ランキング'],['pickup','🔥 注目馬ピックアップ']].map(([t,l])=>(
          <button key={t} onClick={()=>setType(t)} style={{ padding:'10px 20px', borderRadius:8, fontWeight:'bold', fontSize:13, background:type===t?GOLD:'transparent', color:type===t?NAVY:GOLD, border:`1px solid ${GOLD}`, transition:'all 0.2s' }}>{l}</button>
        ))}
      </div>
      <div style={{ maxWidth:640, margin:'0 auto' }}>
        <div style={{ fontSize:11, color:GOLD, letterSpacing:'0.1em', marginBottom:6 }}>── 投稿画像プレビュー（スクショ用）</div>
        <div style={{ overflowX:'auto', marginBottom:20 }}>
          <div style={{ display:'inline-block' }}>
            {type==='weekly' && <WeeklyCard d={DEFAULT.weekly} />}
            {type==='sire'   && <SireCard   d={DEFAULT.sire} />}
            {type==='pickup' && <PickupCard d={DEFAULT.pickup} />}
          </div>
        </div>
        <div style={{ fontSize:11, color:GOLD, letterSpacing:'0.1em', marginBottom:6 }}>── 投稿テキスト</div>
        <div style={{ background:'rgba(255,255,255,0.04)', border:`1px solid ${GOLD}30`, borderRadius:10, padding:16, marginBottom:10 }}>
          <pre style={{ margin:0, fontSize:13, color:'#ccc', lineHeight:1.8, whiteSpace:'pre-wrap', fontFamily:"'Noto Serif JP',serif" }}>{text}</pre>
        </div>
        <button onClick={handleCopy} style={{ width:'100%', padding:12, background:copied?'#2ecc71':GOLD, color:NAVY, border:'none', borderRadius:8, fontWeight:'bold', fontSize:14, transition:'all 0.2s' }}>
          {copied ? '✅ コピーしました！' : '📋 テキストをコピー'}
        </button>
        <div style={{ marginTop:20, background:'rgba(255,255,255,0.03)', border:`1px solid ${GOLD}20`, borderRadius:8, padding:'12px 16px' }}>
          <div style={{ fontSize:11, color:GOLD, marginBottom:8 }}>📌 使い方</div>
          <div style={{ fontSize:12, color:'#888', lineHeight:1.8 }}>
            1. 画像エリアをスクリーンショット → Xに添付<br/>
            2. テキストをコピー → Xの投稿欄に貼り付け<br/>
            3. 実際のデータに合わせてテキストを微修正してポスト
          </div>
        </div>
      </div>
    </div>
  )
}
