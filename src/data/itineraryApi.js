const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api';

async function request(path, options = {}) {
  const hasJsonBody = options.body && !(options.body instanceof FormData);
  const headers = {
    Accept: 'application/json',
    ...(hasJsonBody ? { 'Content-Type': 'application/json' } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = new Error(`Request failed with status ${response.status}`);
    error.status = response.status;
    throw error;
  }

  const body = await response.json();
  return body.data ?? body;
}

export function fetchItineraries() {
  return request('/itineraries');
}

export function fetchItinerary(slug) {
  return request(`/itineraries/${encodeURIComponent(slug)}`);
}

export function fetchPageContent(pageKey) {
  return request(`/pages/${encodeURIComponent(pageKey)}`);
}

export function loginAdmin(credentials) {
  return request('/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

export function fetchCurrentAdmin(token) {
  return request('/me', {
    headers: authHeaders(token),
  });
}

export function logoutAdmin(token) {
  return request('/logout', {
    method: 'POST',
    headers: authHeaders(token),
  });
}

export function fetchAdminDashboard(token) {
  return request('/admin/dashboard', {
    headers: authHeaders(token),
  });
}

export function fetchAdminItineraries(token) {
  return request('/admin/itineraries', {
    headers: authHeaders(token),
  });
}

export function fetchAdminItinerary(token, slug) {
  return request(`/admin/itineraries/${encodeURIComponent(slug)}`, {
    headers: authHeaders(token),
  });
}

export function createAdminItinerary(token, payload) {
  return request('/admin/itineraries', {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
}

export function updateAdminItinerary(token, slug, payload) {
  return request(`/admin/itineraries/${encodeURIComponent(slug)}`, {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
}

export function deleteAdminItinerary(token, slug) {
  return request(`/admin/itineraries/${encodeURIComponent(slug)}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });
}

export function fetchAdminPages(token) {
  return request('/admin/pages', {
    headers: authHeaders(token),
  });
}

export function fetchAdminPage(token, pageKey) {
  return request(`/admin/pages/${encodeURIComponent(pageKey)}`, {
    headers: authHeaders(token),
  });
}

export function updateAdminPage(token, pageKey, content) {
  return request(`/admin/pages/${encodeURIComponent(pageKey)}`, {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify({ content }),
  });
}

export function publishAdminPage(token, pageKey) {
  return request(`/admin/pages/${encodeURIComponent(pageKey)}/publish`, {
    method: 'POST',
    headers: authHeaders(token),
  });
}

export function uploadAdminImage(token, file) {
  const formData = new FormData();
  formData.append('image', file);

  return request('/admin/uploads/images', {
    method: 'POST',
    headers: authHeaders(token),
    body: formData,
  });
}

export function deleteAdminUploadedImage(token, image) {
  const payload =
    typeof image === 'string'
      ? { url: image }
      : image.path
        ? { path: image.path }
        : { url: image.url ?? '' };

  return request('/admin/uploads/images', {
    method: 'DELETE',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
}

function authHeaders(token) {
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function localize(value, language) {
  if (typeof value === 'string') return value;
  if (!value || typeof value !== 'object') return '';

  const lang = language?.split('-')[0] ?? 'en';
  return value[lang] ?? value.en ?? Object.values(value).find(Boolean) ?? '';
}

export function normalizeCard(item, language) {
  return {
    ...item,
    id: item.slug ?? item.id,
    title: localize(item.title, language),
    subtitle: localize(item.subtitle, language),
    destination: localize(item.destination, language),
    statusLabel: item.status === 'ready' ? null : item.status,
    href: item.href ?? `/itineraries/${item.slug ?? item.id}`,
  };
}

export function normalizeItinerary(item, language) {
  const days = (item.days ?? []).map((day) => ({
    ...day,
    title: localize(day.title, language),
    subtitle: localize(day.subtitle, language),
    stops: (day.stops ?? []).map((stop) => ({
      ...stop,
      title: localize(stop.title, language),
      location: localize(stop.location, language),
      description: localize(stop.description, language),
    })),
  }));

  return {
    ...item,
    id: item.slug ?? item.id,
    title: localize(item.title, language),
    subtitle: localize(item.subtitle, language),
    destination: localize(item.destination, language),
    days,
    allStops: days.flatMap((day) =>
      day.stops.map((stop) => ({ ...stop, day: day.day, dayTitle: day.title }))
    ),
  };
}
