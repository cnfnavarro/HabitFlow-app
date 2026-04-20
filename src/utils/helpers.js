// Format a date string to localized format
export const formatDate = (dateString) => {
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('es-ES', options);
};

// Get today's date in YYYY-MM-DD format
export const getTodayString = () => {
  return new Date().toISOString().split('T')[0];
};

// Check if a habit is completed today
export const isCompletedToday = (completedDates) => {
  const today = getTodayString();
  return completedDates.includes(today);
};

// Get greeting based on time of day
export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Buenos días';
  if (hour < 18) return 'Buenas tardes';
  return 'Buenas noches';
};

// Capitalize first letter
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// Get initials from name
export const getInitials = (name) => {
  if (!name) return '?';
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

// Validate email format
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate password strength (min 6 characters)
export const isValidPassword = (password) => {
  return password && password.length >= 6;
};

// Category colors mapping
export const categoryConfig = {
  salud: { label: 'Salud', color: 'salud', icon: '💚' },
  deporte: { label: 'Deporte', color: 'deporte', icon: '🏃' },
  mente: { label: 'Mente', color: 'mente', icon: '🧠' },
  nutricion: { label: 'Nutrición', color: 'nutricion', icon: '🥗' },
  general: { label: 'General', color: 'general', icon: '⭐' }
};

// Available habit icons
export const habitIcons = [
  '🏃', '💪', '🧘', '🚴', '🏊', '⚽',
  '💧', '🥗', '🍎', '🥦', '🫁', '💊',
  '📖', '🧠', '🎯', '✍️', '🎨', '🎵',
  '😴', '🌅', '🧹', '🚶', '💤', '🌿',
  '⭐', '❤️', '🔥', '✨', '🌟', '🎉'
];

// Frequency options
export const frequencyOptions = [
  { value: 'diario', label: 'Diario' },
  { value: 'semanal', label: 'Semanal' },
  { value: 'mensual', label: 'Mensual' }
];
