import type { CSSProperties, ReactNode } from 'react';

const ALLOWED_IMAGE_SRC_RE =
  /^(?:https?:\/\/[^\s]+|\/(?:src\/)?assets\/[^\s]+|data:image\/(?:png|jpeg|jpg|webp|gif);base64,[a-zA-Z0-9+/=]+)$/i;

const SAFE_COLOR_RE =
  /^(?:#[0-9a-fA-F]{3,8}|rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)|rgba\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*(?:0|1|0?\.\d+)\s*\))$/;

const SAFE_FONT_FAMILY_MAP: Record<string, string> = {
  'plus jakarta sans': "'Plus Jakarta Sans', sans-serif",
  'be vietnam pro': "'Plus Jakarta Sans', sans-serif",
  inter: "'Inter', sans-serif",
  montserrat: "'Montserrat', sans-serif",
  georgia: 'Georgia, serif',
  'times new roman': "'Times New Roman', Times, serif",
  merriweather: "'Merriweather', Georgia, serif",
  'roboto mono': "'Roboto Mono', ui-monospace, monospace",
  monospace: "'Roboto Mono', ui-monospace, monospace",
};

const SAFE_FONT_SIZE_RE = /^(?:1[0-9]|2[0-9]|3[0-6])px$/;

function sanitizeColor(raw: string | null | undefined): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  return SAFE_COLOR_RE.test(trimmed) ? trimmed : undefined;
}

function sanitizeFontFamily(raw: string | null | undefined): string | undefined {
  if (!raw) return undefined;
  const lower = raw.toLowerCase();
  for (const [key, mapped] of Object.entries(SAFE_FONT_FAMILY_MAP)) {
    if (lower.includes(key)) return mapped;
  }
  return undefined;
}

function extractSafeStyle(el: HTMLElement): CSSProperties {
  const style: CSSProperties = {};
  const inline = el.style;

  const color = sanitizeColor(inline.color || el.getAttribute('color'));
  if (color) style.color = color;

  const bg = sanitizeColor(inline.backgroundColor);
  if (bg) style.backgroundColor = bg;

  const font = sanitizeFontFamily(inline.fontFamily || el.getAttribute('face'));
  if (font) style.fontFamily = font;

  const size = inline.fontSize?.trim();
  if (size && SAFE_FONT_SIZE_RE.test(size)) {
    style.fontSize = size;
  } else {
    const legacySize = el.getAttribute('size');
    const sizeMap: Record<string, string> = {
      '1': '12px',
      '2': '14px',
      '3': '16px',
      '4': '18px',
      '5': '22px',
      '6': '26px',
      '7': '32px',
    };
    if (legacySize && sizeMap[legacySize]) {
      style.fontSize = sizeMap[legacySize];
    }
  }

  const align = inline.textAlign?.trim().toLowerCase();
  if (align === 'left' || align === 'center' || align === 'right' || align === 'justify') {
    style.textAlign = align;
  }

  return style;
}

function domNodeToReact(node: ChildNode, key: string): ReactNode {
  if (node.nodeType === Node.TEXT_NODE) {
    return node.textContent;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return null;

  const el = node as HTMLElement;
  const tag = el.tagName.toUpperCase();
  const children = Array.from(el.childNodes).map((child, idx) =>
    domNodeToReact(child, `${key}-${idx}`)
  );
  const style = extractSafeStyle(el);

  switch (tag) {
    case 'BR':
      return <br key={key} />;
    case 'P':
    case 'DIV':
      return (
        <p key={key} style={style} className="leading-relaxed">
          {children.length > 0 ? children : <br />}
        </p>
      );
    case 'H1':
    case 'H2':
      return (
        <h2
          key={key}
          style={style}
          className="font-display text-lg sm:text-xl font-extrabold text-slate-900 pt-2"
        >
          {children}
        </h2>
      );
    case 'H3':
    case 'H4':
      return (
        <h3
          key={key}
          style={style}
          className="font-display text-base sm:text-lg font-bold text-slate-900 pt-1.5"
        >
          {children}
        </h3>
      );
    case 'BLOCKQUOTE':
      return (
        <blockquote
          key={key}
          style={style}
          className="border-l-4 border-[#007DB7] bg-slate-50 pl-4 pr-3 py-2.5 rounded-r-lg italic text-slate-700"
        >
          {children}
        </blockquote>
      );
    case 'STRONG':
    case 'B':
      return (
        <strong key={key} style={style} className="font-bold">
          {children}
        </strong>
      );
    case 'EM':
    case 'I':
      return (
        <em key={key} style={style} className="italic">
          {children}
        </em>
      );
    case 'U':
      return (
        <u key={key} style={style} className="underline underline-offset-2">
          {children}
        </u>
      );
    case 'S':
    case 'STRIKE':
      return (
        <s key={key} style={style}>
          {children}
        </s>
      );
    case 'UL':
      return (
        <ul key={key} style={style} className="list-disc pl-5 space-y-1.5">
          {children}
        </ul>
      );
    case 'OL':
      return (
        <ol key={key} style={style} className="list-decimal pl-5 space-y-1.5">
          {children}
        </ol>
      );
    case 'LI':
      return (
        <li key={key} style={style} className="leading-relaxed">
          {children}
        </li>
      );
    case 'SPAN':
    case 'FONT':
      return (
        <span key={key} style={style}>
          {children}
        </span>
      );
    case 'IMG': {
      const src = el.getAttribute('src')?.trim() ?? '';
      if (!ALLOWED_IMAGE_SRC_RE.test(src)) return null;
      const alt = (el.getAttribute('alt') ?? 'Article visual').slice(0, 200);
      return (
        <img
          key={key}
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          className="max-w-full h-auto rounded-xl border border-slate-200 my-3 block"
        />
      );
    }
    default:
      return <span key={key}>{children}</span>;
  }
}

const SECTION_HEADING_RE =
  /^((?:DESCRIPTION|REQUIREMENTS|RESPONSIBILITIES|BENEFITS|QUALIFICATIONS|OVERVIEW|ABOUT THE ROLE|MÔ TẢ CÔNG VIỆC|YÊU CẦU CÔNG VIỆC|YÊU CẦU ỨNG VIÊN|YÊU CẦU|QUYỀN LỢI|PHÚC LỢI|NHIỆM VỤ CHÍNH)\s*:?)\s*(.*)$/i;

function looksLikeRichHtml(raw: string): boolean {
  return /<\s*(p|div|br|h[1-4]|strong|b|em|i|u|ul|ol|li|blockquote|span|font|img)\b/i.test(raw);
}

/**
 * Safely renders rich HTML (without dangerouslySetInnerHTML) OR plain structured text
 * for both Blog articles and Job descriptions.
 */
export function renderRichContent(raw: string): ReactNode {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  if (
    looksLikeRichHtml(trimmed) &&
    typeof window !== 'undefined' &&
    typeof DOMParser !== 'undefined'
  ) {
    const doc = new DOMParser().parseFromString(trimmed, 'text/html');
    const nodes = Array.from(doc.body.childNodes)
      .map((node, idx) => domNodeToReact(node, `rich-${idx}`))
      .filter((item) => item !== null);
    if (nodes.length > 0) {
      return <div className="space-y-3 text-slate-700 leading-relaxed">{nodes}</div>;
    }
  }

  return renderJobDescription(trimmed);
}

export function renderJobDescription(raw: string): ReactNode {
  const normalized = raw
    .replace(/\r\n/g, '\n')
    .replace(
      /\s+(DESCRIPTION:|REQUIREMENTS:|RESPONSIBILITIES:|BENEFITS:|QUALIFICATIONS:|MÔ TẢ CÔNG VIỆC:|YÊU CẦU CÔNG VIỆC:|YÊU CẦU:|QUYỀN LỢI:|PHÚC LỢI:)/gi,
      '\n$1'
    );

  const lines = normalized.split('\n');
  const elements: ReactNode[] = [];
  let bullets: string[] = [];

  const flushBullets = (key: string) => {
    if (bullets.length > 0) {
      elements.push(
        <ul key={key} className="list-disc pl-5 space-y-1.5 text-slate-700">
          {bullets.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      );
      bullets = [];
    }
  };

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) {
      flushBullets(`ul-${index}`);
      return;
    }

    if (trimmed.startsWith('•') || trimmed.startsWith('- ')) {
      bullets.push(trimmed.replace(/^[•-]\s*/, '').trim());
      return;
    }

    flushBullets(`ul-before-${index}`);
    const match = trimmed.match(SECTION_HEADING_RE);
    if (match) {
      const heading = match[1];
      const remainder = match[2]?.trim();
      elements.push(
        <p key={`h-${index}`} className="text-slate-900 font-bold pt-2 first:pt-0">
          {heading}
          {remainder ? <span className="font-normal text-slate-700"> {remainder}</span> : null}
        </p>
      );
    } else {
      elements.push(
        <p key={`p-${index}`} className="text-slate-700 leading-relaxed">
          {trimmed}
        </p>
      );
    }
  });

  flushBullets('ul-end');

  return <div className="text-sm space-y-2.5">{elements}</div>;
}
