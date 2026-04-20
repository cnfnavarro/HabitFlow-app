import React, { useState, useEffect } from 'react';
import { Modal } from 'react-bootstrap';
import { categoryConfig, habitIcons, frequencyOptions } from '../utils/helpers';

const HabitModal = ({ show, onHide, onSave, editingHabit }) => {
  const [form, setForm] = useState({
    name: '',
    description: '',
    frequency: 'diario',
    category: 'general',
    icon: '⭐'
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingHabit) {
      setForm({
        name: editingHabit.name || '',
        description: editingHabit.description || '',
        frequency: editingHabit.frequency || 'diario',
        category: editingHabit.category || 'general',
        icon: editingHabit.icon || '⭐'
      });
    } else {
      setForm({
        name: '',
        description: '',
        frequency: 'diario',
        category: 'general',
        icon: '⭐'
      });
    }
    setError('');
  }, [editingHabit, show]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('El nombre del hábito es obligatorio');
      return;
    }
    onSave(form);
  };

  return (
    <Modal show={show} onHide={onHide} centered size="lg" id="habit-modal">
      <Modal.Header closeButton>
        <Modal.Title>
          {editingHabit ? '✏️ Editar Hábito' : '✨ Nuevo Hábito'}
        </Modal.Title>
      </Modal.Header>

      <form onSubmit={handleSubmit}>
        <Modal.Body>
          {error && (
            <div className="alert-custom mb-3" id="habit-modal-error">
              {error}
            </div>
          )}

          {/* Name */}
          <div className="form-floating mb-3">
            <input
              type="text"
              className="form-control"
              id="habit-name-input"
              placeholder="Nombre del hábito"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              autoFocus
            />
            <label htmlFor="habit-name-input">Nombre del hábito</label>
          </div>

          {/* Description */}
          <div className="form-floating mb-3">
            <input
              type="text"
              className="form-control"
              id="habit-description-input"
              placeholder="Descripción (opcional)"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            <label htmlFor="habit-description-input">Descripción (opcional)</label>
          </div>

          {/* Frequency */}
          <div className="mb-3">
            <label className="form-label-custom">Frecuencia</label>
            <select
              className="form-select form-select-custom"
              value={form.frequency}
              onChange={(e) => setForm({ ...form, frequency: e.target.value })}
              id="habit-frequency-select"
            >
              {frequencyOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          {/* Category */}
          <div className="mb-3">
            <label className="form-label-custom">Categoría</label>
            <div className="category-grid">
              {Object.entries(categoryConfig).map(([key, cat]) => (
                <div
                  key={key}
                  className={`category-option ${form.category === key ? 'selected' : ''}`}
                  onClick={() => setForm({ ...form, category: key })}
                  id={`category-${key}`}
                >
                  <span className="cat-icon">{cat.icon}</span>
                  {cat.label}
                </div>
              ))}
            </div>
          </div>

          {/* Icon Picker */}
          <div className="mb-2">
            <label className="form-label-custom">Icono</label>
            <div className="icon-picker">
              {habitIcons.map((icon, index) => (
                <div
                  key={index}
                  className={`icon-option ${form.icon === icon ? 'selected' : ''}`}
                  onClick={() => setForm({ ...form, icon })}
                  id={`icon-option-${index}`}
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>
        </Modal.Body>

        <Modal.Footer>
          <button
            type="button"
            className="btn btn-outline-accent"
            onClick={onHide}
            id="habit-modal-cancel"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn btn-accent"
            id="habit-modal-save"
          >
            {editingHabit ? 'Guardar Cambios' : 'Crear Hábito'}
          </button>
        </Modal.Footer>
      </form>
    </Modal>
  );
};

export default HabitModal;
