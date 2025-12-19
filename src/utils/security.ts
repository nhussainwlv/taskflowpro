// Input sanitization to prevent XSS attacks
// This function escapes HTML special characters
export function sanitizeInput(input: string): string {
  if (!input) return '';
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

// Simple HTML sanitization (for display purposes)
export function sanitizeHTML(html: string): string {
  const allowedTags = ['p', 'br', 'strong', 'em', 'u', 'ul', 'ol', 'li'];
  const div = document.createElement('div');
  div.innerHTML = html;
  
  // Remove script tags and event handlers
  const scripts = div.querySelectorAll('script');
  scripts.forEach(script => script.remove());
  
  // Remove all attributes except allowed ones
  const allElements = div.querySelectorAll('*');
  allElements.forEach(el => {
    Array.from(el.attributes).forEach(attr => {
      if (!['class', 'id'].includes(attr.name)) {
        el.removeAttribute(attr.name);
      }
    });
  });

  return div.innerHTML;
}

// HTTPS enforcement check (for production)
export function enforceHTTPS(): void {
  if (
    process.env.NODE_ENV === 'production' &&
    window.location.protocol !== 'https:' &&
    window.location.hostname !== 'localhost'
  ) {
    window.location.href = window.location.href.replace('http:', 'https:');
  }
}

// Content Security Policy helper (for meta tags)
export function getCSPMeta(): string {
  return `
    default-src 'self';
    script-src 'self' 'unsafe-inline' 'unsafe-eval';
    style-src 'self' 'unsafe-inline';
    img-src 'self' data: https:;
    font-src 'self' data:;
    connect-src 'self' https://api.example.com;
    worker-src 'self' blob:;
  `.trim();
}

