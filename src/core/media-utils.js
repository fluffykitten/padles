/**
 * Universal media classification, formatting, and download helpers.
 */

export function getFileExtension(filename = '', url = '') {
  const fromName = typeof filename === 'string' && filename.includes('.')
    ? filename.split('.').pop().trim().toLowerCase()
    : '';
  if (fromName && /^[a-z0-9]{1,8}$/.test(fromName)) return fromName;

  if (typeof url === 'string' && url) {
    try {
      const cleanPath = url.split('?')[0].split('#')[0];
      const lastSegment = cleanPath.split('/').pop() || '';
      if (lastSegment.includes('.')) {
        const ext = lastSegment.split('.').pop().trim().toLowerCase();
        if (ext && /^[a-z0-9]{1,8}$/.test(ext)) return ext;
      }
    } catch (_) {}
  }
  return '';
}

export function formatFileSize(bytes) {
  const num = Number(bytes);
  if (!num || Number.isNaN(num) || num <= 0) return '';
  const units = ['B', 'KB', 'MB', 'GB'];
  let idx = 0;
  let val = num;
  while (val >= 1024 && idx < units.length - 1) {
    val /= 1024;
    idx++;
  }
  return `${val >= 10 || idx === 0 ? Math.round(val) : val.toFixed(1)} ${units[idx]}`;
}

export function classifyMedia(att = {}) {
  if (!att || typeof att !== 'object') {
    return { kind: 'file', ext: '', label: 'FILE', badgeColor: '#64748b' };
  }

  const type = String(att.type || '').toLowerCase();
  const mime = String(att.mimeType || '').toLowerCase();
  const ext = getFileExtension(att.title || att.caption || '', att.url || '');

  if (type === 'poll') return { kind: 'poll', ext: '', label: 'POLL', badgeColor: '#3dc731' };
  if (type === 'location') return { kind: 'location', ext: '', label: 'MAP', badgeColor: '#ff833e' };

  if (type === 'audio' || mime.startsWith('audio/') || ['mp3', 'wav', 'ogg', 'webm', 'm4a', 'aac'].includes(ext) && type !== 'video') {
    if (type !== 'video' && !mime.startsWith('video/')) {
      return { kind: 'audio', ext: ext || 'audio', label: (ext || 'AUDIO').toUpperCase(), badgeColor: '#ec4899' };
    }
  }

  if (type === 'video' || mime.startsWith('video/') || ['mp4', 'mov', 'avi', 'mkv'].includes(ext) || att.provider === 'YouTube') {
    return { kind: 'video', ext: ext || 'video', label: (ext || 'VIDEO').toUpperCase(), badgeColor: '#3992de' };
  }

  if (ext === 'pdf' || mime === 'application/pdf') {
    return { kind: 'pdf', ext: 'pdf', label: 'PDF', badgeColor: '#ef4444' };
  }

  if (['doc', 'docx'].includes(ext) || mime.includes('wordprocessingml') || mime === 'application/msword') {
    return { kind: 'office', ext: ext || 'docx', label: (ext || 'DOCX').toUpperCase(), badgeColor: '#2563eb' };
  }

  if (['xls', 'xlsx'].includes(ext) || mime.includes('spreadsheetml') || mime === 'application/vnd.ms-excel') {
    return { kind: 'office', ext: ext || 'xlsx', label: (ext || 'XLSX').toUpperCase(), badgeColor: '#16a34a' };
  }

  if (['ppt', 'pptx'].includes(ext) || mime.includes('presentationml') || mime === 'application/vnd.ms-powerpoint') {
    return { kind: 'office', ext: ext || 'pptx', label: (ext || 'PPTX').toUpperCase(), badgeColor: '#ea580c' };
  }

  if (['txt', 'md', 'csv', 'json', 'log'].includes(ext) || mime.startsWith('text/')) {
    return { kind: 'text', ext: ext || 'txt', label: (ext || 'TXT').toUpperCase(), badgeColor: '#475569' };
  }

  if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext) || mime.includes('zip')) {
    return { kind: 'archive', ext: ext || 'zip', label: (ext || 'ZIP').toUpperCase(), badgeColor: '#7c3aed' };
  }

  if (type === 'image' || type === 'drawing' || mime.startsWith('image/') || ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp'].includes(ext)) {
    return { kind: 'image', ext: ext || 'img', label: (ext || 'IMG').toUpperCase(), badgeColor: '#9466e8' };
  }

  return {
    kind: 'file',
    ext,
    label: ext ? ext.toUpperCase() : 'FILE',
    badgeColor: '#64748b'
  };
}

export async function triggerDownload(url, filename = 'download') {
  if (!url) return;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    const objectUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = objectUrl;
    a.download = filename || 'download';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
  } catch (_) {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
