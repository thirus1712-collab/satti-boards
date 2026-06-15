import React, { useState, useEffect, useRef } from 'react';
import { LayoutDashboard, Plus, MessageSquare, ListFilter, ArrowLeft, User, AlignLeft, Send, Calendar, CheckSquare, Layers, Save, Edit3, Trash2, RotateCcw, Image, Crop, Move, ShieldAlert, ShieldCheck, Settings, X } from 'lucide-react';

// =========================================================================
// HIGH VIBRANCY INLINE STYLE DEFINITIONS (GUARANTEED BROWSER RENDERING)
// =========================================================================
const STYLES = {
  appBackground: {
    backgroundColor: '#020617',
    backgroundImage: 'linear-gradient(to bottom, #020617, #0f172a, #020617)',
    minHeight: '100vh',
    color: '#f8fafc',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px 32px',
    backgroundColor: '#020617',
    borderBottom: '3px solid #6366f1',
    boxShadow: '0 20px 25px -5px rgba(99, 102, 241, 0.15)',
  },
  logoIcon: {
    padding: '10px',
    background: 'linear-gradient(135deg, #6366f1, #d946ef, #06b6d4)',
    borderRadius: '12px',
    boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.4)',
    color: '#ffffff',
  },
  mainTitle: {
    fontSize: '24px',
    fontWeight: '900',
    letterSpacing: '3px',
    background: 'linear-gradient(to right, #f43f5e, #eab308, #06b6d4)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    margin: 0,
  },
  subHeaderButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '12px',
    fontWeight: '900',
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    padding: '12px 20px',
    borderRadius: '12px',
    border: 'none',
    cursor: 'pointer',
    color: '#ffffff',
    background: 'linear-gradient(to right, #4f46e5, #9333ea, #06b6d4)',
    boxShadow: '0 10px 20px rgba(79, 70, 229, 0.3)',
  }
};

// VIBRANT THEMES FOR EACH COLUMN
const THEMES = {
  todo: {
    titleColor: '#f43f5e',
    columnBg: 'rgba(244, 63, 94, 0.06)',
    borderColor: '#f43f5e',
    btnBg: 'linear-gradient(to right, #ec4899, #f43f5e)',
    btnGlow: '0 8px 20px rgba(244, 63, 94, 0.4)',
    addBtnBg: 'rgba(244, 63, 94, 0.12)',
  },
  inprogress: {
    titleColor: '#eab308',
    columnBg: 'rgba(234, 179, 8, 0.06)',
    borderColor: '#eab308',
    btnBg: 'linear-gradient(to right, #eab308, #f97316)',
    btnGlow: '0 8px 20px rgba(234, 179, 8, 0.4)',
    addBtnBg: 'rgba(234, 179, 8, 0.12)',
  },
  done: {
    titleColor: '#06b6d4',
    columnBg: 'rgba(6, 182, 212, 0.06)',
    borderColor: '#06b6d4',
    btnBg: 'linear-gradient(to right, #06b6d4, #10b981)',
    btnGlow: '0 8px 20px rgba(6, 182, 212, 0.4)',
    addBtnBg: 'rgba(6, 182, 212, 0.12)',
  }
};

// =========================================================================
// INTERACTIVE CROPPING & DRAGGING WORKBENCH WORKSPACE COMPONENT
// =========================================================================
function ImageCropper({ imageSrc, onCropComplete, theme }) {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const [imgPos, setImgPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  
  // FIXED: Declared missing scale state framework to prevent cropping crashes
  const [scale, setScale] = useState(1);
  const [customWidth, setCustomWidth] = useState(440);
  const [customHeight, setCustomHeight] = useState(220);

  useEffect(() => {
    if (imageRef.current) {
      const img = imageRef.current;
      img.onload = () => {
        const ratio = img.naturalWidth / img.naturalHeight;
        if (ratio > 2) {
          setCustomHeight(220);
          setCustomWidth(220 * ratio);
        } else {
          setCustomWidth(440);
          setCustomHeight(440 / ratio);
        }
      };
    }
  }, [imageSrc]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - imgPos.x, y: e.clientY - imgPos.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setImgPos({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  const triggerCropProcess = () => {
    if (!imageRef.current) return;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = 440;
    canvas.height = 220;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.drawImage(
      imageRef.current, 
      imgPos.x, 
      imgPos.y, 
      customWidth * scale, 
      customHeight * scale
    );
    
    const croppedBase64 = canvas.toDataURL('image/png');
    onCropComplete(croppedBase64);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', backgroundColor: '#020617', padding: '16px', borderRadius: '14px', border: '1px solid #1e293b' }}>
      <div style={{ fontSize: '12px', fontWeight: '800', color: '#eab308', display: 'flex', alignItems: 'center', gap: '6px' }}>
        <Move size={12} /> DRAG TO REPOSITION OR USE THE EXTENSION SLIDERS BELOW TO STRETCH / EXTEND THE IMAGE
      </div>

      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{
          width: '100%',
          height: '220px',
          backgroundColor: '#0f172a',
          border: '3px dashed #334155',
          borderRadius: '10px',
          overflow: 'hidden',
          position: 'relative',
          cursor: isDragging ? 'grabbing' : 'grab'
        }}
      >
        <img 
          ref={imageRef}
          src={imageSrc} 
          onMouseDown={handleMouseDown}
          draggable="false"
          style={{
            position: 'absolute',
            left: `${imgPos.x}px`,
            top: `${imgPos.y}px`,
            width: `${customWidth * scale}px`,
            height: `${customHeight * scale}px`,
            transformOrigin: '0 0',
            userSelect: 'none',
            maxWidth: 'none'
          }}
          alt="Cropping engine preview input"
        />
        <div style={{ position: 'absolute', inset: '0px', border: '2px solid #eab308', pointerEvents: 'none', opacity: 0.4 }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', backgroundColor: '#0f172a', padding: '12px', borderRadius: '10px', border: '1px solid #1e293b' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#64748b', width: '90px' }}>ZOOM ZOOM:</span>
          <input 
            type="range" min="0.1" max="3" step="0.02" 
            value={scale} onChange={(e) => setScale(parseFloat(e.target.value))}
            style={{ flex: 1, accentColor: theme.titleColor }}
          />
          <span style={{ fontSize: '10px', fontFamily: 'monospace', color: '#94a3b8', width: '35px' }}>{Math.round(scale * 100)}%</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#64748b', width: '90px' }}>EXTEND WIDTH:</span>
          <input 
            type="range" min="100" max="1200" step="5" 
            value={customWidth} onChange={(e) => setCustomWidth(parseInt(e.target.value))}
            style={{ flex: 1, accentColor: '#06b6d4' }}
          />
          <span style={{ fontSize: '10px', fontFamily: 'monospace', color: '#94a3b8', width: '35px' }}>{customWidth}px</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#64748b', width: '90px' }}>EXTEND HEIGHT:</span>
          <input 
            type="range" min="100" max="800" step="5" 
            value={customHeight} onChange={(e) => setCustomHeight(parseInt(e.target.value))}
            style={{ flex: 1, accentColor: '#d946ef' }}
          />
          <span style={{ fontSize: '10px', fontFamily: 'monospace', color: '#94a3b8', width: '35px' }}>{customHeight}px</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={() => { setScale(1); setCustomWidth(440); setCustomHeight(220); setImgPos({ x: 0, y: 0 }); }}
            style={{ background: '#1e293b', border: 'none', color: '#cbd5e1', padding: '4px 10px', borderRadius: '6px', fontSize: '10px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            Reset Dimensions to Frame
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '4px' }}>
        <button
          type="button"
          onClick={triggerCropProcess}
          style={{
            background: 'linear-gradient(to right, #eab308, #f97316)',
            boxShadow: '0 4px 12px rgba(234, 179, 8, 0.3)',
            color: '#000000', border: 'none', padding: '10px 20px', borderRadius: '8px',
            fontSize: '12px', fontWeight: '900', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px'
          }}
        >
          <Crop size={13} style={{ strokeWidth: 3 }} /> CONFIRM CROP
        </button>
      </div>
    </div>
  );
}

// =========================================================================
// INDIVIDUAL TASK CARD COMPONENT
// =========================================================================
function TaskCard({ task, columnId, theme, onCardClick, onDeleteClick, isLeader }) {
  return (
    <div 
      onClick={() => onCardClick(task, columnId)}
      style={{
        position: 'relative',
        backgroundColor: '#0f172a',
        border: `2px solid ${theme.borderColor}`,
        padding: '20px',
        borderRadius: '14px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '4px',
        background: theme.btnBg,
        borderRadius: '14px 14px 0 0'
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '8px' }}>
        <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#ffffff', margin: 0, letterSpacing: '0.5px', flex: 1 }}>
          {task.title}
        </h4>
        {isLeader && (
          <button
            onClick={(e) => {
              e.stopPropagation(); 
              onDeleteClick(task.id, columnId);
            }}
            style={{
              background: 'rgba(244, 63, 94, 0.15)',
              border: '1px solid #f43f5e',
              color: '#f43f5e',
              padding: '6px',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            title="Delete Card"
          >
            <Trash2 size={13} style={{ strokeWidth: 2.5 }} />
          </button>
        )}
      </div>

      {task.embeddedImage && (
        <div style={{ width: '100%', maxHeight: '110px', overflow: 'hidden', borderRadius: '8px', border: '1px solid #1e293b' }}>
          <img src={task.embeddedImage} style={{ width: '100%', objectFit: 'cover' }} alt="Card thumbnail" />
        </div>
      )}

      {task.desc && (
        <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0, lineHeight: '1.6' }}>
          {task.desc}
        </p>
      )}

      {task.dueDate && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#cbd5e1', backgroundColor: '#1e293b', padding: '4px 8px', borderRadius: '6px', alignSelf: 'start' }}>
          <Calendar size={12} style={{ color: '#eab308' }} />
          <span>Due: <b>{task.dueDate}</b></span>
        </div>
      )}

      {(task.targetDeadline || task.schedulePhase || task.resourceNode) && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', backgroundColor: '#020617', padding: '8px', borderRadius: '8px', border: '1px solid #1e293b', fontSize: '10px', color: '#94a3b8' }}>
          {task.targetDeadline && <div>Deadline: <span style={{ color: '#f43f5e', fontWeight: 'bold' }}>{task.targetDeadline}</span></div>}
          {task.schedulePhase && <div>Phase: <span style={{ color: '#eab308', fontWeight: 'bold' }}>{task.schedulePhase}</span></div>}
          {task.resourceNode && <div>Node: <span style={{ color: '#06b6d4', fontWeight: 'bold' }}>{task.resourceNode}</span></div>}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px', paddingTop: '12px', borderTop: '1px solid #1e293b' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: theme.titleColor, fontWeight: '900', fontSize: '12px' }}>
          <MessageSquare size={13} />
          <span>{task.comments ? task.comments.length : 0} Comments</span>
        </div>
        <div style={{ backgroundColor: '#1e293b', border: `1px solid ${theme.borderColor}`, color: '#ffffff', padding: '4px 8px', borderRadius: '6px', fontSize: '10px', fontWeight: '900' }}>
          {task.assignedTo}
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// MAIN CORE ENGINE APPLICATION
// =========================================================================
export default function App() {
  const [currentUser, setCurrentUser] = useState('LEADER');

  const [board, setBoard] = useState({
    todo: [{ id: 'task-1', title: 'Setup Node.js Backend API routes', desc: 'Initialize express framework, setup controllers and routing folder patterns.', assignedTo: 'JOHN', comments: ['Great start!'], embeddedImage: null, dueDate: '2026-06-25', targetDeadline: '2026-11-15', schedulePhase: 'Phase-1 Architectural Setup', resourceNode: 'Node-Alpha-01' }],
    inprogress: [
      { id: 'task-2', title: 'Design Landing Page UI Layout', desc: 'Create wireframes and layout structures using custom grid frames.', assignedTo: 'ALEX', comments: [], embeddedImage: null, dueDate: '2026-06-20', targetDeadline: '2026-11-30', schedulePhase: 'Phase-2 UI Workbench', resourceNode: 'Node-Beta-04' },
      { id: 'task-3', title: 'Integrate Lucide Icons library', desc: 'Import core interface assets for column actions.', assignedTo: 'SAM', comments: [], embeddedImage: null, dueDate: '', targetDeadline: '', schedulePhase: '', resourceNode: '' }
    ],
    done: [{ id: 'task-4', title: 'Initialize Vite Workspace', desc: 'Scaffold project base folder and clean default CSS structures.', assignedTo: 'DEV', comments: ['Setup complete.'], embeddedImage: null, dueDate: '2026-06-10', targetDeadline: '2026-06-01', schedulePhase: 'Phase-0 Base Scaffold', resourceNode: 'Node-Master-00' }]
  });

  const [deletedCards, setDeletedCards] = useState([]);
  const [columns] = useState([
    { id: 'todo', title: 'To Do', theme: THEMES.todo },
    { id: 'inprogress', title: 'In Progress', theme: THEMES.inprogress },
    { id: 'done', title: 'Done', theme: THEMES.done }
  ]);

  const [isAddingToColumn, setIsAddingToColumn] = useState(null);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDueDate, setNewTaskDueDate] = useState("");
  
  const [viewMode, setViewMode] = useState("board"); 
  const [activeTaskData, setActiveTaskData] = useState(null); 
  const [commentText, setCommentText] = useState("");
  const [isEditingDesc, setIsEditingDesc] = useState(false);
  
  const [isLeaderPanelEditing, setIsLeaderPanelEditing] = useState(false);
  const [leaderPanelFields, setLeaderPanelFields] = useState({
    targetDeadline: '',
    schedulePhase: '',
    resourceNode: ''
  });

  const [liveTitleText, setLiveTitleText] = useState("");
  const [liveDescText, setLiveDescText] = useState("");
  const [liveDueDate, setLiveDueDate] = useState("");
  const [liveAssignedTo, setLiveAssignedTo] = useState("");

  const [rawUploadedSrc, setRawUploadedSrc] = useState(null);
  const [croppedFinalProduct, setCroppedFinalProduct] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const rightNow = Date.now();
      setDeletedCards((prev) => 
        prev.filter((item) => rightNow - item.deletedAt < 5 * 60 * 1000)
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Sync effect hook to dynamically fetch initial board state
  useEffect(() => {
  const loadBoardData = async () => {
    try {
      const response = await fetch('http://127.0.0.1:5000/api/board');
      if (response.ok) {
        const savedBoardState = await response.json();
        if (savedBoardState && typeof savedBoardState === 'object' && Object.keys(savedBoardState).length > 0) {
          setBoard(savedBoardState);
        }
      }
    } catch (err) {
      console.warn("Backend server offline. Using active local workspace fallback.", err);
    }
  };

  loadBoardData();
}, []);

const handleDeleteCard = async (cardId, columnId) => {
  if (currentUser !== 'LEADER') return;

  const targetCard = board[columnId]?.find(t => t.id === cardId);
  if (!targetCard) return;

  const trashPayload = { 
    ...targetCard, 
    originalColumnId: columnId, 
    deletedAt: Date.now() 
  };

  setBoard({
    ...board,
    [columnId]: board[columnId].filter(t => t.id !== cardId)
  });
  setDeletedCards([...deletedCards, trashPayload]);

  try {
    await fetch('http://localhost:5000/api/trash', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(trashPayload)
    });
  } catch (error) {
    console.error("Database status un-synchronized.", error);
  }
};

const handleRestoreCard = async (restoreId) => {
  if (currentUser !== 'LEADER') return;
  const backupItem = deletedCards.find(item => item.id === restoreId);
  if (!backupItem) return;

  const { originalColumnId, deletedAt, ...cleanCard } = backupItem;
  setBoard({
    ...board,
    [originalColumnId]: [...(board[originalColumnId] || []), cleanCard]
  });
  setDeletedCards(deletedCards.filter(item => item.id !== restoreId));

  try {
    await fetch(`http://localhost:5000/api/trash/${restoreId}`, {
      method: 'DELETE'
    });
  } catch (error) {
    console.error("Database restore sync paused.", error);
  }
};

  const handleFileExplorerUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setRawUploadedSrc(reader.result); 
      setCroppedFinalProduct(null);
    };
    reader.readAsDataURL(file);
  };

  const handleCropSaveExecution = async (base64Result) => {
    setCroppedFinalProduct(base64Result);
    setRawUploadedSrc(null); 
    
    if (activeTaskData) {
      const { task, columnId } = activeTaskData;
      const updatedTask = { ...task, embeddedImage: base64Result };
      const updatedColumnTasks = board[columnId].map(t => t.id === task.id ? updatedTask : t);
      
      setBoard({ ...board, [columnId]: updatedColumnTasks });
      setActiveTaskData({ columnId, task: updatedTask });

      // FIXED: Push data right to database structure instantly
      try {
        await fetch(`http://localhost:5000/api/board/${columnId}/cards/${task.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedTask)
        });
      } catch (error) {
        console.error("Failed to commit image modification to server cluster.", error);
      }
    }
  };

const handleAddCard = async (columnId) => {
  if (!newTaskTitle.trim()) return;

  const newCardPayload = { 
    id: `task-${Date.now()}`, 
    title: newTaskTitle, 
    desc: "", 
    assignedTo: "DEV", 
    comments: [], 
    embeddedImage: null,
    dueDate: currentUser === 'LEADER' ? newTaskDueDate : "",
    targetDeadline: "",
    schedulePhase: "",
    resourceNode: ""
  };

  // 1. Update the UI right away so it feels instantly fast
  setBoard({ 
    ...board, 
    [columnId]: [...(board[columnId] || []), newCardPayload]
  });
  setNewTaskTitle("");
  setNewTaskDueDate("");
  setIsAddingToColumn(null);

  // 2. HTTP POST Request to send the card info to the backend server
  try {
    await fetch(`http://localhost:5000/api/board/${columnId}/cards`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCardPayload)
    });
    console.log("Card saved to server successfully!");
  } catch (error) {
    console.error("Error backing up card creation payload to server:", error);
  }
};


const handleSaveWorkspaceData = async () => {
  if (!activeTaskData) return;
  const { task, columnId } = activeTaskData;

  const finalTitle = currentUser === 'LEADER' ? liveTitleText : task.title;
  const finalDueDate = currentUser === 'LEADER' ? liveDueDate : task.dueDate;
  const finalAssigned = currentUser === 'LEADER' ? liveAssignedTo : task.assignedTo;

  const updatedTask = { 
    ...task, 
    title: finalTitle,
    desc: liveDescText,
    dueDate: finalDueDate,
    assignedTo: finalAssigned,
    embeddedImage: croppedFinalProduct || task.embeddedImage 
  };

  // 1. Update your UI screen state
  const updatedColumnTasks = board[columnId].map(t => t.id === task.id ? updatedTask : t);
  setBoard({ ...board, [columnId]: updatedColumnTasks });
  setActiveTaskData({ columnId, task: updatedTask });
  setIsEditingDesc(false);

  // 2. Send the updated properties to the backend
  try {
    const response = await fetch(`http://localhost:5000/api/board/${columnId}/cards/${task.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedTask)
    });
    if (response.ok) console.log("Card descriptions synchronized on server.");
  } catch (error) {
    console.error("Network update delayed on remote instances.", error);
  }
};

const handleLeaderPanelSave = async () => {
  if (!activeTaskData) return;
  const { task, columnId } = activeTaskData;

  const updatedTask = {
    ...task,
    targetDeadline: leaderPanelFields.targetDeadline,
    schedulePhase: leaderPanelFields.schedulePhase,
    resourceNode: leaderPanelFields.resourceNode
  };

  // Update UI state
  const updatedColumnTasks = board[columnId].map(t => t.id === task.id ? updatedTask : t);
  setBoard({ ...board, [columnId]: updatedColumnTasks });
  setActiveTaskData({ columnId, task: updatedTask });
  setIsLeaderPanelEditing(false);

  // Save schedule metadata back into server.js storage array
  try {
    await fetch(`http://localhost:5000/api/board/${columnId}/cards/${task.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedTask)
    });
    console.log("Leader configurations updated successfully.");
  } catch (error) {
    console.error("Server synchronization metrics mismatch.", error);
  }
};

const handleAddComment = async () => {
  if (!commentText.trim() || !activeTaskData) return;

  const { task, columnId } = activeTaskData;
  const cardId = task.id;
  const cleanComment = commentText.trim();

  const updatedTask = { ...task, comments: [...(task.comments || []), cleanComment] };
  const updatedColumnTasks = board[columnId].map(t => t.id === task.id ? updatedTask : t);

  setBoard({ ...board, [columnId]: updatedColumnTasks });
  setActiveTaskData({ columnId, task: updatedTask });
  setCommentText("");

  // Dispatch the new comment array element straight down to the node process
  try {
    await fetch(`http://localhost:5000/api/board/${columnId}/cards/${cardId}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ newComment: cleanComment })
    });
    console.log("Comment successfully stored in backend.");
  } catch (error) {
    console.error("Comments logging pipeline offline.", error);
  }
};

  const handleOpenFullScreenDetail = (task, colId) => {
    setActiveTaskData({ task, columnId: colId });
    setLiveTitleText(task.title || "");
    setLiveDescText(task.desc || "");
    setLiveDueDate(task.dueDate || "");
    setLiveAssignedTo(task.assignedTo || "DEV");
    
    setLeaderPanelFields({
      targetDeadline: task.targetDeadline || "",
      schedulePhase: task.schedulePhase || "",
      resourceNode: task.resourceNode || ""
    });

    setCroppedFinalProduct(task.embeddedImage || null);
    setRawUploadedSrc(null);
    setIsEditingDesc(false);
    setIsLeaderPanelEditing(false);
    setViewMode("detail");
  };

  const activeTheme = activeTaskData ? THEMES[activeTaskData.columnId] : THEMES.todo;

  return (
    <div style={STYLES.appBackground}>
      <header style={STYLES.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={STYLES.logoIcon}>
            <LayoutDashboard size={22} />
          </div>
          <h1 style={STYLES.mainTitle}>SATTI BOARDS</h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#0f172a', padding: '6px 14px', borderRadius: '12px', border: '1px solid #334155' }}>
          <span style={{ fontSize: '11px', fontWeight: '900', color: '#94a3b8', letterSpacing: '1px' }}>WORKSPACE ROLE:</span>
          <button 
            onClick={() => { setCurrentUser('LEADER'); setViewMode('board'); }}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '4px', border: 'none', padding: '6px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: '900', cursor: 'pointer',
              background: currentUser === 'LEADER' ? 'linear-gradient(to right, #06b6d4, #10b981)' : '#1e293b',
              color: '#ffffff'
            }}
          >
            <ShieldCheck size={12} /> LEADER (YOU)
          </button>
          <button 
            onClick={() => { setCurrentUser('TEAMMATE'); setViewMode('board'); }}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '4px', border: 'none', padding: '6px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: '900', cursor: 'pointer',
              background: currentUser === 'TEAMMATE' ? 'linear-gradient(to right, #f43f5e, #d946ef)' : '#1e293b',
              color: '#ffffff'
            }}
          >
            <ShieldAlert size={12} /> TEAMMATE
          </button>
        </div>
      </header>

      {viewMode === "board" && (
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ padding: '24px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1e293b', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: '900', margin: 0, color: '#ffffff', letterSpacing: '0.5px' }}>
                Core Engine Sprint Board {currentUser === 'LEADER' ? '(Admin Mode)' : '(View Metadata Mode)'}
              </h2>
              <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0 0', fontWeight: '500' }}>
                {currentUser === 'LEADER' ? 'You have structural authorization to assign names and due dates.' : 'Teammates can view card schedules and handle local lane tasks.'}
              </p>
            </div>
          </div>

          {currentUser === 'LEADER' && deletedCards.length > 0 && (
            <div style={{ margin: '20px 32px 0 32px', padding: '16px 24px', backgroundColor: 'rgba(234, 179, 8, 0.1)', border: '2px dashed #eab308', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#eab308', display: 'inline-block' }}></span>
                <span style={{ fontSize: '13px', fontWeight: '900', color: '#eab308', letterSpacing: '1px', textTransform: 'uppercase' }}>
                  Safety Undo Vault (Items persist for 5 minutes max)
                </span>
              </div>
              
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {deletedCards.map((item) => (
                  <div key={item.id} style={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '10px', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: '16px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.5)' }}>
                    <span style={{ fontSize: '13px', fontWeight: '700', color: '#cbd5e1' }}>{item.title}</span>
                    <button onClick={() => handleRestoreCard(item.id)} style={{ background: 'linear-gradient(to right, #06b6d4, #10b981)', color: '#ffffff', border: 'none', padding: '6px 12px', borderRadius: '6px', fontSize: '11px', fontWeight: '900', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <RotateCcw size={12} style={{ strokeWidth: 3 }} /> Restore
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <main style={{ flex: 1, padding: '32px', overflowX: 'auto' }}>
            <div style={{ display: 'flex', gap: '28px', alignItems: 'start', height: '100%' }}>
              {columns.map((col) => (
                <div key={col.id} style={{ width: '340px', backgroundColor: col.theme.columnBg, border: `3px solid ${col.theme.borderColor}`, borderRadius: '20px', padding: '24px', display: 'flex', flexDirection: 'column', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justify: 'space-between', marginBottom: '20px', paddingBottom: '12px', borderBottom: '2px solid #1e293b' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: '900', color: col.theme.titleColor, letterSpacing: '2px', textTransform: 'uppercase', margin: 0 }}>
                      {col.title}
                    </h3>
                    <span style={{ backgroundColor: '#020617', color: '#ffffff', border: `1px solid ${col.theme.borderColor}`, padding: '2px 10px', borderRadius: '8px', fontSize: '13px', fontWeight: '900' }}>
                      {board?.[col.id]?.length || 0}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto', minHeight: '150px' }}>
                    {board?.[col.id]?.map((task) => (
                      <TaskCard 
                        key={task.id} 
                        task={task} 
                        columnId={col.id} 
                        theme={col.theme} 
                        onCardClick={handleOpenFullScreenDetail} 
                        onDeleteClick={handleDeleteCard}
                        isLeader={currentUser === 'LEADER'}
                      />
                    ))}
                  </div>

                  {isAddingToColumn === col.id ? (
                    <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px', backgroundColor: '#020617', padding: '16px', borderRadius: '12px', border: '1px solid #1e293b' }}>
                      <textarea
                        autoFocus
                        placeholder="Card title..."
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        style={{ width: '100%', backgroundColor: '#0f172a', color: '#ffffff', padding: '10px', borderRadius: '8px', border: '1px solid #334155', outline: 'none', resize: 'none', height: '60px' }}
                      />
                      
                      {currentUser === 'LEADER' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <span style={{ fontSize: '10px', color: '#64748b', fontWeight: 'bold' }}>SET DUE DATE (OPTIONAL):</span>
                          <input 
                            type="date" 
                            value={newTaskDueDate} 
                            onChange={(e) => setNewTaskDueDate(e.target.value)}
                            style={{ backgroundColor: '#0f172a', color: '#ffffff', border: '1px solid #334155', padding: '6px', borderRadius: '6px', fontSize: '12px', outline: 'none' }}
                          />
                        </div>
                      )}

                      <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center' }}>
                        <button onClick={() => setIsAddingToColumn(null)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontWeight: '900', fontSize: '12px' }}>Cancel</button>
                        <button 
                          onClick={() => handleAddCard(col.id)} 
                          style={{ background: col.theme.btnBg, boxShadow: col.theme.btnGlow, color: '#ffffff', border: 'none', padding: '8px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: '900', cursor: 'pointer' }}
                        >
                          Confirm Card
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button 
                      onClick={() => setIsAddingToColumn(col.id)}
                      style={{ marginTop: '20px', width: '100%', background: col.theme.addBtnBg, border: `2px dashed ${col.theme.borderColor}`, color: col.theme.titleColor, padding: '14px', borderRadius: '12px', fontSize: '13px', fontWeight: '900', letterSpacing: '1px', textTransform: 'uppercase', cursor: 'pointer', display: 'flex', alignItems: 'center', justify: 'center', gap: '8px' }}
                    >
                      <Plus size={14} style={{ strokeWidth: 3 }} /> Add {col.title} Item
                    </button>
                  )}
                </div>
              ))}
            </div>
          </main>
        </div>
      )}

      {viewMode === "detail" && activeTaskData && (
        <main style={{ flex: 1, padding: '40px', maxWidth: '1000px', width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <button 
              onClick={() => setViewMode("board")}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '1px', padding: '12px 24px', borderRadius: '12px', backgroundColor: '#0f172a', border: `2px solid ${activeTheme.borderColor}`, color: '#ffffff', cursor: 'pointer' }}
            >
              <ArrowLeft size={14} style={{ strokeWidth: 3, color: activeTheme.titleColor }} /> Back to Board
            </button>
          </div>

          <div style={{ backgroundColor: '#020617', border: `3px solid ${activeTheme.borderColor}`, borderRadius: '24px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8)' }}>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'start', paddingBottom: '24px', borderBottom: '2px solid #1e293b' }}>
              <div style={{ padding: '12px', backgroundColor: '#0f172a', borderRadius: '12px', border: `1px solid ${activeTheme.borderColor}`, color: activeTheme.titleColor }}>
                <Layers size={22} />
              </div>
              <div style={{ flex: 1 }}>
                {currentUser === 'LEADER' && isEditingDesc ? (
                  <input 
                    type="text" 
                    value={liveTitleText} 
                    onChange={(e) => setLiveTitleText(e.target.value)}
                    style={{ background: '#0f172a', color: '#ffffff', border: `1px solid ${activeTheme.borderColor}`, padding: '8px 12px', borderRadius: '8px', fontSize: '22px', fontWeight: '900', width: '100%', outline: 'none' }}
                  />
                ) : (
                  <h2 style={{ fontSize: '26px', fontWeight: '900', color: '#ffffff', margin: 0 }}>{activeTaskData.task.title}</h2>
                )}
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
                  <span style={{ fontSize: '11px', fontWeight: '900', color: '#64748b', textTransform: 'uppercase' }}>In Lane:</span>
                  <span style={{ fontSize: '11px', fontWeight: '900', color: activeTheme.titleColor, textTransform: 'uppercase', backgroundColor: activeTheme.addBtnBg, padding: '2px 8px', borderRadius: '6px' }}>
                    {activeTaskData.columnId}
                  </span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
              <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: '28px', minWidth: '300px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '800', color: '#cbd5e1' }}>
                      <AlignLeft size={16} style={{ color: activeTheme.titleColor }} /> Description
                    </div>
                    {!isEditingDesc ? (
                      <button 
                        onClick={() => setIsEditingDesc(true)}
                        style={{ background: '#0f172a', border: '1px solid #334155', color: '#cbd5e1', padding: '6px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                      >
                        <Edit3 size={12} /> Edit Details
                      </button>
                    ) : (
                      <button 
                        onClick={handleSaveWorkspaceData}
                        style={{ background: 'linear-gradient(to right, #06b6d4, #10b981)', border: 'none', color: '#ffffff', padding: '6px 14px', borderRadius: '8px', fontSize: '11px', fontWeight: '900', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                      >
                        <Save size={12} /> Commit Changes
                      </button>
                    )}
                  </div>

                  {isEditingDesc ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <textarea
                        value={liveDescText}
                        onChange={(e) => setLiveDescText(e.target.value)}
                        placeholder="Provide deep structural descriptions for this development vector branch..."
                        style={{ width: '100%', height: '120px', backgroundColor: '#0f172a', color: '#ffffff', border: '1px solid #334155', borderRadius: '12px', padding: '14px', outline: 'none', fontSize: '14px', lineHeight: '1.6', resize: 'vertical' }}
                      />
                      {currentUser === 'LEADER' && (
                        <div style={{ display: 'flex', gap: '16px', backgroundColor: '#0f172a', padding: '16px', borderRadius: '12px', border: '1px solid #1e293b' }}>
                          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#64748b' }}>ASSIGN MEMBER:</span>
                            <input type="text" value={liveAssignedTo} onChange={(e) => setLiveAssignedTo(e.target.value.toUpperCase())} style={{ backgroundColor: '#020617', color: '#ffffff', border: '1px solid #334155', padding: '8px', borderRadius: '6px', fontSize: '12px' }} />
                          </div>
                          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#64748b' }}>DUE DATE:</span>
                            <input type="date" value={liveDueDate} onChange={(e) => setLiveDueDate(e.target.value)} style={{ backgroundColor: '#020617', color: '#ffffff', border: '1px solid #334155', padding: '8px', borderRadius: '6px', fontSize: '12px' }} />
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div style={{ backgroundColor: '#0f172a', padding: '18px', borderRadius: '12px', border: '1px solid #1e293b', fontSize: '14px', lineHeight: '1.6', color: '#cbd5e1' }}>
                      {activeTaskData.task.desc ? activeTaskData.task.desc : <span style={{ color: '#475569', fontStyle: 'italic' }}>No detailed mapping description set for this card cluster node yet.</span>}
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderTop: '1px solid #1e293b', paddingTop: '20px' }}>
                  <div style={{ fontSize: '14px', fontWeight: '800', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Image size={16} style={{ color: '#d946ef' }} /> Image Workbench Engine
                  </div>
                  
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button 
                      onClick={() => fileInputRef.current.click()}
                      style={{ background: '#1e293b', color: '#ffffff', border: 'none', padding: '10px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer' }}
                    >
                      Upload System Reference Image
                    </button>
                    <input type="file" ref={fileInputRef} accept="image/*" onChange={handleFileExplorerUpload} style={{ display: 'none' }} />
                  </div>

                  {rawUploadedSrc && (
                    <ImageCropper imageSrc={rawUploadedSrc} onCropComplete={handleCropSaveExecution} theme={activeTheme} />
                  )}

                  {croppedFinalProduct && !rawUploadedSrc && (
                    <div style={{ position: 'relative', marginTop: '10px', borderRadius: '12px', overflow: 'hidden', border: '2px solid #334155' }}>
                      <img src={croppedFinalProduct} style={{ width: '100%', maxHeight: '300px', objectFit: 'contain', backgroundColor: '#0f172a' }} alt="Active vector layout display" />
                      <button 
                        onClick={() => { setCroppedFinalProduct(null); handleCropSaveExecution(null); }}
                        style={{ position: 'absolute', top: '10px', right: '10px', backgroundColor: '#f43f5e', border: 'none', color: '#ffffff', padding: '6px', borderRadius: '50%', cursor: 'pointer' }}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', borderTop: '1px solid #1e293b', paddingTop: '20px' }}>
                  <div style={{ fontSize: '14px', fontWeight: '800', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <MessageSquare size={16} style={{ color: '#06b6d4' }} /> Collaborative Activity Logs
                  </div>

                  <div style={{ display: 'flex', gap: '12px' }}>
                    <input
                      type="text"
                      placeholder="Log new updates or comment payloads..."
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      style={{ flex: 1, backgroundColor: '#0f172a', color: '#ffffff', border: '1px solid #334155', padding: '12px 16px', borderRadius: '10px', outline: 'none', fontSize: '13px' }}
                    />
                    <button 
                      onClick={handleAddComment}
                      style={{ background: 'linear-gradient(to right, #4f46e5, #9333ea)', border: 'none', color: '#ffffff', padding: '0 20px', borderRadius: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justify: 'center' }}
                    >
                      <Send size={14} />
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {activeTaskData.task.comments && activeTaskData.task.comments.map((cmt, idx) => (
                      <div key={idx} style={{ backgroundColor: '#0f172a', padding: '12px 16px', borderRadius: '8px', border: '1px solid #1e293b', fontSize: '13px', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ backgroundColor: '#1e293b', padding: '4px 6px', borderRadius: '4px', fontSize: '9px', fontWeight: '900', color: '#94a3b8' }}>SYSTEM_USER</div>
                        <div>{cmt}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px', minWidth: '260px' }}>
                <div style={{ backgroundColor: '#0f172a', padding: '20px', borderRadius: '16px', border: '1px solid #1e293b', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ fontSize: '12px', fontWeight: '900', color: '#64748b', letterSpacing: '1px', textTransform: 'uppercase', borderBottom: '1px solid #1e293b', paddingBottom: '8px' }}>
                    Node Metadata
                  </div>
                  <div style={{ fontSize: '13px', color: '#94a3b8' }}>Assigned Core: <b style={{ color: '#ffffff' }}>{activeTaskData.task.assignedTo}</b></div>
                  <div style={{ fontSize: '13px', color: '#94a3b8' }}>System Due Window: <b style={{ color: '#eab308' }}>{activeTaskData.task.dueDate || 'No Frame Allocated'}</b></div>
                </div>

                <div style={{ backgroundColor: '#0f172a', padding: '24px', borderRadius: '16px', border: `2px dashed ${isLeaderPanelEditing ? '#06b6d4' : '#334155'}`, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '900', color: '#ffffff', letterSpacing: '0.5px' }}>
                    <Settings size={15} style={{ color: '#06b6d4' }} /> Leader Node Management
                  </div>

                  {!isLeaderPanelEditing ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span style={{ fontSize: '10px', color: '#64748b', fontWeight: 'bold' }}>TARGET DEADLINE SCHEDULE:</span>
                        <div style={{ fontSize: '13px', color: '#f43f5e', fontWeight: '800', backgroundColor: '#020617', padding: '8px 12px', borderRadius: '6px', border: '1px solid #1e293b' }}>
                          {activeTaskData.task.targetDeadline || "Not Configured"}
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span style={{ fontSize: '10px', color: '#64748b', fontWeight: 'bold' }}>SCHEDULE PHASE:</span>
                        <div style={{ fontSize: '13px', color: '#eab308', fontWeight: '800', backgroundColor: '#020617', padding: '8px 12px', borderRadius: '6px', border: '1px solid #1e293b' }}>
                          {activeTaskData.task.schedulePhase || "Not Configured"}
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span style={{ fontSize: '10px', color: '#64748b', fontWeight: 'bold' }}>ASSIGNED RESOURCE NODE:</span>
                        <div style={{ fontSize: '13px', color: '#06b6d4', fontWeight: '800', backgroundColor: '#020617', padding: '8px 12px', borderRadius: '6px', border: '1px solid #1e293b' }}>
                          {activeTaskData.task.resourceNode || "Not Configured"}
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          if (currentUser !== 'LEADER') {
                            alert("Access Denied: Swap workspace role to LEADER above to adjust configuration frames!");
                            return;
                          }
                          setIsLeaderPanelEditing(true);
                        }}
                        style={{
                          marginTop: '8px', width: '100%', padding: '10px', border: 'none', borderRadius: '8px', fontSize: '12px', fontWeight: '800', cursor: 'pointer',
                          background: currentUser === 'LEADER' ? 'linear-gradient(to right, #007bff, #06b6d4)' : '#1e293b',
                          color: '#ffffff', opacity: currentUser === 'LEADER' ? 1 : 0.5
                        }}
                      >
                        Modify Configuration Schedule
                      </button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 'bold' }}>TARGET DEADLINE:</span>
                        <input
                          type="date"
                          value={leaderPanelFields.targetDeadline}
                          onChange={(e) => setLeaderPanelFields({ ...leaderPanelFields, targetDeadline: e.target.value })}
                          style={{ backgroundColor: '#020617', color: '#ffffff', border: '1px solid #334155', padding: '8px', borderRadius: '6px', fontSize: '12px', outline: 'none' }}
                        />
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 'bold' }}>SCHEDULE PHASE MAPPING:</span>
                        <input
                          type="text"
                          placeholder="e.g. Phase-4 Tuning"
                          value={leaderPanelFields.schedulePhase}
                          onChange={(e) => setLeaderPanelFields({ ...leaderPanelFields, schedulePhase: e.target.value })}
                          style={{ backgroundColor: '#020617', color: '#ffffff', border: '1px solid #334155', padding: '8px', borderRadius: '6px', fontSize: '12px', outline: 'none' }}
                        />
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 'bold' }}>ASSIGNED RESOURCE NODE:</span>
                        <input
                          type="text"
                          placeholder="e.g. Node-Omega-09"
                          value={leaderPanelFields.resourceNode}
                          onChange={(e) => setLeaderPanelFields({ ...leaderPanelFields, resourceNode: e.target.value })}
                          style={{ backgroundColor: '#020617', color: '#ffffff', border: '1px solid #334155', padding: '8px', borderRadius: '6px', fontSize: '12px', outline: 'none' }}
                        />
                      </div>

                      <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                        <button
                          onClick={() => setIsLeaderPanelEditing(false)}
                          style={{ flex: 1, padding: '8px', background: '#1e293b', color: '#ffffff', border: 'none', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleLeaderPanelSave}
                          style={{ flex: 1, padding: '8px', background: 'linear-gradient(to right, #28a745, #10b981)', color: '#ffffff', border: 'none', borderRadius: '6px', fontSize: '11px', fontWeight: '900', cursor: 'pointer' }}
                        >
                          Save Config
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}