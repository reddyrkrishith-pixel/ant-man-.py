import { Canvas, useFrame } from "@react-three/fiber";
import { Grid, OrbitControls } from "@react-three/drei";
import {
  Activity,
  Archive,
  ArrowDownToLine,
  ArrowUpRight,
  Braces,
  Check,
  ChevronDown,
  ChevronRight,
  Circle,
  CircleDot,
  Command,
  Copy,
  Cpu,
  FileCode2,
  FileJson,
  Files,
  Folder,
  FolderOpen,
  GitBranch,
  GitCommitHorizontal,
  GitPullRequest,
  Globe2,
  Hash,
  Keyboard,
  LayoutPanelLeft,
  Maximize2,
  MessageSquare,
  Minus,
  MoreHorizontal,
  Package,
  Palette,
  PanelLeftClose,
  Play,
  Plus,
  Puzzle,
  Radio,
  RefreshCw,
  Search,
  Settings2,
  Sparkles,
  SquareTerminal,
  SunMedium,
  TerminalSquare,
  Trash2,
  Type,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type FileEntry = {
  name: string;
  language: string;
  color: string;
  icon: "code" | "json" | "type" | "hash";
  code: string;
};

type TerminalLine = { tone?: "muted" | "ok" | "warn" | "accent"; text: string };

const FILES: FileEntry[] = [
  {
    name: "App.tsx",
    language: "TypeScript React",
    color: "#73c7ff",
    icon: "code",
    code: `import { useState } from "react";\nimport { OrbitMark } from "./components/OrbitMark";\n\nexport function App() {\n  const [focused, setFocused] = useState(false);\n\n  return (\n    <main className={focused ? "is-focused" : ""}>\n      <OrbitMark />\n      <Workspace onFocus={() => setFocused(true)} />\n    </main>\n  );\n}`,
  },
  {
    name: "orbit.config.ts",
    language: "TypeScript",
    color: "#72c7ff",
    icon: "code",
    code: `export default {\n  name: "orbit-ide",\n  renderer: "three",\n  languages: [\n    "typescript",\n    "python",\n    "rust",\n    "go",\n    "csharp",\n  ],\n  motion: {\n    drift: 0.18,\n    reducedMotion: true,\n  },\n};`,
  },
  {
    name: "tokens.json",
    language: "JSON",
    color: "#e8c873",
    icon: "json",
    code: `{\n  "accent": "#c8ff35",\n  "surface": "#0a0c10",\n  "font": "IBM Plex Mono",\n  "radius": 8,\n  "elevation": "quiet"\n}`,
  },
  {
    name: "README.md",
    language: "Markdown",
    color: "#b8c0cc",
    icon: "hash",
    code: `# Orbit IDE\n\nA spatial code workspace for every language.\n\n- Edit with intent\n- See depth, not decoration\n- Ship from one orbit\n\n> Press ⌘K to open the command palette.`,
  },
  {
    name: "theme.css",
    language: "CSS",
    color: "#c48cff",
    icon: "type",
    code: `:root {\n  --orbit-lime: #c8ff35;\n  --ink: #090b0f;\n  --paper: #edf2ef;\n}\n\n.workspace {\n  color: var(--paper);\n  background: var(--ink);\n}`,
  },
];

const EXTENSIONS = [
  { name: "Orbit TypeScript", publisher: "orbit", detail: "Language intelligence", icon: "TS", color: "#58a6ff", installed: true },
  { name: "Prettier", publisher: "prettier", detail: "Code formatter", icon: "P", color: "#f7b8e0", installed: true },
  { name: "GitLens", publisher: "gitkraken", detail: "Supercharged Git", icon: "GL", color: "#6b8cff", installed: true },
  { name: "Rust Analyzer", publisher: "rust-lang", detail: "Rust language support", icon: "RA", color: "#e18b64", installed: false },
  { name: "Python", publisher: "microsoft", detail: "IntelliSense and linting", icon: "PY", color: "#e9c55a", installed: false },
  { name: "Error Lens", publisher: "username", detail: "Inline diagnostics", icon: "EL", color: "#ff8b7b", installed: false },
];

const LANGUAGES = ["TypeScript", "JavaScript", "Python", "Rust", "Go", "C#", "Java", "C++", "HTML", "CSS", "JSON", "Markdown"];

function fileIcon(file: FileEntry, size = 14) {
  const props = { size, strokeWidth: 1.8 };
  if (file.icon === "json") return <FileJson {...props} />;
  if (file.icon === "hash") return <Hash {...props} />;
  if (file.icon === "type") return <Type {...props} />;
  return <FileCode2 {...props} />;
}

function FloatingPanel({ position, size, accent, phase, tilt = 0 }: { position: [number, number, number]; size: [number, number]; accent: string; phase: number; tilt?: number }) {
  const group = useRef<THREE.Group>(null);
  const baseY = position[1];

  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    group.current.position.y = baseY + Math.sin(t * 0.55 + phase) * 0.13;
    group.current.rotation.z = Math.sin(t * 0.33 + phase) * 0.018;
    group.current.rotation.y = tilt + Math.cos(t * 0.24 + phase) * 0.025;
  });

  const [width, height] = size;
  const frame = 0.018;
  return (
    <group ref={group} position={position} rotation={[0, tilt, 0]}>
      <mesh position={[0, 0, -0.025]}>
        <boxGeometry args={[width, height, 0.05]} />
        <meshBasicMaterial color="#101820" transparent opacity={0.72} />
      </mesh>
      <mesh position={[0, height / 2, 0.02]}>
        <boxGeometry args={[width, frame, 0.08]} />
        <meshBasicMaterial color={accent} transparent opacity={0.9} />
      </mesh>
      <mesh position={[0, -height / 2, 0.02]}>
        <boxGeometry args={[width, frame, 0.08]} />
        <meshBasicMaterial color="#415060" transparent opacity={0.7} />
      </mesh>
      <mesh position={[-width / 2, 0, 0.02]}>
        <boxGeometry args={[frame, height, 0.08]} />
        <meshBasicMaterial color="#415060" transparent opacity={0.7} />
      </mesh>
      <mesh position={[width / 2, 0, 0.02]}>
        <boxGeometry args={[frame, height, 0.08]} />
        <meshBasicMaterial color="#415060" transparent opacity={0.7} />
      </mesh>
      {[0.25, 0.05, -0.15, -0.34].map((y, index) => (
        <mesh key={y} position={[-width * 0.2 + index * 0.05, y * height, 0.045]}>
          <boxGeometry args={[width * (0.34 + (index % 2) * 0.14), 0.018, 0.025]} />
          <meshBasicMaterial color={index === 0 ? accent : "#536275"} transparent opacity={index === 0 ? 0.9 : 0.54} />
        </mesh>
      ))}
    </group>
  );
}

function OrbitNode({ position, phase }: { position: [number, number, number]; phase: number }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    group.current.rotation.x = t * 0.18 + phase;
    group.current.rotation.y = t * 0.31 + phase;
    group.current.position.y = position[1] + Math.sin(t * 0.65 + phase) * 0.18;
  });
  return (
    <group ref={group} position={position}>
      <mesh>
        <icosahedronGeometry args={[0.28, 1]} />
        <meshBasicMaterial color="#c8ff35" wireframe transparent opacity={0.95} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.43, 0.012, 8, 48]} />
        <meshBasicMaterial color="#c8ff35" transparent opacity={0.68} />
      </mesh>
    </group>
  );
}

function SpatialScene() {
  return (
    <Canvas camera={{ position: [0, 0.35, 6.3], fov: 37 }} dpr={[1, 1.7]} gl={{ antialias: true }}>
      <color attach="background" args={["#0b1015"]} />
      <ambientLight intensity={0.7} />
      <pointLight position={[2, 3, 4]} intensity={8} color="#c8ff35" distance={9} />
      <pointLight position={[-3, -1, 2]} intensity={5} color="#518eff" distance={8} />
      <Grid args={[14, 14]} cellSize={0.5} cellThickness={0.45} cellColor="#263540" sectionSize={2.5} sectionThickness={0.7} sectionColor="#334551" fadeDistance={10} fadeStrength={1.1} position={[0, -1.38, 0]} />
      <FloatingPanel position={[-0.93, 0.25, 0]} size={[2.05, 1.36]} accent="#c8ff35" phase={0.5} tilt={-0.08} />
      <FloatingPanel position={[1.16, 0.57, -0.18]} size={[1.62, 1.05]} accent="#70baff" phase={1.7} tilt={0.1} />
      <FloatingPanel position={[0.42, -0.68, -0.06]} size={[1.45, 0.7]} accent="#db9eff" phase={2.5} tilt={-0.03} />
      <OrbitNode position={[0.45, 1.13, 0.18]} phase={0.2} />
      <OrbitControls enablePan={false} minDistance={4.4} maxDistance={8.2} enableDamping dampingFactor={0.08} />
    </Canvas>
  );
}

function App() {
  const [activeFileName, setActiveFileName] = useState("App.tsx");
  const [openFiles, setOpenFiles] = useState(["App.tsx", "orbit.config.ts"]);
  const [fileContents, setFileContents] = useState<Record<string, string>>(() => Object.fromEntries(FILES.map((file) => [file.name, file.code])));
  const [activeActivity, setActiveActivity] = useState<"explorer" | "search" | "source" | "extensions">("explorer");
  const [bottomPanel, setBottomPanel] = useState<"terminal" | "output" | "problems">("terminal");
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalLines, setTerminalLines] = useState<TerminalLine[]>([
    { tone: "muted", text: "orbit@workspace  ~/projects/orbit-ide" },
    { tone: "ok", text: "✓ workspace ready · 12 languages available" },
    { tone: "muted", text: "Type a command and press Enter" },
  ]);
  const [commandPalette, setCommandPalette] = useState(false);
  const [extensionQuery, setExtensionQuery] = useState("");
  const [installedExtensions, setInstalledExtensions] = useState(() => new Set(EXTENSIONS.filter((item) => item.installed).map((item) => item.name)));
  const [saved, setSaved] = useState(true);
  const [runCount, setRunCount] = useState(0);

  const activeFile = FILES.find((file) => file.name === activeFileName) ?? FILES[0];
  const currentCode = fileContents[activeFile.name] ?? activeFile.code;
  const filteredExtensions = EXTENSIONS.filter((item) => `${item.name} ${item.publisher} ${item.detail}`.toLowerCase().includes(extensionQuery.toLowerCase()));
  const lineCount = currentCode.split("\n").length;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandPalette((value) => !value);
      }
      if (event.key === "Escape") setCommandPalette(false);
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        setSaved(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openFile = (name: string) => {
    setActiveFileName(name);
    setOpenFiles((current) => current.includes(name) ? current : [...current, name]);
  };

  const closeFile = (name: string) => {
    const next = openFiles.filter((file) => file !== name);
    setOpenFiles(next);
    if (name === activeFileName && next.length) setActiveFileName(next[next.length - 1]);
  };

  const runCommand = (command: string) => {
    const clean = command.trim();
    if (!clean) return;
    const response: TerminalLine[] = [{ text: `orbit@workspace $ ${clean}`, tone: "accent" }];
    if (clean === "clear") {
      setTerminalLines([]);
    } else if (clean === "build" || clean === "pnpm build") {
      setTerminalLines((current) => [...current, ...response, { text: "vite v7.3.7 building for production...", tone: "muted" }, { text: "✓ 48 modules transformed", tone: "ok" }, { text: "✓ built in 1.12s · dist/public", tone: "ok" }]);
    } else if (clean === "help") {
      setTerminalLines((current) => [...current, ...response, { text: "Available: build · orbit · clear · help", tone: "muted" }]);
    } else if (clean === "orbit") {
      setTerminalLines((current) => [...current, ...response, { text: "3D viewport is live · drag to orbit · wheel to zoom", tone: "ok" }]);
    } else {
      setTerminalLines((current) => [...current, ...response, { text: `command not found: ${clean} · type help`, tone: "warn" }]);
    }
    setTerminalInput("");
  };

  const runWorkspace = () => {
    setRunCount((count) => count + 1);
    setBottomPanel("terminal");
    setTerminalLines((current) => [...current, { text: `▶ run ${activeFile.name}`, tone: "accent" }, { text: `✓ ${activeFile.language} workspace compiled successfully`, tone: "ok" }]);
  };

  const toggleExtension = (name: string) => {
    setInstalledExtensions((current) => {
      const next = new Set(current);
      if (next.has(name)) next.delete(name); else next.add(name);
      return next;
    });
  };

  const commandItems = [
    { icon: <Play size={15} />, label: "Run workspace", action: runWorkspace },
    { icon: <Files size={15} />, label: "Open file explorer", action: () => setActiveActivity("explorer") },
    { icon: <Puzzle size={15} />, label: "Browse extensions", action: () => setActiveActivity("extensions") },
    { icon: <SquareTerminal size={15} />, label: "Toggle terminal", action: () => setBottomPanel("terminal") },
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-lockup" onClick={() => setCommandPalette(true)} role="button" tabIndex={0}>
          <div className="orbit-mark"><span /><i /></div>
          <span className="wordmark">ORBIT <b>/</b> IDE</span>
        </div>
        <div className="workspace-breadcrumb">
          <span className="crumb-muted">workspace</span><ChevronRight size={13} /><span>orbit-ide</span><ChevronRight size={13} /><span className="crumb-muted">src</span><ChevronRight size={13} /><span className="crumb-active">{activeFile.name}</span>
        </div>
        <div className="top-actions">
          <button className="branch-chip" type="button"><GitBranch size={14} /> main <ChevronDown size={12} /></button>
          <button className="icon-button subtle" type="button" aria-label="Search" onClick={() => setActiveActivity("search")}><Search size={16} /></button>
          <button className="icon-button subtle" type="button" aria-label="Command palette" onClick={() => setCommandPalette(true)}><Command size={16} /></button>
          <button className="icon-button" type="button" aria-label="Account"><CircleDot size={16} /></button>
        </div>
      </header>

      <div className="app-body">
        <aside className="activity-rail" aria-label="Activity bar">
          <div className="activity-top">
            <button className={`activity-button ${activeActivity === "explorer" ? "active" : ""}`} onClick={() => setActiveActivity("explorer")} aria-label="Explorer"><Files size={20} /></button>
            <button className={`activity-button ${activeActivity === "search" ? "active" : ""}`} onClick={() => setActiveActivity("search")} aria-label="Search"><Search size={20} /></button>
            <button className={`activity-button ${activeActivity === "source" ? "active" : ""}`} onClick={() => setActiveActivity("source")} aria-label="Source control"><GitBranch size={20} /></button>
            <button className={`activity-button ${activeActivity === "extensions" ? "active" : ""}`} onClick={() => setActiveActivity("extensions")} aria-label="Extensions"><Puzzle size={20} /><span className="notification-dot">3</span></button>
          </div>
          <div className="activity-bottom">
            <button className="activity-button" aria-label="Settings"><Settings2 size={19} /></button>
            <button className="activity-button" aria-label="Account"><Circle size={19} /></button>
          </div>
        </aside>

        <aside className="sidebar">
          {activeActivity === "extensions" ? (
            <div className="sidebar-content extension-sidebar">
              <div className="panel-heading"><div><span className="eyebrow">MARKETPLACE</span><h2>Extensions</h2></div><button className="icon-button subtle" aria-label="More extension options"><MoreHorizontal size={16} /></button></div>
              <div className="extension-search"><Search size={14} /><input value={extensionQuery} onChange={(event) => setExtensionQuery(event.target.value)} placeholder="Search extensions" /></div>
              <div className="extension-count"><span>{installedExtensions.size} installed</span><span>{LANGUAGES.length} languages</span></div>
              <div className="extension-list">{filteredExtensions.map((extension) => <ExtensionRow key={extension.name} extension={extension} installed={installedExtensions.has(extension.name)} onToggle={() => toggleExtension(extension.name)} />)}</div>
              <div className="language-roster"><span className="eyebrow">LANGUAGE RUNTIME</span><div className="language-cloud">{LANGUAGES.map((language) => <span key={language}>{language}</span>)}</div></div>
            </div>
          ) : activeActivity === "search" ? (
            <div className="sidebar-content"><div className="panel-heading"><div><span className="eyebrow">WORKSPACE</span><h2>Search</h2></div></div><div className="extension-search"><Search size={14} /><input autoFocus placeholder="Search across files" /></div><div className="empty-side"><Search size={28} strokeWidth={1} /><p>Search the workspace</p><span>Use ⌘K to jump anywhere.</span></div></div>
          ) : activeActivity === "source" ? (
            <div className="sidebar-content"><div className="panel-heading"><div><span className="eyebrow">GIT</span><h2>Source control</h2></div><button className="icon-button subtle" aria-label="Refresh source control"><RefreshCw size={15} /></button></div><div className="source-branch"><GitBranch size={16} /><span>main</span><span className="source-count">0</span></div><div className="empty-side"><GitCommitHorizontal size={28} strokeWidth={1} /><p>Working tree clean</p><span>Everything is synced to origin.</span></div></div>
          ) : (
            <div className="sidebar-content">
              <div className="panel-heading"><div><span className="eyebrow">EXPLORER</span><h2>orbit-ide</h2></div><div className="panel-actions"><button className="icon-button subtle" aria-label="New file"><Plus size={15} /></button><button className="icon-button subtle" aria-label="More explorer options"><MoreHorizontal size={16} /></button></div></div>
              <div className="tree-root"><ChevronDown size={14} /><FolderOpen size={15} className="folder-icon" /><span>ORBIT-IDE</span></div>
              <div className="tree-nested"><div className="tree-section"><ChevronDown size={14} /><span className="folder-icon muted-folder"><Folder size={14} /></span><span>src</span></div>{FILES.map((file) => <button className={`file-row ${activeFileName === file.name ? "active" : ""}`} key={file.name} onClick={() => openFile(file.name)}><span className="file-chevron">{activeFileName === file.name ? <ChevronDown size={13} /> : <span />}</span><span className="file-type" style={{ color: file.color }}>{fileIcon(file, 14)}</span><span>{file.name}</span>{file.name === "App.tsx" && <span className="file-state">M</span>}</button>)}</div>
              <div className="tree-section collapsed"><ChevronRight size={14} /><Folder size={14} className="muted-folder" /><span>public</span></div><div className="tree-section collapsed"><ChevronRight size={14} /><Folder size={14} className="muted-folder" /><span>components</span></div>
              <div className="sidebar-note"><Sparkles size={14} /><span>Make the surface yours.</span></div>
            </div>
          )}
        </aside>

        <main className="main-workspace">
          <div className="editor-and-scene">
            <section className="editor-column">
              <div className="editor-tabs">
                {openFiles.map((name) => { const file = FILES.find((item) => item.name === name) ?? FILES[0]; return <button className={`editor-tab ${activeFileName === name ? "active" : ""}`} key={name} onClick={() => setActiveFileName(name)}><span style={{ color: file.color }}>{fileIcon(file, 14)}</span><span>{name}</span>{name === activeFileName && !saved ? <Circle size={7} fill="currentColor" /> : <X size={13} className="tab-close" onClick={(event) => { event.stopPropagation(); closeFile(name); }} />}</button>; })}
                <button className="new-tab" onClick={() => setCommandPalette(true)} aria-label="New tab"><Plus size={15} /></button>
                <div className="editor-tab-actions"><button className="icon-button subtle" aria-label="Split editor"><LayoutPanelLeft size={15} /></button><button className="icon-button subtle" aria-label="More editor actions"><MoreHorizontal size={16} /></button></div>
              </div>
              <div className="editor-toolbar"><div className="symbol-path"><span className="symbol-dot" /> <span>{activeFile.name}</span> <ChevronRight size={12} /><span className="muted-text">App</span></div><div className="editor-tools"><span className="saved-state">{saved ? <><Check size={13} /> Saved</> : "Unsaved changes"}</span><button className="run-button" onClick={runWorkspace}><Play size={13} fill="currentColor" /> Run <span>⌘↵</span></button><button className="icon-button subtle" aria-label="More editor actions"><Maximize2 size={14} /></button></div></div>
              <div className="code-surface"><div className="line-numbers" aria-hidden="true">{Array.from({ length: lineCount }, (_, index) => <span key={index}>{index + 1}</span>)}</div><textarea value={currentCode} onChange={(event) => { setSaved(false); setFileContents((current) => ({ ...current, [activeFile.name]: event.target.value })); }} spellCheck={false} aria-label={`Editing ${activeFile.name}`} /></div>
              <div className="breadcrumbs"><Folder size={13} /><span>src</span><ChevronRight size={12} /><span>{activeFile.name}</span><ChevronRight size={12} /><span className="muted-text">{activeFile.language}</span></div>
            </section>

            <section className="spatial-column">
              <div className="spatial-header"><div><span className="eyebrow">SPATIAL VIEWPORT</span><h2>workspace / live</h2></div><div className="spatial-actions"><span className="live-pip"><i /> LIVE</span><button className="icon-button subtle" aria-label="Toggle viewport panel"><PanelLeftClose size={15} /></button><button className="icon-button subtle" aria-label="More viewport options"><MoreHorizontal size={16} /></button></div></div>
              <div className="scene-frame"><SpatialScene /><div className="scene-readout top-left"><span>ORBITAL FIELD</span><b>03 / 03</b></div><div className="scene-readout bottom-left"><span><Radio size={12} /> DRAG TO EXPLORE</span><b>CAM 01 · 37°</b></div><div className="scene-signal"><span className="signal-bar" /><span className="signal-bar" /><span className="signal-bar active" /><span className="signal-bar" /><span className="signal-bar" /></div></div>
              <div className="spatial-footer"><span><Cpu size={13} /> WebGL / accelerated</span><span><Activity size={13} /> 60 FPS</span><span><Zap size={13} /> low latency</span></div>
            </section>
          </div>

          <section className="bottom-panel">
            <div className="bottom-tabs"><button className={bottomPanel === "terminal" ? "active" : ""} onClick={() => setBottomPanel("terminal")}><TerminalSquare size={14} /> TERMINAL</button><button className={bottomPanel === "output" ? "active" : ""} onClick={() => setBottomPanel("output")}><Archive size={14} /> OUTPUT</button><button className={bottomPanel === "problems" ? "active" : ""} onClick={() => setBottomPanel("problems")}><Activity size={14} /> PROBLEMS <span className="badge-zero">0</span></button><div className="bottom-tab-spacer" /><button className="icon-button subtle" aria-label="Clear terminal" onClick={() => setTerminalLines([])}><Trash2 size={14} /></button><button className="icon-button subtle" aria-label="Close terminal"><Minus size={15} /></button></div>
            {bottomPanel === "terminal" ? <div className="terminal-body"><div className="terminal-output">{terminalLines.map((line, index) => <div className={`terminal-line ${line.tone ?? ""}`} key={`${line.text}-${index}`}><span className="terminal-caret">{line.tone === "accent" ? "›" : "·"}</span>{line.text}</div>)}</div><form className="terminal-input-row" onSubmit={(event) => { event.preventDefault(); runCommand(terminalInput); }}><span>›</span><input value={terminalInput} onChange={(event) => setTerminalInput(event.target.value)} placeholder="Run a command..." aria-label="Terminal input" /></form></div> : bottomPanel === "output" ? <div className="panel-placeholder"><Check size={18} /><span>No output yet. Run the workspace to stream build output here.</span></div> : <div className="panel-placeholder"><Check size={18} /><span>No problems detected across the workspace.</span></div>}
          </section>
        </main>
      </div>

      <footer className="statusbar"><div className="status-left"><span><GitBranch size={13} /> main*</span><span><GitPullRequest size={13} /> 0</span><span className="sync-status"><ArrowUpRight size={13} /> synced</span></div><div className="status-center"><span>Orbit workspace</span><span className="status-separator">·</span><span>session {String(runCount).padStart(2, "0")}</span></div><div className="status-right"><span>Ln 1, Col 1</span><span>Spaces: 2</span><span>UTF-8</span><span>{activeFile.language}</span><span><BellIcon /></span></div></footer>

      {commandPalette && <div className="command-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCommandPalette(false); }}><div className="command-palette"><div className="command-search"><Command size={16} /><input autoFocus placeholder="Search commands..." onKeyDown={(event) => { if (event.key === "Escape") setCommandPalette(false); }} /><span>ESC</span></div><div className="command-list"><span className="command-group-label">COMMAND PALETTE</span>{commandItems.map((item) => <button key={item.label} onClick={() => { item.action(); setCommandPalette(false); }}><span className="command-icon">{item.icon}</span><span>{item.label}</span><ArrowDownToLine size={13} className="command-enter" /></button>)}</div><div className="command-footer"><span><Keyboard size={12} /> ↑↓ navigate</span><span><span className="keycap">↵</span> run</span><span><span className="keycap">esc</span> close</span></div></div></div>}
    </div>
  );
}

function ExtensionRow({ extension, installed, onToggle }: { extension: (typeof EXTENSIONS)[number]; installed: boolean; onToggle: () => void }) {
  return <div className="extension-row"><div className="extension-icon" style={{ color: extension.color, borderColor: `${extension.color}55` }}>{extension.icon}</div><div className="extension-copy"><strong>{extension.name}</strong><span>{extension.publisher} · {extension.detail}</span></div><button className={`install-button ${installed ? "installed" : ""}`} onClick={onToggle}>{installed ? <Check size={13} /> : "Install"}</button></div>;
}

function BellIcon() {
  return <span className="bell-icon"><span /></span>;
}

export default App;
