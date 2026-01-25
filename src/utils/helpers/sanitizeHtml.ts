/**
 * Simple HTML sanitizer that allows only safe tags and attributes.
 * For more robust sanitization in production, consider DOMPurify.
 */

// Allowed tags that are safe to render
const ALLOWED_TAGS = ['span', 'b', 'i', 'em', 'strong', 'a', 'br', 'p', 'div'];

// Allowed attributes per tag
const ALLOWED_ATTRIBUTES: Record<string, string[]> = {
  'a': ['href', 'target', 'rel'],
  'span': ['style', 'class'],
  'div': ['style', 'class'],
  'p': ['style', 'class'],
};

// Allowed style properties
const ALLOWED_STYLE_PROPS = ['color', 'font-weight', 'font-style', 'text-decoration'];

/**
 * Sanitizes a style attribute value, keeping only allowed properties
 */
const sanitizeStyle = (styleValue: string): string => {
  const styles = styleValue.split(';').filter(Boolean);
  const sanitizedStyles = styles
    .map(style => {
      const [prop, value] = style.split(':').map(s => s.trim());
      if (prop && value && ALLOWED_STYLE_PROPS.includes(prop.toLowerCase())) {
        return `${prop}:${value}`;
      }
      return null;
    })
    .filter(Boolean);
  return sanitizedStyles.join(';');
};

/**
 * Sanitizes HTML string to prevent XSS attacks
 * @param html - The HTML string to sanitize
 * @returns Sanitized HTML string
 */
export const sanitizeHtml = (html: string): string => {
  if (!html || typeof html !== 'string') {
    return '';
  }

  // Create a temporary DOM element
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = html;

  // Recursively sanitize nodes
  const sanitizeNode = (node: Element): void => {
    const tagName = node.tagName.toLowerCase();

    // Check if tag is allowed
    if (!ALLOWED_TAGS.includes(tagName)) {
      // Replace with text content
      const textNode = document.createTextNode(node.textContent || '');
      node.parentNode?.replaceChild(textNode, node);
      return;
    }

    // Remove disallowed attributes
    const allowedAttrs = ALLOWED_ATTRIBUTES[tagName] || [];
    const attrsToRemove: string[] = [];

    for (const attr of Array.from(node.attributes)) {
      if (!allowedAttrs.includes(attr.name)) {
        attrsToRemove.push(attr.name);
      } else if (attr.name === 'style') {
        // Sanitize style attribute
        const sanitizedStyle = sanitizeStyle(attr.value);
        if (sanitizedStyle) {
          node.setAttribute('style', sanitizedStyle);
        } else {
          attrsToRemove.push('style');
        }
      } else if (attr.name === 'href') {
        // Only allow safe URLs
        const href = attr.value.toLowerCase().trim();
        if (href.startsWith('javascript:') || href.startsWith('data:')) {
          attrsToRemove.push('href');
        }
      }
    }

    attrsToRemove.forEach(attr => node.removeAttribute(attr));

    // Recursively sanitize children
    Array.from(node.children).forEach(child => sanitizeNode(child as Element));
  };

  // Process all top-level elements
  Array.from(tempDiv.children).forEach(child => sanitizeNode(child as Element));

  return tempDiv.innerHTML;
};

export default sanitizeHtml;
