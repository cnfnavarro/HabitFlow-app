const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 5000;
const JWT_SECRET = 'habitos_saludables_secret_key_2024';
const DB_PATH = path.join(__dirname, 'db.json');

// Middleware
app.use(cors());
app.use(express.json());

// --- Database helpers ---
function readDB() {
  const data = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(data);
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// --- Auth Middleware ---
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Token requerido' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Token inválido' });
    req.user = user;
    next();
  });
}

// =====================
// AUTH ROUTES
// =====================

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Todos los campos son obligatorios' });
    }

    const db = readDB();
    const existingUser = db.users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'El email ya está registrado' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = {
      id: uuidv4(),
      name,
      email,
      password: hashedPassword,
      createdAt: new Date().toISOString()
    };

    db.users.push(newUser);
    writeDB(db);

    const token = jwt.sign({ id: newUser.id, email: newUser.email, name: newUser.name }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      message: 'Usuario registrado correctamente',
      token,
      user: { id: newUser.id, name: newUser.name, email: newUser.email }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email y contraseña son obligatorios' });
    }

    const db = readDB();
    const user = db.users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Credenciales incorrectas' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Credenciales incorrectas' });
    }

    const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      message: 'Login exitoso',
      token,
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
});

// =====================
// HABIT ROUTES (Protected)
// =====================

// Get all habits for the logged-in user
app.get('/api/habits', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const userHabits = db.habits.filter(h => h.userId === req.user.id);
    res.json(userHabits);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener hábitos', error: error.message });
  }
});

// Create a new habit
app.post('/api/habits', authenticateToken, (req, res) => {
  try {
    const { name, description, frequency, category, icon } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'El nombre del hábito es obligatorio' });
    }

    const db = readDB();
    const newHabit = {
      id: uuidv4(),
      userId: req.user.id,
      name,
      description: description || '',
      frequency: frequency || 'diario',
      category: category || 'general',
      icon: icon || '⭐',
      completedDates: [],
      streak: 0,
      createdAt: new Date().toISOString()
    };

    db.habits.push(newHabit);
    writeDB(db);

    res.status(201).json(newHabit);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear hábito', error: error.message });
  }
});

// Update a habit
app.put('/api/habits/:id', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const habitIndex = db.habits.findIndex(h => h.id === req.params.id && h.userId === req.user.id);

    if (habitIndex === -1) {
      return res.status(404).json({ message: 'Hábito no encontrado' });
    }

    const { name, description, frequency, category, icon } = req.body;
    db.habits[habitIndex] = {
      ...db.habits[habitIndex],
      name: name || db.habits[habitIndex].name,
      description: description !== undefined ? description : db.habits[habitIndex].description,
      frequency: frequency || db.habits[habitIndex].frequency,
      category: category || db.habits[habitIndex].category,
      icon: icon || db.habits[habitIndex].icon
    };

    writeDB(db);
    res.json(db.habits[habitIndex]);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar hábito', error: error.message });
  }
});

// Delete a habit
app.delete('/api/habits/:id', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const habitIndex = db.habits.findIndex(h => h.id === req.params.id && h.userId === req.user.id);

    if (habitIndex === -1) {
      return res.status(404).json({ message: 'Hábito no encontrado' });
    }

    db.habits.splice(habitIndex, 1);
    writeDB(db);

    res.json({ message: 'Hábito eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar hábito', error: error.message });
  }
});

// Toggle habit completion for today
app.patch('/api/habits/:id/toggle', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const habitIndex = db.habits.findIndex(h => h.id === req.params.id && h.userId === req.user.id);

    if (habitIndex === -1) {
      return res.status(404).json({ message: 'Hábito no encontrado' });
    }

    const today = new Date().toISOString().split('T')[0];
    const habit = db.habits[habitIndex];
    const dateIndex = habit.completedDates.indexOf(today);

    if (dateIndex === -1) {
      habit.completedDates.push(today);
      // Calculate streak
      habit.streak = calculateStreak(habit.completedDates);
    } else {
      habit.completedDates.splice(dateIndex, 1);
      habit.streak = calculateStreak(habit.completedDates);
    }

    db.habits[habitIndex] = habit;
    writeDB(db);

    res.json(habit);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar hábito', error: error.message });
  }
});

// Calculate streak from completed dates
function calculateStreak(completedDates) {
  if (completedDates.length === 0) return 0;

  const sorted = [...completedDates].sort().reverse();
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  if (sorted[0] !== today && sorted[0] !== yesterday) return 0;

  let streak = 1;
  for (let i = 0; i < sorted.length - 1; i++) {
    const current = new Date(sorted[i]);
    const prev = new Date(sorted[i + 1]);
    const diffDays = (current - prev) / 86400000;

    if (diffDays === 1) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
