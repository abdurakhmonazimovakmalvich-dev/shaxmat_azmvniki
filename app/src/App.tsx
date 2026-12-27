import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Bell, ChevronDown, Crown, Flag, Gift, Home, History, LayoutGrid,
  LogOut, Menu, Monitor, Puzzle, RotateCcw, Search, Settings,
  Shield, Swords, Trophy, UserRound, Users, Wifi, X
} from 'lucide-react'
import { BrowserRouter, NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Chess } from 'chess.js'
import type { Square } from 'chess.js'
import { Chessboard } from 'react-chessboard'
import './index.css'

const navItems = [
  { to: '/', label: 'Bosh sahifa', icon: Home },
  { to: '/oyin', label: "O'ynash", icon: Swords },
  { to: '/kompyuter', label: 'Kompyuterga qarshi', icon: Monitor },
  { to: '/onlayn', label: "Onlayn o'yin", icon: Wifi },
  { to: '/1ga1', label: '1 ga 1', icon: Users },
  { to: '/masalalar', label: 'Shaxmat masalalari', icon: Puzzle },
  { to: '/tarix', label: "O'yinlar tarixi", icon: History },
  { to: '/reyting', label: 'Reyting', icon: Trophy },
  { to: '/dostlar', label: "Do'stlar", icon: Users },
  { to: '/sozlamalar', label: 'Sozlamalar', icon: Settings },
]

function Avatar({ size = 40 }: { size?: number }) {
  return <div className="avatar" style={{ width: size, height: size }}><span>SA</span></div>
}

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      {open && <button className="sidebar-backdrop" onClick={onClose} aria-label="Menyuni yopish" />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Crown size={22} /></div>
          <div><strong>CHESS</strong><span>ARENA</span></div>
          <button className="icon-button sidebar-close" onClick={onClose}><X size={19} /></button>
        </div>
        <nav className="sidebar-nav">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={onClose} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Icon size={19} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="mini-profile">
            <Avatar size={36} />
            <div><b>Sardor A.</b><span>1 284 reyting</span></div>
            <ChevronDown size={16} />
          </div>
        </div>
      </aside>
    </>
  )
}

function Header({ onMenu }: { onMenu: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  return (
    <header className="topbar">
      <button className="icon-button menu-button" onClick={onMenu} aria-label="Menyu"><Menu size={21} /></button>
      <label className="search"><Search size={17} /><input placeholder="O'yinchilarni izlash" /><kbd>⌘ K</kbd></label>
      <div className="header-actions">
        <button className="icon-button notification" aria-label="Bildirishnomalar"><Bell size={19} /><i /></button>
        <div className="profile-wrap">
          <button className="profile-button" onClick={() => setMenuOpen(!menuOpen)}>
            <Avatar size={34} /><div><b>Sardor A.</b><span>1 284</span></div><ChevronDown size={15} />
          </button>
          {menuOpen && (
            <div className="profile-menu">
              <button onClick={() => { navigate('/profil'); setMenuOpen(false) }}><UserRound size={16} />Profil</button>
              <button onClick={() => { navigate('/sozlamalar'); setMenuOpen(false) }}><Settings size={16} />Sozlamalar</button>
              <button onClick={() => { navigate('/kirish'); setMenuOpen(false) }}><LogOut size={16} />Chiqish</button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-shell">
        <Header onMenu={() => setSidebarOpen(true)} />
        <AnimatePresence mode="wait">
          <motion.main key={location.pathname} className="page" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .18 }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/oyin" element={<GamePage mode="bot" />} />
              <Route path="/kompyuter" element={<GamePage mode="bot" />} />
              <Route path="/onlayn" element={<GamePage mode="local" />} />
              <Route path="/1ga1" element={<GamePage mode="local" />} />
              <Route path="/masalalar" element={<Puzzles />} />
              <Route path="/tarix" element={<HistoryPage />} />
              <Route path="/reyting" element={<Leaderboard />} />
              <Route path="/dostlar" element={<Friends />} />
              <Route path="/sozlamalar" element={<SettingsPage />} />
              <Route path="/profil" element={<Profile />} />
              <Route path="/kirish" element={<AuthPage mode="login" />} />
              <Route path="/royhatdan-otish" element={<AuthPage mode="register" />} />
              <Route path="/parolni-tiklash" element={<AuthPage mode="forgot" />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  )
}

function Dashboard() {
  const navigate = useNavigate()
  return (
    <div className="dashboard-grid">
      <section className="dashboard-main">
        <div className="welcome">
          <div><span className="eyebrow">Xush kelibsiz, Sardor</span><h1>Yangi o'yin tayyormisiz?</h1></div>
          <button className="primary-button" onClick={() => navigate('/oyin')}><Swords size={18} />Tez o'yin</button>
        </div>
        <div className="quick-grid">
          <button className="quick-card green" onClick={() => navigate('/oyin')}>
            <div className="quick-icon"><Swords size={22} /></div><div><b>Raqib bilan o'ynash</b><span>Tez nisbati 10 daqiqa</span></div>
          </button>
          <button className="quick-card" onClick={() => navigate('/kompyuter')}>
            <div className="quick-icon"><Monitor size={22} /></div><div><b>Kompyuterga qarshi</b><span>O'yin darajasini tanlang</span></div>
          </button>
        </div>
        <div className="section-heading"><div><span className="eyebrow">Kunlik mashq</span><h2>Shaxmat masalasi</h2></div><button className="text-button" onClick={() => navigate('/masalalar')}>Barchasini ko'rish</button></div>
        <div className="puzzle-card">
          <div className="puzzle-board"><div className="mini-board">♞ <span>♔</span><i>♟</i></div></div>
          <div className="puzzle-info"><span className="badge">#2841 · 1420</span><h3>Motni 2 yurishda toping</h3><p>Oqlar yuradi. Eng kuchli davomni aniqlang.</p><button className="secondary-button" onClick={() => navigate('/masalalar')}>Masalani yechish</button></div>
          <div className="puzzle-streak"><FlameIcon /><b>7</b><span>kunlik seriya</span></div>
        </div>
        <div className="section-heading"><div><span className="eyebrow">Oxirgi faoliyat</span><h2>So'nggi o'yinlar</h2></div><button className="text-button" onClick={() => navigate('/tarix')}>Tarix</button></div>
        <div className="recent-list">
          {[
            ['Azizbek', 'Gʻalaba', '+18', '12 daqiqa oldin'],
            ['Malika', 'Magʻlubiyat', '-9', 'Bugun 18:42'],
            ['Temur', 'Durang', '+2', 'Kecha'],
          ].map(([name, result, points, time]) => (
            <div className="recent-row" key={name}>
              <Avatar size={38} /><div className="recent-name"><b>{name}</b><span>{time}</span></div>
              <span className={`result ${result === 'Gʻalaba' ? 'win' : result === 'Magʻlubiyat' ? 'lose' : ''}`}>{result}</span>
              <b className={points.startsWith('+') ? 'points up' : points.startsWith('-') ? 'points down' : 'points'}>{points}</b>
            </div>
          ))}
        </div>
      </section>
      <aside className="dashboard-right">
        <div className="side-card">
          <div className="side-card-head"><h3>Onlayn o'yinchilar</h3><span><i /> 248</span></div>
          {['Malika K.', 'Azizbek', 'Temur R.', 'Nodira'].map((name, i) => (
            <div className="player-row" key={name}><Avatar size={34} /><div><b>{name}</b><span>{[1321, 1286, 1198, 1084][i]} reyting</span></div><button onClick={() => navigate('/oyin')}>Taklif</button></div>
          ))}
        </div>
        <div className="side-card stats-card">
          <div className="side-card-head"><h3>Statistika</h3><button><ChevronDown size={14} />Haftalik</button></div>
          <div className="stat-ring"><div><b>68%</b><span>g'alaba</span></div></div>
          <div className="stats-line"><span><i className="win-dot" />G'alaba <b>24</b></span><span><i className="draw-dot" />Durang <b>6</b></span><span><i className="lose-dot" />Mag'lubiyat <b>11</b></span></div>
        </div>
        <div className="challenge-card"><Gift size={20} /><div><b>Kunlik vazifa</b><span>2 o'yin o'ynang</span></div><b>1/2</b></div>
      </aside>
    </div>
  )
}

function FlameIcon() {
  return <span className="flame">◆</span>
}

function GamePage({ mode }: { mode: 'bot' | 'local' }) {
  const [game, setGame] = useState(() => new Chess())
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(null)
  const [status, setStatus] = useState('Oqlar yurishi')
  const [moveBadge, setMoveBadge] = useState('')
  const [started, setStarted] = useState(false)
  const [whiteSeconds, setWhiteSeconds] = useState(10 * 60)
  const [blackSeconds, setBlackSeconds] = useState(10 * 60)
  const botTimer = useRef<number | null>(null)
  const position = game.fen()

  function formatTime(seconds: number) {
    const minutes = Math.floor(seconds / 60)
    const remaining = seconds % 60
    return `${String(minutes).padStart(2, '0')}:${String(remaining).padStart(2, '0')}`
  }

  function classifyMove(move: { san: string; captured?: string; promotion?: string }) {
    if (move.san.includes('#')) return 'Brilliant'
    if (move.san.includes('+') && move.captured) return 'Brilliant'
    if (move.san.includes('+') || move.promotion) return 'Great'
    if (move.captured) return 'Excellent'
    if (move.san.includes('O-O')) return 'Good'
    return 'Good'
  }

  const squareStyles = useMemo(() => {
    const styles: Record<string, React.CSSProperties> = {}
    if (lastMove) {
      styles[lastMove.from] = { background: 'rgba(250, 204, 21, .42)' }
      styles[lastMove.to] = { background: 'rgba(250, 204, 21, .58)' }
    }
    if (game.inCheck()) {
      const turn = game.turn() === 'w' ? 'w' : 'b'
      const board = game.board()
      board.forEach((row, r) => row.forEach((piece, c) => {
        if (piece?.type === 'k' && piece.color === turn) {
          styles[`${String.fromCharCode(97 + c)}${8 - r}`] = { background: 'rgba(239, 68, 68, .72)' }
        }
      }))
    }
    return styles
  }, [game, lastMove])

  function onPieceDrop({ sourceSquare, targetSquare }: { piece: unknown; sourceSquare: string; targetSquare: string | null }) {
    if (!targetSquare) return false
    try {
      const nextGame = new Chess(game.fen())
      const move = nextGame.move({ from: sourceSquare, to: targetSquare, promotion: 'q' })
      if (!move) return false
      setLastMove({ from: sourceSquare as Square, to: targetSquare as Square })
      setMoveBadge(classifyMove(move))
      setStarted(true)
      if (nextGame.isCheckmate()) {
        setGame(nextGame)
        setStatus(nextGame.turn() === 'w'
          ? 'Mat! Qora o\'yinchi yutdi'
          : mode === 'bot' ? 'Mat! Siz yuttingiz' : 'Mat! Oq o\'yinchi yutdi')
        return true
      }
      if (nextGame.isDraw()) {
        setGame(nextGame)
        setStatus('Durang')
        return true
      }
      setGame(nextGame)
      if (mode === 'local') {
        setStatus(nextGame.turn() === 'w' ? 'Oqlar yurishi' : 'Qoralar yurishi')
        return true
      }
      setStatus('Kompyuter yurishi...')
      if (botTimer.current) window.clearTimeout(botTimer.current)
      botTimer.current = window.setTimeout(() => {
        setGame(currentGame => {
          if (currentGame.isGameOver()) return currentGame
          const botGame = new Chess(currentGame.fen())
          const moves = botGame.moves({ verbose: true })
          if (moves.length === 0) return botGame
          const moveIndex = Math.floor(Math.random() * moves.length)
          const botMove = moves[moveIndex]
          botGame.move({ from: botMove.from, to: botMove.to, promotion: botMove.promotion || 'q' })
          setLastMove({ from: botMove.from as Square, to: botMove.to as Square })
          setMoveBadge('')
          if (botGame.isCheckmate()) setStatus('Mat! Kompyuter yutdi')
          else if (botGame.isDraw()) setStatus('Durang')
          else setStatus('Oqlar yurishi')
          return botGame
        })
      }, 650)
      return true
    } catch {
      return false
    }
  }

  function reset() {
    if (botTimer.current) window.clearTimeout(botTimer.current)
    setGame(new Chess())
    setLastMove(null)
    setMoveBadge('')
    setStarted(false)
    setWhiteSeconds(10 * 60)
    setBlackSeconds(10 * 60)
    setStatus('Oqlar yurishi')
  }

  useEffect(() => {
    if (!started || game.isGameOver()) return
    const timer = window.setInterval(() => {
      if (game.turn() === 'w') {
        setWhiteSeconds(current => Math.max(0, current - 1))
      } else {
        setBlackSeconds(current => Math.max(0, current - 1))
      }
    }, 1000)
    return () => window.clearInterval(timer)
  }, [game, started])

  useEffect(() => {
    if (whiteSeconds === 0 && started) {
      setStatus('Vaqt tugadi! Kompyuter yutdi')
      setStarted(false)
    } else if (blackSeconds === 0 && started) {
      setStatus('Vaqt tugadi! Siz yuttingiz')
      setStarted(false)
    }
  }, [whiteSeconds, blackSeconds, started])

  useEffect(() => {
    if (!moveBadge) return
    const timer = window.setTimeout(() => setMoveBadge(''), 1800)
    return () => window.clearTimeout(timer)
  }, [moveBadge])

  useEffect(() => () => {
    if (botTimer.current) window.clearTimeout(botTimer.current)
  }, [])

  return (
    <div className="game-layout">
      <section className="game-board-area">
        <div className="game-player opponent"><Avatar size={42} /><div><b>{mode === 'bot' ? 'Malika Karimova' : 'Qora o\'yinchi'}</b><span>{mode === 'bot' ? '1 321 reyting' : 'Yonidagi o\'yinchi'}</span></div><div className={`clock ${started && game.turn() === 'b' ? 'active' : ''}`}>{formatTime(blackSeconds)}</div></div>
        <div className="board-wrap">
          <Chessboard options={{
            position,
            onPieceDrop,
            squareStyles,
            allowDragging: true,
            canDragPiece: ({ piece }) => {
              if (!piece.pieceType) return false
              if (mode === 'bot') return game.turn() === 'w' && piece.pieceType.startsWith('w')
              return game.turn() === 'w'
                ? piece.pieceType.startsWith('w')
                : piece.pieceType.startsWith('b')
            },
            boardOrientation: 'white',
            lightSquareStyle: { backgroundColor: '#EEEED2' },
            darkSquareStyle: { backgroundColor: '#769656' },
            showNotation: true,
          }} />
          {moveBadge && <div className={`move-badge ${moveBadge.toLowerCase()}`}><b>{moveBadge}</b><span>{moveBadge === 'Brilliant' ? '!!' : moveBadge === 'Great' ? '!' : '!!'}</span></div>}
        </div>
        <div className="game-player current"><Avatar size={42} /><div><b>{mode === 'bot' ? 'Sardor A.' : 'Oq o\'yinchi'}</b><span>{mode === 'bot' ? '1 284 reyting' : 'Yonidagi o\'yinchi'}</span></div><div className={`clock ${started && game.turn() === 'w' ? 'active' : ''}`}>{formatTime(whiteSeconds)}</div></div>
      </section>
      <aside className="game-panel">
        <div className="game-tabs"><button className="active">Yurishlar</button><button>Xabarlar</button></div>
        <div className="moves-list">
          {game.history().length === 0 ? <div className="empty-moves"><LayoutGrid size={28} /><span>Yurishlar shu yerda ko'rinadi</span></div> :
            game.history().map((move, i) => i % 2 === 0 ? <div className="move-row" key={i}><b>{i / 2 + 1}</b><span>{move}</span><span>{game.history()[i + 1] || ''}</span></div> : null)}
        </div>
        <div className="game-status"><span className={game.isCheck() ? 'danger' : ''}>{status}</span></div>
        <div className="game-controls">
          <button title="Yangi o'yin" onClick={reset}><RotateCcw size={18} /><span>Qayta</span></button>
          <button title="Sozlamalar"><Settings size={18} /><span>Sozlamalar</span></button>
          <button title="O'yinni tark etish" className="leave" onClick={() => setStatus("Tark etish funksiyasi keyingi bosqichda")}><Flag size={18} /><span>Tark etish</span></button>
        </div>
      </aside>
    </div>
  )
}

function Puzzles() {
  const puzzleList = [
    { title: 'Yarim ochiq markaz', rating: '2450', level: 'Mutlaq qiyin', fen: '8/6K1/8/1b6/Q4k2/7Q/2p5/8 w - - 0 1', first: { from: 'a4', to: 'd4' }, reply: { from: 'f4', to: 'g5' }, final: { from: 'd4', to: 'e5' }, hint: 'Markazni ochib, shohning qochish maydonini toriting.' },
    { title: 'Qirol chetida tuzoq', rating: '2480', level: 'Mutlaq qiyin', fen: '8/3k2Q1/8/4K3/n4Q2/7q/8/8 w - - 0 1', first: { from: 'e5', to: 'd5' }, reply: { from: 'd7', to: 'c8' }, final: { from: 'g7', to: 'c7' }, hint: 'Qora shohning qochishini bir saviya oldin hisoblang.' },
    { title: 'Ikki fil qafasi', rating: '2510', level: 'Mutlaq qiyin', fen: '4K3/n7/3k4/8/8/5Q2/6Br/8 w - - 0 1', first: { from: 'f3', to: 'd5' }, reply: { from: 'd6', to: 'c7' }, final: { from: 'd5', to: 'd8' }, hint: 'Qorani c7 ga majbur qilib, tarmoqni a8-d8 bo\'ylab yopish kerak.' },
    { title: 'To\'siqli piyoda', rating: '2540', level: 'Mutlaq qiyin', fen: '8/1p6/Q4k2/7Q/2r5/8/8/6K1 w - - 0 1', first: { from: 'h5', to: 'g6' }, reply: { from: 'f6', to: 'e7' }, final: { from: 'a6', to: 'd6' }, hint: 'Qirolning d-sidega chekinishini kuting.' },
    { title: 'Qopqoqni siljitish', rating: '2570', level: 'Mutlaq qiyin', fen: '3k4/8/8/5Q2/6Qq/8/4K3/r7 w - - 0 1', first: { from: 'f5', to: 'c8' }, reply: { from: 'd8', to: 'e7' }, final: { from: 'g4', to: 'e6' }, hint: 'Farzinlar bilan shohni e7ga torting.' },
    { title: 'Burchakda buzilish', rating: '2600', level: 'Mutlaq qiyin', fen: '7k/8/8/K2b4/8/2Q1q3/1B6/8 w - - 0 1', first: { from: 'c3', to: 'f6' }, reply: { from: 'h8', to: 'h7' }, final: { from: 'f6', to: 'g7' }, hint: 'Shahni h7ga majbur qiling, filni tortib qo\'ymang.' },
    { title: 'Oq tuzoq', rating: '2630', level: 'Mutlaq qiyin', fen: '8/K2p4/8/2Q1b3/1R6/8/7k/8 w - - 0 1', first: { from: 'c5', to: 'f2' }, reply: { from: 'h2', to: 'h3' }, final: { from: 'b4', to: 'h4' }, hint: 'To\'rni h-faylda ochib beradigan chiziqni toping.' },
    { title: 'Qora shoh panjarasi', rating: '2660', level: 'Mutlaq qiyin', fen: '6r1/8/2K1Q3/8/3B4/8/8/1k3q2 w - - 0 1', first: { from: 'e6', to: 'b3' }, reply: { from: 'b1', to: 'c1' }, final: { from: 'd4', to: 'e3' }, hint: 'Qirolni c1ga majbur qilib, fil bilan e3ni torting.' },
    { title: 'Uch to\'r to\'qnashuvi', rating: '2690', level: 'Mutlaq qiyin', fen: 'R4k2/7R/2n5/8/8/6K1/8/1q6 w - - 0 1', first: { from: 'a8', to: 'c8' }, reply: { from: 'c6', to: 'd8' }, final: { from: 'c8', to: 'd8' }, hint: 'Otni d8ga majbur qilib, to\'rni almashtiring.' },
    { title: 'Qizil diagonal', rating: '2720', level: 'Mutlaq qiyin', fen: '2q5/8/8/6K1/8/1q6/Q4k2/7Q w - - 0 1', first: { from: 'a2', to: 'd2' }, reply: { from: 'f2', to: 'g3' }, final: { from: 'd2', to: 'f4' }, hint: 'Farzinlar zanjirini g3ga yo\'naltiring.' },
    { title: 'Shahni chetga haydash', rating: '2750', level: 'Mutlaq qiyin', fen: '8/3k2Q1/8/4K3/n4R2/7p/8/8 w - - 0 1', first: { from: 'e5', to: 'd5' }, reply: { from: 'd7', to: 'c8' }, final: { from: 'f4', to: 'f8' }, hint: 'To\'rning 8-safdagi mat chizig\'ini tayyorlang.' },
    { title: 'Qora ot kombinatsiyasi', rating: '2780', level: 'Mutlaq qiyin', fen: '8/3k2Q1/8/4K3/n4Q2/7b/8/8 w - - 0 1', first: { from: 'e5', to: 'd5' }, reply: { from: 'd7', to: 'c8' }, final: { from: 'g7', to: 'c7' }, hint: 'Ot va fill qopqog\'ini farzin bilan to\'liq yopish kerak.' },
    { title: 'Tarmoqli 8-saf', rating: '2810', level: 'Mutlaq qiyin', fen: '8/3k2R1/8/4K3/q4Q2/7p/8/8 w - - 0 1', first: { from: 'e5', to: 'd5' }, reply: { from: 'd7', to: 'c8' }, final: { from: 'f4', to: 'c7' }, hint: 'Qora farzinni bog\'lab, c7ga mat niqobini qo\'ying.' },
    { title: 'Ikki fill tuzog\'i', rating: '2840', level: 'Mutlaq qiyin', fen: '2b5/8/8/6K1/8/1b6/Q4k2/7Q w - - 0 1', first: { from: 'a2', to: 'd2' }, reply: { from: 'f2', to: 'g3' }, final: { from: 'd2', to: 'e3' }, hint: 'Shahni g3ga tortib, e3dan matni yopish kerak.' },
    { title: 'Farzin va fill almashuvi', rating: '2870', level: 'Mutlaq qiyin', fen: '7k/8/8/K2b4/8/2Q1q3/1Q6/8 w - - 0 1', first: { from: 'c3', to: 'f6' }, reply: { from: 'h8', to: 'h7' }, final: { from: 'f6', to: 'g7' }, hint: 'Ikkinchi farzinni g7ga ko\'chirish matni yaratadi.' },
    { title: 'Ot va ikkinchi farzin', rating: '2900', level: 'Mutlaq qiyin', fen: '2Q1b3/8/3n4/8/8/1Q6/K7/7k w - - 0 1', first: { from: 'c8', to: 'h3' }, reply: { from: 'h1', to: 'g1' }, final: { from: 'b3', to: 'b6' }, hint: 'Shahni g1ga majbur qilib, toza b-faylni oching.' },
    { title: 'Ikki farzin manevri', rating: '2930', level: 'Mutlaq qiyin', fen: '2q5/8/8/6K1/8/1q6/Q4k2/7Q w - - 0 1', first: { from: 'a2', to: 'd2' }, reply: { from: 'f2', to: 'g3' }, final: { from: 'd2', to: 'f4' }, hint: 'Farzinning f4 maydoniga markaziy hujumini ko\'ring.' },
    { title: 'To\'r va fill almashuvi', rating: '2960', level: 'Mutlaq qiyin', fen: '2b5/8/8/6K1/8/1r6/Q4k2/7R w - - 0 1', first: { from: 'g5', to: 'f4' }, reply: { from: 'b3', to: 'b2' }, final: { from: 'a2', to: 'b2' }, hint: 'Ruxni b2ga majbur qilib, farzin bilan tutib olish kerak.' },
    { title: 'To\'rlar farzini', rating: '2990', level: 'Mutlaq qiyin', fen: '8/4K3/q4Q2/7r/8/8/8/3k2Q1 w - - 0 1', first: { from: 'f6', to: 'f2' }, reply: { from: 'a6', to: 'f1' }, final: { from: 'g1', to: 'f1' }, hint: 'f1 matni toza tuting, to\'rlarni almashtirmang.' },
    { title: 'Ikki ot hujumi', rating: '3020', level: 'Mutlaq qiyin', fen: '4K3/n7/3k4/8/8/5Q2/6Qn/8 w - - 0 1', first: { from: 'f3', to: 'd5' }, reply: { from: 'd6', to: 'c7' }, final: { from: 'd5', to: 'd8' }, hint: 'Otlar qorinni c7ga tortadi, d8 matini yopadi.' },
    { title: 'Shahning oxirgi devori', rating: '3050', level: 'Mutlaq qiyin', fen: '4K3/q7/3k4/8/8/5Q2/6Qn/8 w - - 0 1', first: { from: 'f3', to: 'd5' }, reply: { from: 'd6', to: 'c7' }, final: { from: 'd5', to: 'd8' }, hint: 'Farzin devorini d8dan ochishning yagona yo\'li.' },
    { title: 'Chegara tarmoqlari', rating: '3080', level: 'Mutlaq qiyin', fen: '8/6K1/8/1r6/Q4k2/7Q/2q5/8 w - - 0 1', first: { from: 'h3', to: 'g4' }, reply: { from: 'f4', to: 'e5' }, final: { from: 'a4', to: 'd4' }, hint: 'Qora shohni e5ga tortib, d4dan matni yakunlang.' },
    { title: 'Ikki to\'r simmetriyasi', rating: '3110', level: 'Mutlaq qiyin', fen: '8/4K3/q4R2/7q/8/8/8/3k2R1 w - - 0 1', first: { from: 'f6', to: 'f2' }, reply: { from: 'a6', to: 'f1' }, final: { from: 'g1', to: 'f1' }, hint: 'f1 ni hujum bilan butunlay himoyasiz qoldiring.' },
    { title: 'Grandmaster mat tarmog\'i', rating: '3140', level: 'Mutlaq qiyin', fen: '8/3k2Q1/8/4K3/n4R2/7r/8/8 w - - 0 1', first: { from: 'e5', to: 'd5' }, reply: { from: 'd7', to: 'c8' }, final: { from: 'f4', to: 'f8' }, hint: 'Oxirgi 8-saf matini to\'r bilan yopish lozim.' },
  ]
  const [selected, setSelected] = useState(0)
  const [game, setGame] = useState(() => new Chess(puzzleList[0].fen))
  const [result, setResult] = useState('')
  const [puzzlePhase, setPuzzlePhase] = useState<'first' | 'final'>('first')
  const puzzleTimer = useRef<number | null>(null)
  const workspaceRef = useRef<HTMLDivElement | null>(null)
  const active = puzzleList[selected]

  function startPuzzle(index: number) {
    if (puzzleTimer.current) window.clearTimeout(puzzleTimer.current)
    setSelected(index)
    setGame(new Chess(puzzleList[index].fen))
    setResult('')
    setPuzzlePhase('first')
    window.requestAnimationFrame(() => {
      workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
  }

  function resetPuzzle() {
    if (puzzleTimer.current) window.clearTimeout(puzzleTimer.current)
    setGame(new Chess(active.fen))
    setResult('')
    setPuzzlePhase('first')
  }

  useEffect(() => () => {
    if (puzzleTimer.current) window.clearTimeout(puzzleTimer.current)
  }, [])

  function showSolution() {
    const solved = new Chess(active.fen)
    solved.move({ from: active.first.from, to: active.first.to, promotion: 'q' })
    solved.move({ from: active.reply.from, to: active.reply.to, promotion: 'q' })
    solved.move({ from: active.final.from, to: active.final.to, promotion: 'q' })
    setGame(solved)
    setResult("Javob ko'rsatildi")
  }

  function onPuzzleMove({ sourceSquare, targetSquare }: { piece: unknown; sourceSquare: string; targetSquare: string | null }) {
    if (!targetSquare) return false
    const expected = puzzlePhase === 'first' ? active.first : active.final
    if (sourceSquare !== expected.from || targetSquare !== expected.to) {
      setResult("Bu harakat to'g'ri javob emas")
      return false
    }
    try {
      const nextGame = new Chess(game.fen())
      const move = nextGame.move({ from: sourceSquare, to: targetSquare, promotion: 'q' })
      if (!move) return false
      setGame(nextGame)
      if (puzzlePhase === 'first') {
        setPuzzlePhase('final')
        setResult("Ajoyib boshlash! Qora javobini kuzating...")
        if (puzzleTimer.current) window.clearTimeout(puzzleTimer.current)
        puzzleTimer.current = window.setTimeout(() => {
          setGame(current => {
            const replied = new Chess(current.fen())
            replied.move({ from: active.reply.from, to: active.reply.to, promotion: 'q' })
            return replied
          })
          setResult("Endi yakuniy mat yurishini toping")
        }, 700)
        return true
      }
      setResult("Ajoyib! Masala yechildi")
      return true
    } catch {
      return false
    }
  }

  return (
    <PageHeader title="Shaxmat masalalari" subtitle="Taktik ko'rishni rivojlantiring">
      <div className="puzzle-grid">
        {puzzleList.map((puzzle, index) => (
          <div className={`puzzle-tile ${selected === index ? 'selected' : ''}`} key={puzzle.title}>
            <div className="tile-art">♞ ♔<span>♟</span></div>
            <span className="badge">{puzzle.level}</span>
            <h3>{puzzle.title}</h3>
            <p>{puzzle.rating} reyting</p>
            <button className="secondary-button" onClick={() => startPuzzle(index)}>Boshlash</button>
          </div>
        ))}
      </div>
      <div className="puzzle-workspace" ref={workspaceRef}>
        <div className="puzzle-board-wrap">
          <Chessboard options={{
            position: game.fen(),
            onPieceDrop: onPuzzleMove,
            allowDragging: true,
            boardOrientation: 'white',
            lightSquareStyle: { backgroundColor: '#EEEED2' },
            darkSquareStyle: { backgroundColor: '#769656' },
            showNotation: true,
          }} />
        </div>
        <div className="puzzle-panel">
          <span className="badge">{active.level}</span>
          <h2>{active.title}</h2>
          <p>{active.hint}</p>
          {result && <div className={`puzzle-result ${result.includes("Ajoyib") ? 'success' : ''}`}>{result}</div>}
          <div className="puzzle-actions">
            <button className="secondary-button" onClick={resetPuzzle}><RotateCcw size={16} />Qayta</button>
            <button className="primary-button" onClick={showSolution}>Javobni ko'rish</button>
          </div>
        </div>
      </div>
    </PageHeader>
  )
}

function HistoryPage() {
  return (
    <PageHeader title="O'yinlar tarixi" subtitle="Barcha so'nggi o'yinlaringiz">
      <div className="table-card">{[
        ['Azizbek', 'Gʻalaba', '10 daqiqalik', '12.12.2026'],
        ['Malika', 'Magʻlubiyat', '5 daqiqalik', '11.12.2026'],
        ['Temur', 'Durang', '15 daqiqalik', '09.12.2026'],
      ].map((row) => <div className="history-row" key={row[0]}><Avatar size={38} /><b>{row[0]}</b><span>{row[1]}</span><span>{row[2]}</span><span>{row[3]}</span><button>Ko'rish</button></div>)}</div>
    </PageHeader>
  )
}

function Leaderboard() {
  return (
    <PageHeader title="Reyting jadvali" subtitle="Eng kuchli o'yinchilar">
      <div className="table-card leaderboard">{['Nodirbek', 'Malika', 'Azizbek', 'Temur', 'Sardor'].map((name, i) => (
        <div className="history-row" key={name}><b className="rank">{i + 1}</b><Avatar size={38} /><b>{name}</b><span>{[2148, 2081, 1956, 1884, 1284][i]} reyting</span><span>{[812, 765, 702, 688, 326][i]} o'yin</span><button>Profil</button></div>
      ))}</div>
    </PageHeader>
  )
}

function Friends() {
  return (
    <PageHeader title="Do'stlar" subtitle="Do'stlaringiz faoliyatini kuzating">
      <div className="friends-grid">{['Malika', 'Azizbek', 'Temur', 'Nodira', 'Dildora', 'Shahzod'].map((name, i) => (
        <div className="friend-card" key={name}><Avatar size={58} /><b>{name}</b><span><i className={i < 4 ? 'online' : ''} />{i < 4 ? 'Onlayn' : 'Oflayn'}</span><button className="secondary-button">Taklif yuborish</button></div>
      ))}</div>
    </PageHeader>
  )
}

function Profile() {
  return (
    <PageHeader title="O'yinchi profili" subtitle="Shaxsiy statistika va natijalar">
      <div className="profile-page"><div className="profile-hero"><Avatar size={72} /><div><h2>Sardor Abdullayev</h2><p>@sardor · 1 284 reyting</p></div><button className="secondary-button">Profilni tahrirlash</button></div><div className="profile-stats"><div><b>337</b><span>Jami o'yin</span></div><div><b>68%</b><span>G'alaba</span></div><div><b>12</b><span>Seriya</span></div></div></div>
    </PageHeader>
  )
}

function SettingsPage() {
  const [state, setState] = useState({ sound: true, motion: true, notify: true })
  return (
    <PageHeader title="Sozlamalar" subtitle="Platforma va o'yin parametrlarini boshqarish">
      <div className="settings-card">
        {[
          ['sound', "O'yin ovozlari", "Yurish va bildirishnoma tovushlari"],
          ['motion', 'Animatsiyalar', "Sahifa va interfeys animatsiyalari"],
          ['notify', 'Bildirishnomalar', "Do'stlar va o'yin takliflari"],
        ].map(([key, title, text]) => (
          <div className="setting-row" key={key}><div><b>{title}</b><span>{text}</span></div><button className={`switch ${state[key as keyof typeof state] ? 'on' : ''}`} onClick={() => setState(s => ({ ...s, [key]: !s[key as keyof typeof s] }))}><i /></button></div>
        ))}
        <div className="setting-row"><div><b>Shaxmat taxtasi mavzusi</b><span>To'q yashil klassik mavzu</span></div><button className="theme-preview" /></div>
      </div>
    </PageHeader>
  )
}

function PageHeader({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return <div className="simple-page"><div className="simple-heading"><span className="eyebrow">CHESS ARENA</span><h1>{title}</h1><p>{subtitle}</p></div>{children}</div>
}

function AuthPage({ mode }: { mode: 'login' | 'register' | 'forgot' }) {
  const navigate = useNavigate()
  const [sent, setSent] = useState(false)
  const config = mode === 'login'
    ? { title: 'Hisobingizga kiring', button: 'Kirish', note: "Hisobingiz yo'qmi?", link: "Ro'yhatdan o'tish", to: '/royhatdan-otish' }
    : mode === 'register'
      ? { title: "Ro'yhatdan o'ting", button: "Ro'yhatdan o'tish", note: 'Hisobingiz bormi?', link: 'Kirish', to: '/kirish' }
      : { title: 'Parolni tiklash', button: 'Havola yuborish', note: 'Hisobingizni esladingizmi?', link: 'Kirish', to: '/kirish' }
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="brand auth-brand"><div className="brand-mark"><Crown size={22} /></div><div><strong>CHESS</strong><span>ARENA</span></div></div>
        <h1>{config.title}</h1>
        {sent ? <div className="auth-success"><Shield size={28} /><b>So'rov qabul qilindi</b><p>Backend ulanmagani uchun tasdiqlash xabari yuborilmadi.</p></div> : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
            {mode === 'register' && <label>Ism va familiya<input required placeholder="Sardor Abdullayev" /></label>}
            <label>Elektron pochta<input required type="email" placeholder="name@example.com" /></label>
            {mode !== 'forgot' && <label>Parol<input required type="password" placeholder="Kamida 8 ta belgi" /></label>}
            <button className="primary-button auth-submit" type="submit">{config.button}</button>
          </form>
        )}
        <p className="auth-note">{config.note} <button onClick={() => navigate(config.to)}>{config.link}</button></p>
      </div>
    </div>
  )
}

function AppRoutes() {
  const location = useLocation()
  const auth = ['/kirish', '/royhatdan-otish', '/parolni-tiklash'].includes(location.pathname)
  if (auth) return <Routes><Route path="/kirish" element={<AuthPage mode="login" />} /><Route path="/royhatdan-otish" element={<AuthPage mode="register" />} /><Route path="/parolni-tiklash" element={<AuthPage mode="forgot" />} /></Routes>
  return <Layout />
}

export default function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>
}
