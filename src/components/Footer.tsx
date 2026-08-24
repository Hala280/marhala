import { footer } from '../content';

export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--bg-primary)',
        padding: '8rem 4vw 4rem',
        position: 'relative',
        zIndex: 2,
        borderTop: '1px solid var(--hairline)',
      }}
    >
      <div
        className="footer-top"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '8rem',
        }}
      >
        <div>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.7rem',
              fontWeight: 500,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--text-secondary)',
              marginBottom: '1.5rem',
            }}
          >
            {footer.visitLabel}
          </p>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.85rem',
              lineHeight: 1.8,
              color: 'var(--text-primary)',
            }}
          >
            {footer.visitLines.map((line, i) => (
              <span key={`${line}-${i}`}>
                {line}
                {i < footer.visitLines.length - 1 && <br />}
              </span>
            ))}
          </p>
        </div>

        <div className="footer-connect" style={{ textAlign: 'right' }}>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.7rem',
              fontWeight: 500,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--text-secondary)',
              marginBottom: '1.5rem',
            }}
          >
            {footer.connectLabel}
          </p>
          <div
            className="footer-links"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
              alignItems: 'flex-end',
            }}
          >
            {footer.connectLinks.map((link) => (
              <a
                key={`${link.label}-${link.href}`}
                href={link.href}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.85rem',
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  position: 'relative',
                  transition: 'opacity 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.opacity = '0.5';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.opacity = '1';
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div
        className="footer-wordmark"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(4rem, 12vw, 12rem)',
          fontWeight: 400,
          lineHeight: 0.85,
          letterSpacing: '-0.03em',
          color: 'var(--text-primary)',
          textTransform: 'uppercase',
          textWrap: 'balance',
        }}
      >
        {footer.brandName}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: '3rem',
          paddingTop: '1.5rem',
          borderTop: '1px solid var(--hairline)',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.65rem',
            color: 'var(--text-secondary)',
            letterSpacing: '0.05em',
          }}
        >
          {footer.rightsText}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            color: 'var(--text-secondary)',
          }}
        >
          {footer.coordinatesText}
        </span>
      </div>
    </footer>
  );
}
