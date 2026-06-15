import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

// Enable CORS for your Vite frontend interface
app.use(cors());

// Express 5+ has built-in body-parsing parser configurations natively.
// We set a 50mb limit because your frontend pushes large cropped Base64 strings directly inside the payload.
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// In-Memory Structural Storage (Simulating Database Matrix Logs)
let boardData = {
  todo: [
    { 
      id: 'task-1', 
      title: 'Setup Node.js Backend API routes', 
      desc: 'Initialize express framework, setup controllers and routing folder patterns.', 
      assignedTo: 'JOHN', 
      comments: ['Great start!'], 
      embeddedImage: null, 
      dueDate: '2026-06-25', 
      targetDeadline: '2026-11-15', 
      schedulePhase: 'Phase-1 Architectural Setup', 
      resourceNode: 'Node-Alpha-01' 
    }
  ],
  inprogress: [
    { 
      id: 'task-2', 
      title: 'Design Landing Page UI Layout', 
      desc: 'Create wireframes and layout structures using custom grid frames.', 
      assignedTo: 'ALEX', 
      comments: [], 
      embeddedImage: null, 
      dueDate: '2026-06-20', 
      targetDeadline: '2026-11-30', 
      schedulePhase: 'Phase-2 UI Workbench', 
      resourceNode: 'Node-Beta-04' 
    },
    { 
      id: 'task-3', 
      title: 'Integrate Lucide Icons library', 
      desc: 'Import core interface assets for column actions.', 
      assignedTo: 'SAM', 
      comments: [], 
      embeddedImage: null, 
      dueDate: '', 
      targetDeadline: '', 
      schedulePhase: '', 
      resourceNode: '' 
    }
  ],
  done: [
    { 
      id: 'task-4', 
      title: 'Initialize Vite Workspace', 
      desc: 'Scaffold project base folder and clean default CSS structures.', 
      assignedTo: 'DEV', 
      comments: ['Setup complete.'], 
      embeddedImage: null, 
      dueDate: '2026-06-10', 
      targetDeadline: '2026-06-01', 
      schedulePhase: 'Phase-0 Base Scaffold', 
      resourceNode: 'Node-Master-00' 
    }
  ]
};

let trashData = [];

// ==========================================
// 1. GET FULL BOARD DATA
// ==========================================
app.get('/api/board', (req, res) => {
  res.status(200).json(boardData);
});

// ==========================================
// 2. CREATE / ADD NEW CARD TO A LANE
// ==========================================
app.post('/api/board/:columnId/cards', (req, res) => {
  const { columnId } = req.params;
  const newCard = req.body;

  if (!boardData[columnId]) {
    boardData[columnId] = [];
  }

  boardData[columnId].push(newCard);
  console.log(`[SUCCESS] Added card "${newCard.title}" to lane "${columnId}"`);
  res.status(201).json({ success: true, board: boardData });
});

// ==========================================
// 3. UPDATE / MODIFY AN EXISTING CARD
// ==========================================
app.put('/api/board/:columnId/cards/:cardId', (req, res) => {
  const { columnId, cardId } = req.params;
  const updatedCard = req.body;

  if (boardData[columnId]) {
    boardData[columnId] = boardData[columnId].map(card => 
      card.id === cardId ? updatedCard : card
    );
    console.log(`[SUCCESS] Updated card data for ID: ${cardId}`);
    return res.status(200).json({ success: true, card: updatedCard });
  }

  res.status(404).json({ error: "Column Lane not found" });
});

// ==========================================
// 4. POST A NEW COMMENT TO A CARD
// ==========================================
app.post('/api/board/:columnId/cards/:cardId/comments', (req, res) => {
  const { columnId, cardId } = req.params;
  const { newComment } = req.body;

  if (boardData[columnId]) {
    let cardFound = false;
    boardData[columnId] = boardData[columnId].map(card => {
      if (card.id === cardId) {
        cardFound = true;
        const currentComments = card.comments || [];
        return { ...card, comments: [...currentComments, newComment] };
      }
      return card;
    });

    if (cardFound) {
      console.log(`[SUCCESS] Logged comment payload onto Card: ${cardId}`);
      return res.status(200).json({ success: true });
    }
  }

  res.status(404).json({ error: "Card cluster node missing" });
});

// ==========================================
// 5. DELETE A CARD / SEND TO UNDO VAULT
// ==========================================
app.post('/api/trash', (req, res) => {
  const trashPayload = req.body;
  trashData.push(trashPayload);
  
  console.log(`[TRASHED] Card "${trashPayload.title}" sent to the Safety Vault.`);
  res.status(200).json({ success: true });
});

// ==========================================
// 6. RESTORE / REMOVE FROM TRASH VAULT
// ==========================================
app.delete('/api/trash/:cardId', (req, res) => {
  const { cardId } = req.params;
  trashData = trashData.filter(item => item.id !== cardId);
  
  console.log(`[RESTORED] Card ID: ${cardId} pulled back to live layout`);
  res.status(200).json({ success: true });
});

// ==========================================
// START THE CORE ENGINE SERVER
// ==========================================
// Change your app.listen block at the bottom to look exactly like this:
app.listen(PORT, '0.0.0.0', () => {
  console.log(`=================================================`);
  console.log(`  SATTI BOARDS BACKEND RUNNING ON PORT: ${PORT}   `);
  console.log(`  URL: http://localhost:${PORT}                    `);
  console.log(`=================================================`);
});