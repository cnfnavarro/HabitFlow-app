import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../utils/AuthContext';
import { getHabits, createHabit, updateHabit, deleteHabit, toggleHabit } from '../services/habitService';
import { getGreeting, formatDate, isCompletedToday } from '../utils/helpers';
import HabitCard from '../components/HabitCard';
import HabitModal from '../components/HabitModal';
import StatsCard from '../components/StatsCard';
import { FiPlus, FiTarget, FiCheckCircle, FiTrendingUp, FiAward } from 'react-icons/fi';

const DashboardPage = () => {
  const { user } = useAuth();
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [error, setError] = useState('');

  const fetchHabits = useCallback(async () => {
    try {
      const data = await getHabits();
      setHabits(data);
    } catch (err) {
      setError('Error al cargar los hábitos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHabits();
  }, [fetchHabits]);

  // Stats calculations
  const totalHabits = habits.length;
  const completedToday = habits.filter(h => isCompletedToday(h.completedDates || [])).length;
  const bestStreak = habits.reduce((max, h) => Math.max(max, h.streak || 0), 0);
  const completionRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;

  // Create or update habit
  const handleSaveHabit = async (formData) => {
    try {
      if (editingHabit) {
        const updated = await updateHabit(editingHabit.id, formData);
        setHabits(prev => prev.map(h => h.id === editingHabit.id ? updated : h));
      } else {
        const created = await createHabit(formData);
        setHabits(prev => [...prev, created]);
      }
      setShowModal(false);
      setEditingHabit(null);
    } catch (err) {
      console.error('Error saving habit:', err);
    }
  };

  // Toggle completion
  const handleToggle = async (id) => {
    try {
      const updated = await toggleHabit(id);
      setHabits(prev => prev.map(h => h.id === id ? updated : h));
    } catch (err) {
      console.error('Error toggling habit:', err);
    }
  };

  // Edit habit
  const handleEdit = (habit) => {
    setEditingHabit(habit);
    setShowModal(true);
  };

  // Delete habit
  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar este hábito?')) return;
    try {
      await deleteHabit(id);
      setHabits(prev => prev.filter(h => h.id !== id));
    } catch (err) {
      console.error('Error deleting habit:', err);
    }
  };

  // Open create modal
  const handleOpenCreate = () => {
    setEditingHabit(null);
    setShowModal(true);
  };

  const today = new Date();
  const dateString = formatDate(today.toISOString());

  return (
    <div className="dashboard" id="dashboard-page">
      <div className="container">
        {/* Header */}
        <div className="dashboard-header">
          <div className="dashboard-greeting">
            {getGreeting()}, <span>{user?.name?.split(' ')[0]}</span> 👋
          </div>
          <div className="dashboard-date">{dateString}</div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid" id="stats-grid">
          <StatsCard
            icon={<FiTarget />}
            value={totalHabits}
            label="Total Hábitos"
            colorClass="green"
          />
          <StatsCard
            icon={<FiCheckCircle />}
            value={completedToday}
            label="Completados Hoy"
            colorClass="blue"
          />
          <StatsCard
            icon={<FiTrendingUp />}
            value={`${completionRate}%`}
            label="Progreso Diario"
            colorClass="purple"
          />
          <StatsCard
            icon={<FiAward />}
            value={bestStreak}
            label="Mejor Racha"
            colorClass="orange"
          />
        </div>

        {/* Error */}
        {error && (
          <div className="alert-custom mb-3">{error}</div>
        )}

        {/* Habits Section */}
        <div className="habits-section">
          <div className="habits-section-header">
            <h2 className="habits-section-title">Mis Hábitos</h2>
            <button
              className="btn btn-add-habit"
              onClick={handleOpenCreate}
              id="btn-add-habit"
            >
              <FiPlus /> Nuevo Hábito
            </button>
          </div>

          {/* Loading */}
          {loading && (
            <div className="spinner-wrapper">
              <div className="custom-spinner"></div>
            </div>
          )}

          {/* Empty State */}
          {!loading && habits.length === 0 && (
            <div className="empty-state" id="empty-state">
              <div className="empty-state-icon">🌱</div>
              <h3>¡Empieza tu camino!</h3>
              <p>
                Aún no tienes hábitos. Crea tu primer hábito y comienza a
                construir una vida más saludable.
              </p>
              <button
                className="btn btn-accent"
                onClick={handleOpenCreate}
                id="btn-empty-add-habit"
              >
                <FiPlus className="me-2" /> Crear mi primer hábito
              </button>
            </div>
          )}

          {/* Habit List */}
          {!loading && habits.length > 0 && (
            <div id="habits-list">
              {habits.map(habit => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  onToggle={handleToggle}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Habit Modal */}
      <HabitModal
        show={showModal}
        onHide={() => { setShowModal(false); setEditingHabit(null); }}
        onSave={handleSaveHabit}
        editingHabit={editingHabit}
      />
    </div>
  );
};

export default DashboardPage;
