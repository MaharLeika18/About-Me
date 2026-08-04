import "./CredentialsContainer.css";

// credentials: string[] | { name: string, issuer?: string, year?: string, link?: string }[]

function CredentialsContainer({ credentials = [] }) {
  return (
    <ul className="credentials-container">
      {credentials.map((credential, i) => {
        const item = typeof credential === "string" ? { name: credential } : credential;
        return (
          <li key={i} className="credentials-container__item">
            <span className="credentials-container__icon" aria-hidden="true">
              ✓
            </span>
            <div className="credentials-container__text">
              {item.link ? (
                <a
                  className="credentials-container__name credentials-container__name--link"
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.name}
                </a>
              ) : (
                <span className="credentials-container__name">{item.name}</span>
              )}
              {(item.issuer || item.year) && (
                <span className="credentials-container__meta">
                  {[item.issuer, item.year].filter(Boolean).join(" · ")}
                </span>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default CredentialsContainer;