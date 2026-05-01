import { useState } from 'react'
import './App.css'

// Fisher-Yates shuffle で 1-100 の重複なし乱数配列を生成
function generateNumbers(count) {
  const pool = Array.from({ length: 100 }, (_, i) => i + 1)
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, count)
}

const PHASES = {
  SETUP: 'setup',
  DEAL: 'deal',
  DONE: 'done',
}

export default function App() {
  const [phase, setPhase] = useState(PHASES.SETUP)
  const [playerCount, setPlayerCount] = useState(4)
  const [numbers, setNumbers] = useState([])
  const [currentPlayer, setCurrentPlayer] = useState(0)   // 何番目のプレイヤーか
  const [revealed, setRevealed] = useState(false)          // 今のプレイヤーが番号を見ているか
  const [myNumber, setMyNumber] = useState(null)

  // ゲーム開始
  function handleStart() {
    const nums = generateNumbers(playerCount)
    setNumbers(nums)
    setCurrentPlayer(0)
    setRevealed(false)
    setMyNumber(null)
    setPhase(PHASES.DEAL)
  }

  // 番号を表示
  function handleReveal() {
    setMyNumber(numbers[currentPlayer])
    setRevealed(true)
  }

  // 番号を隠して次のプレイヤーへ渡す
  function handleNext() {
    const next = currentPlayer + 1
    if (next >= playerCount) {
      setPhase(PHASES.DONE)
    } else {
      setCurrentPlayer(next)
      setRevealed(false)
      setMyNumber(null)
    }
  }

  // リセット
  function handleReset() {
    setPhase(PHASES.SETUP)
    setNumbers([])
    setCurrentPlayer(0)
    setRevealed(false)
    setMyNumber(null)
  }

  return (
    <div className="app">
      {/* ヘッダー */}
      <header className="header">
        <div className="logo">
          <span className="logo-i">i</span>
          <span className="logo-t">t</span>
          <span className="logo-o">o</span>
        </div>
        <p className="header-sub">乱数ジェネレーター</p>
      </header>

      <main className="main">

        {/* ===== SETUP フェーズ ===== */}
        {phase === PHASES.SETUP && (
          <div className="card setup-card">
            <h2 className="card-title">プレイヤー人数を選択</h2>
            <p className="card-desc">1〜100の重複なし番号を配ります</p>

            <div className="player-selector">
              <button
                className="adj-btn"
                onClick={() => setPlayerCount(c => Math.max(2, c - 1))}
                aria-label="減らす"
              >−</button>
              <div className="player-count">
                <span className="count-num">{playerCount}</span>
                <span className="count-label">人</span>
              </div>
              <button
                className="adj-btn"
                onClick={() => setPlayerCount(c => Math.min(100, c + 1))}
                aria-label="増やす"
              >＋</button>
            </div>

            {/* クイック選択 */}
            <div className="quick-select">
              {[3, 4, 5, 6, 7, 8].map(n => (
                <button
                  key={n}
                  className={`quick-btn ${playerCount === n ? 'active' : ''}`}
                  onClick={() => setPlayerCount(n)}
                >{n}人</button>
              ))}
            </div>

            <button className="primary-btn" onClick={handleStart}>
              ゲームスタート 🎲
            </button>
          </div>
        )}

        {/* ===== DEAL フェーズ ===== */}
        {phase === PHASES.DEAL && (
          <div className="card deal-card">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${(currentPlayer / playerCount) * 100}%` }}
              />
            </div>
            <p className="progress-text">{currentPlayer} / {playerCount} 人完了</p>

            <div className="player-badge">
              プレイヤー {currentPlayer + 1}
            </div>

            {!revealed ? (
              <>
                <div className="secret-zone">
                  <div className="secret-icon">🙈</div>
                  <p className="secret-msg">
                    プレイヤー {currentPlayer + 1} さん、<br />
                    端末を受け取ったら<br />タップして番号を確認
                  </p>
                </div>
                <button className="reveal-btn" onClick={handleReveal}>
                  タップして番号を見る
                </button>
              </>
            ) : (
              <>
                <div className="number-zone">
                  <div className="number-label">あなたの番号</div>
                  <div className="number-display">{myNumber}</div>
                  <div className="number-hint">この番号は秘密！</div>
                </div>
                <button className="next-btn" onClick={handleNext}>
                  {currentPlayer + 1 < playerCount
                    ? `確認した！次のプレイヤーへ →`
                    : '全員完了！'}
                </button>
              </>
            )}
          </div>
        )}

        {/* ===== DONE フェーズ ===== */}
        {phase === PHASES.DONE && (
          <div className="card done-card">
            <div className="done-icon">🎉</div>
            <h2 className="done-title">全員に番号を配りました！</h2>
            <p className="done-desc">
              それぞれの番号を胸に秘めて<br />ゲームを楽しんでください！
            </p>

            <div className="rules-box">
              <h3 className="rules-title">ゲームのルール</h3>
              <ul className="rules-list">
                <li>自分の番号は<strong>絶対に見せない</strong></li>
                <li>番号が表す「大きさ」だけをヒントに話す</li>
                <li>みんなで相談して<strong>小さい順</strong>に並ぼう</li>
                <li>1〜100のどこかだとは言える</li>
              </ul>
            </div>

            <button className="primary-btn" onClick={handleReset}>
              もう一度プレイ 🎲
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
