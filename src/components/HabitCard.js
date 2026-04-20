import React from 'react';
import { isCompletedToday, categoryConfig } from '../utils/helpers';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { FaFire, FaCheck } from 'react-icons/fa';

const HabitCard = ({ habit, onToggle, onEdit, onDelete }) => {
  const completed = isCompletedToday(habit.completedDates || []);
  const category = categoryConfig[habit.category] || categoryConfig.general;

  return (
    <div className={`habit-card ${completed ? 'completed' : ''}`} id={`habit-${habit.id}`}>
      <div
        className="habit-check"
        onClick={() => onToggle(habit.id)}
        title={completed ? 'Desmarcar' : 'Completar'}
        role="button"
        tabIndex={0}
        id={`habit-check-${habit.id}`}
      >
        {completed && <FaCheck />}
      </div>

      <div className="habit-icon">
        {habit.icon || '⭐'}
      </div>

      <div className="habit-info">
        <div className="habit-name">{habit.name}</div>
        {habit.description && (
          <div className="habit-description">{habit.description}</div>
        )}
      </div>

      <div className="habit-meta">
        <span className={`habit-badge ${category.color}`}>
          {category.label}
        </span>

        {habit.streak > 0 && (
          <span className="habit-streak" title={`Racha: ${habit.streak} días`}>
            <FaFire /> {habit.streak}
          </span>
        )}

        <div className="habit-actions">
          <button
            className="btn btn-ghost"
            onClick={() => onEdit(habit)}
            title="Editar"
            id={`habit-edit-${habit.id}`}
          >
            <FiEdit2 size={16} />
          </button>
          <button
            className="btn btn-ghost danger"
            onClick={() => onDelete(habit.id)}
            title="Eliminar"
            id={`habit-delete-${habit.id}`}
          >
            <FiTrash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HabitCard;
