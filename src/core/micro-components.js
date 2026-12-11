import { escapeHtml, sanitizeUrl } from './sanitize.js';

export const MICRO_COMPONENT_META = [
  {
    type: 'divider',
    label: 'Divider',
    shortDesc: 'Horizontal line, dashed rule, or vertical spacer with optional pill label',
    colorClass: 'canary',
    svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="3" y1="12" x2="21" y2="12"/><polyline points="8 7 12 3 16 7"/><polyline points="8 17 12 21 16 17"/></svg>'
  },
  {
    type: 'text-block',
    label: 'Text / Heading',
    shortDesc: 'Standalone title, subtitle, or notice without standard card chrome',
    colorClass: 'canary',
    svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>'
  },
  {
    type: 'countdown',
    label: 'Countdown',
    shortDesc: 'Live ticking Days, Hours, Minutes & Seconds to an exam or deadline',
    colorClass: 'canary',
    svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><polyline points="12 9 12 13 15 15"/><line x1="9" y1="2" x2="15" y2="2"/></svg>'
  },
  {
    type: 'faq',
    label: 'FAQ / Accordion',
    shortDesc: 'Expandable Q&A items for class rules, syllabus, or instructions',
    colorClass: 'canary',
    svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
  },
  {
    type: 'link-buttons',
    label: 'Link Buttons',
    shortDesc: 'Styled quick-action pills for Classroom, syllabus, forms, or Drive',
    colorClass: 'canary',
    svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="6" rx="3"/><rect x="3" y="13" width="18" height="6" rx="3"/></svg>'
  },
  {
    type: 'callout',
    label: 'Callout Banner',
    shortDesc: 'Highlighted info, tip, warning, or deadline announcement box',
    colorClass: 'canary',
    svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>'
  }
];

export const CALLOUT_VARIANTS = {
  info: { label: 'Info', defaultIcon: 'ℹ️', accent: '#38bdf8' },
  tip: { label: 'Study Tip', defaultIcon: '💡', accent: '#10b981' },
  warning: { label: 'Important', defaultIcon: '⚠️', accent: '#f59e0b' },
  deadline: { label: 'Deadline', defaultIcon: '⏰', accent: '#de3163' }
};

export function getDefaultMicroComponentData(type) {
  const defaultDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  defaultDate.setHours(23, 59, 0, 0);
  const pad = n => String(n).padStart(2, '0');
  const localIso = `${defaultDate.getFullYear()}-${pad(defaultDate.getMonth() + 1)}-${pad(defaultDate.getDate())}T${pad(defaultDate.getHours())}:${pad(defaultDate.getMinutes())}`;

  switch (type) {
    case 'divider':
      return { style: 'solid', label: '', thickness: 1, spacing: 'md', color: '' };
    case 'text-block':
      return { heading: 'Section Overview', body: 'Add helpful context, weekly instructions, or learning goals here.', align: 'left', size: 'md', tone: 'auto' };
    case 'countdown':
      return { title: 'Assignment Deadline', targetDate: localIso, expiredText: 'Submission closed!', accent: '#de3163' };
    case 'faq':
      return {
        title: 'Frequently Asked Questions',
        items: [
          { q: 'How do I submit my work?', a: 'Click "+ Add post" under your grade section and upload your file or reflection.' },
          { q: 'Can I edit my post later?', a: 'Yes — sign in and click the Edit button or three-dot menu on your post.' }
        ]
      };
    case 'link-buttons':
      return {
        title: 'Quick Resources',
        layout: 'row',
        items: [
          { label: 'Course Syllabus', url: 'https://example.com', icon: '📘', color: '#014e62' },
          { label: 'Submit Assignment', url: 'https://example.com', icon: '📝', color: '#de3163' }
        ]
      };
    case 'callout':
    default:
      return { variant: 'info', icon: '💡', title: 'Heads Up', body: 'Check this section regularly for updated class materials and reminders.' };
  }
}

export function normalizeMicroComponentData(type, raw = {}) {
  const def = getDefaultMicroComponentData(type);
  const src = raw && typeof raw === 'object' ? raw : {};

  switch (type) {
    case 'divider':
      return {
        style: ['solid', 'dashed', 'dotted', 'spacer'].includes(src.style) ? src.style : def.style,
        label: typeof src.label === 'string' ? src.label.slice(0, 80) : '',
        thickness: Number(src.thickness) === 2 ? 2 : 1,
        spacing: ['sm', 'md', 'lg'].includes(src.spacing) ? src.spacing : 'md',
        color: typeof src.color === 'string' ? src.color.slice(0, 32) : ''
      };
    case 'text-block':
      return {
        heading: typeof src.heading === 'string' ? src.heading.slice(0, 140) : '',
        body: typeof src.body === 'string' ? src.body.slice(0, 2000) : '',
        align: ['left', 'center', 'right'].includes(src.align) ? src.align : 'left',
        size: ['sm', 'md', 'lg'].includes(src.size) ? src.size : 'md',
        tone: ['auto', 'card'].includes(src.tone) ? src.tone : 'auto'
      };
    case 'countdown':
      return {
        title: typeof src.title === 'string' ? src.title.slice(0, 120) : def.title,
        targetDate: typeof src.targetDate === 'string' && src.targetDate ? src.targetDate : def.targetDate,
        expiredText: typeof src.expiredText === 'string' ? src.expiredText.slice(0, 100) : def.expiredText,
        accent: /^#[0-9a-f]{3,8}$/i.test(src.accent || '') ? src.accent : '#de3163'
      };
    case 'faq': {
      const items = Array.isArray(src.items)
        ? src.items
            .filter(it => it && (String(it.q || '').trim() || String(it.a || '').trim()))
            .slice(0, 20)
            .map(it => ({
              q: String(it.q || '').trim().slice(0, 240),
              a: String(it.a || '').trim().slice(0, 1500)
            }))
        : def.items;
      return {
        title: typeof src.title === 'string' ? src.title.slice(0, 120) : '',
        items: items.length > 0 ? items : def.items
      };
    }
    case 'link-buttons': {
      const items = Array.isArray(src.items)
        ? src.items
            .filter(it => it && String(it.label || '').trim())
            .slice(0, 12)
            .map(it => ({
              label: String(it.label || '').trim().slice(0, 60),
              url: String(it.url || '').trim().slice(0, 500),
              icon: String(it.icon || '🔗').trim().slice(0, 8),
              color: /^#[0-9a-f]{3,8}$/i.test(it.color || '') ? it.color : '#014e62'
            }))
        : def.items;
      return {
        title: typeof src.title === 'string' ? src.title.slice(0, 120) : '',
        layout: src.layout === 'stack' ? 'stack' : 'row',
        items: items.length > 0 ? items : def.items
      };
    }
    case 'callout':
    default: {
      const variant = CALLOUT_VARIANTS[src.variant] ? src.variant : 'info';
      return {
        variant,
        icon: typeof src.icon === 'string' && src.icon.trim() ? src.icon.trim().slice(0, 8) : CALLOUT_VARIANTS[variant].defaultIcon,
        title: typeof src.title === 'string' ? src.title.slice(0, 140) : '',
        body: typeof src.body === 'string' ? src.body.slice(0, 1500) : ''
      };
    }
  }
}

export function getMicroComponentSummaryTitle(type, data) {
  const norm = normalizeMicroComponentData(type, data);
  switch (type) {
    case 'divider':
      return norm.label ? `Divider: ${norm.label}` : (norm.style === 'spacer' ? 'Spacer Divider' : 'Divider');
    case 'text-block':
      return norm.heading || (norm.body ? norm.body.slice(0, 48) : 'Text Block');
    case 'countdown':
      return norm.title || 'Countdown';
    case 'faq':
      return norm.title || `FAQ (${norm.items.length} items)`;
    case 'link-buttons':
      return norm.title || `Links (${norm.items.length})`;
    case 'callout':
      return norm.title || `${CALLOUT_VARIANTS[norm.variant]?.label || 'Notice'}`;
    default:
      return 'Component';
  }
}

export function computeCountdownParts(targetDateStr) {
  const ts = Date.parse(targetDateStr);
  if (!Number.isFinite(ts)) {
    return { valid: false, expired: false, days: '00', hours: '00', mins: '00', secs: '00' };
  }
  const diff = ts - Date.now();
  if (diff <= 0) {
    return { valid: true, expired: true, days: '00', hours: '00', mins: '00', secs: '00' };
  }
  const totalSecs = Math.floor(diff / 1000);
  const days = Math.floor(totalSecs / 86400);
  const hours = Math.floor((totalSecs % 86400) / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;
  const pad = n => String(n).padStart(2, '0');
  return {
    valid: true,
    expired: false,
    days: String(days).padStart(2, '0'),
    hours: pad(hours),
    mins: pad(mins),
    secs: pad(secs)
  };
}

function formatMultilineSafe(text) {
  return escapeHtml(text || '').replace(/\r?\n/g, '<br>');
}

function safeHexOrEmpty(val) {
  return /^#[0-9a-f]{3,8}$/i.test((val || '').trim()) ? val.trim() : '';
}

export function renderMicroComponentInnerHtml(componentType, rawData, { compact = false, isBoardLevel = false } = {}) {
  const d = normalizeMicroComponentData(componentType, rawData);

  if (componentType === 'divider') {
    const safeColor = safeHexOrEmpty(d.color);
    const styleAttr = safeColor ? `--micro-divider-color: ${safeColor};` : '';
    const classes = [
      'micro-divider',
      `micro-divider-style-${d.style}`,
      `micro-divider-space-${d.spacing}`,
      `micro-divider-thick-${d.thickness}`,
      isBoardLevel ? 'is-board-level' : ''
    ].filter(Boolean).join(' ');

    return `
      <div class="${classes}" style="${styleAttr}">
        ${d.style === 'spacer' ? `
          <div class="micro-divider-spacer-hint">${d.label ? `<span>${escapeHtml(d.label)}</span>` : '<span>Spacer</span>'}</div>
        ` : `
          <span class="micro-divider-line" aria-hidden="true"></span>
          ${d.label ? `<span class="micro-divider-label">${escapeHtml(d.label)}</span><span class="micro-divider-line" aria-hidden="true"></span>` : ''}
        `}
      </div>
    `;
  }

  if (componentType === 'text-block') {
    const classes = [
      'micro-text-block',
      `micro-text-align-${d.align}`,
      `micro-text-size-${d.size}`,
      `micro-text-tone-${d.tone}`,
      compact ? 'is-compact' : '',
      isBoardLevel ? 'is-board-level' : ''
    ].filter(Boolean).join(' ');

    return `
      <div class="${classes}">
        ${d.heading ? `<h3 class="micro-text-heading">${escapeHtml(d.heading)}</h3>` : ''}
        ${d.body ? `<div class="micro-text-body">${formatMultilineSafe(d.body)}</div>` : ''}
      </div>
    `;
  }

  if (componentType === 'countdown') {
    const parts = computeCountdownParts(d.targetDate);
    const parsedTs = Date.parse(d.targetDate);
    const formattedTarget = Number.isFinite(parsedTs)
      ? new Date(parsedTs).toLocaleString([], { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })
      : '';

    return `
      <div class="micro-countdown ${parts.expired ? 'is-expired' : ''} ${compact ? 'is-compact' : ''}" style="--micro-countdown-accent: ${escapeHtml(d.accent)};" data-countdown-target="${escapeHtml(d.targetDate)}" data-countdown-expired="${escapeHtml(d.expiredText || 'Time is up!')}">
        ${d.title ? `<div class="micro-countdown-title">${escapeHtml(d.title)}</div>` : ''}
        <div class="micro-countdown-grid" ${parts.expired ? 'hidden' : ''}>
          <div class="micro-countdown-unit"><span class="micro-countdown-val" data-unit="days">${parts.days}</span><span class="micro-countdown-lbl">Days</span></div>
          <span class="micro-countdown-sep">:</span>
          <div class="micro-countdown-unit"><span class="micro-countdown-val" data-unit="hours">${parts.hours}</span><span class="micro-countdown-lbl">Hrs</span></div>
          <span class="micro-countdown-sep">:</span>
          <div class="micro-countdown-unit"><span class="micro-countdown-val" data-unit="mins">${parts.mins}</span><span class="micro-countdown-lbl">Min</span></div>
          <span class="micro-countdown-sep">:</span>
          <div class="micro-countdown-unit"><span class="micro-countdown-val" data-unit="secs">${parts.secs}</span><span class="micro-countdown-lbl">Sec</span></div>
        </div>
        <div class="micro-countdown-expired-msg" ${parts.expired ? '' : 'hidden'}>${escapeHtml(d.expiredText || 'Time is up!')}</div>
        ${formattedTarget ? `<div class="micro-countdown-target-meta">${escapeHtml(formattedTarget)}</div>` : ''}
      </div>
    `;
  }

  if (componentType === 'faq') {
    return `
      <div class="micro-faq ${compact ? 'is-compact' : ''}">
        ${d.title ? `<div class="micro-faq-title">${escapeHtml(d.title)}</div>` : ''}
        <div class="micro-faq-list">
          ${d.items.map(item => `
            <details class="micro-faq-item">
              <summary class="micro-faq-question">
                <span>${escapeHtml(item.q || 'Question')}</span>
                <svg class="micro-faq-chevron" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
              </summary>
              <div class="micro-faq-answer">${formatMultilineSafe(item.a || '')}</div>
            </details>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (componentType === 'link-buttons') {
    return `
      <div class="micro-link-buttons ${compact ? 'is-compact' : ''}">
        ${d.title ? `<div class="micro-links-title">${escapeHtml(d.title)}</div>` : ''}
        <div class="micro-links-list is-layout-${d.layout}">
          ${d.items.map(item => {
            const safeHref = sanitizeUrl(item.url);
            const btnStyle = `--micro-link-bg: ${escapeHtml(item.color || '#014e62')};`;
            if (safeHref) {
              return `
                <a href="${safeHref}" target="_blank" rel="noopener noreferrer" class="micro-link-pill" style="${btnStyle}">
                  ${item.icon ? `<span class="micro-link-icon">${escapeHtml(item.icon)}</span>` : ''}
                  <span class="micro-link-label">${escapeHtml(item.label)}</span>
                  <span class="micro-link-arrow" aria-hidden="true">↗</span>
                </a>
              `;
            }
            return `
              <span class="micro-link-pill is-disabled" style="${btnStyle}" title="Invalid or empty URL">
                ${item.icon ? `<span class="micro-link-icon">${escapeHtml(item.icon)}</span>` : ''}
                <span class="micro-link-label">${escapeHtml(item.label)}</span>
              </span>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // callout
  const meta = CALLOUT_VARIANTS[d.variant] || CALLOUT_VARIANTS.info;
  return `
    <div class="micro-callout micro-callout-${d.variant} ${compact ? 'is-compact' : ''}" style="--micro-callout-accent: ${meta.accent};">
      <div class="micro-callout-icon" aria-hidden="true">${escapeHtml(d.icon || meta.defaultIcon)}</div>
      <div class="micro-callout-content">
        ${d.title ? `<div class="micro-callout-title">${escapeHtml(d.title)}</div>` : ''}
        ${d.body ? `<div class="micro-callout-body">${formatMultilineSafe(d.body)}</div>` : ''}
      </div>
    </div>
  `;
}
