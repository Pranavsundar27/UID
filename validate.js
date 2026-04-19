// ── SHARED VALIDATION & UTILITIES ──

// Set or clear error state on a form group
function setError(groupId, hasError, msg) {
  var group = document.getElementById(groupId);
  if (!group) return;
  var errEl = group.querySelector('.error-msg');
  if (hasError) {
    group.classList.add('error');
    if (errEl && msg) errEl.textContent = msg;
  } else {
    group.classList.remove('error');
  }
}

// Validate a required text/input field
function validateRequired(fieldId, groupId, label) {
  var val = document.getElementById(fieldId).value.trim();
  var empty = val === '';
  setError(groupId, empty, label + ' is required.');
  return !empty;
}

// Validate email format
function validateEmail(fieldId, groupId) {
  var val = document.getElementById(fieldId).value.trim();
  var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var ok = re.test(val);
  setError(groupId, !ok, 'Please enter a valid email address.');
  return ok;
}

// Validate phone: 10 digits minimum
function validatePhone(fieldId, groupId) {
  var val = document.getElementById(fieldId).value.trim().replace(/\s|-/g, '');
  var ok = val.length >= 10 && /^\+?\d+$/.test(val);
  setError(groupId, !ok, 'Please enter a valid phone number.');
  return ok;
}

// Validate select (not empty / default option)
function validateSelect(fieldId, groupId, label) {
  var val = document.getElementById(fieldId).value;
  var empty = val === '' || val === null;
  setError(groupId, empty, 'Please select a ' + label + '.');
  return !empty;
}

// Validate date is not empty and not in the past
function validateDate(fieldId, groupId) {
  var val = document.getElementById(fieldId).value;
  if (!val) {
    setError(groupId, true, 'Please select a travel date.');
    return false;
  }
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var selected = new Date(val);
  if (selected < today) {
    setError(groupId, true, 'Travel date cannot be in the past.');
    return false;
  }
  setError(groupId, false);
  return true;
}

// Validate minimum length (e.g. message textarea)
function validateMinLength(fieldId, groupId, min, label) {
  var val = document.getElementById(fieldId).value.trim();
  var ok = val.length >= min;
  setError(groupId, !ok, label + ' must be at least ' + min + ' characters.');
  return ok;
}

// Mobile nav toggle
function toggleMenu() {
  document.getElementById('navMenu').classList.toggle('open');
}

// Build a tour card HTML string
function buildCard(tour) {
  return '<div class="dest-card">' +
    '<div class="card-img">' +
      '<img src="' + tour.img + '" alt="' + tour.location + '" loading="lazy">' +
      '<span class="card-badge">' + tour.badge + '</span>' +
    '</div>' +
    '<div class="card-body">' +
      '<div class="card-location">📍 ' + tour.location + '</div>' +
      '<div class="card-title">' + tour.title + '</div>' +
      '<div class="card-meta">' +
        '<span>⏱ ' + tour.days + '</span>' +
        '<span>👥 ' + tour.group + '</span>' +
        '<span>✅ ' + tour.includes + '</span>' +
      '</div>' +
      '<div class="card-footer">' +
        '<div class="card-price">' +
          '<span class="amount">' + tour.price + '</span>' +
          '<span class="per">/ person</span>' +
        '</div>' +
        '<a href="detail.html?id=' + tour.id + '" class="card-book">View Details</a>' +
      '</div>' +
    '</div>' +
  '</div>';
}
