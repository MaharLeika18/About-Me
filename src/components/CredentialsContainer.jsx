import "./CredentialsContainer.css";

// credentials: string[] | { name: string, issuer?: string, year?: string, link?: string }[]

function CredentialsContainer({ credentials = [] }) {
  return (
    <ul className="credentials-container">
      {credentials.map((credential, i) => {
        const item = typeof credential === "string" ? { name: credential } : credential;
        const Wrapper = item.link ? "a" : "div";
        const wrapperProps = item.link
          ? { href: item.link, target: "_blank", rel: "noopener noreferrer" }
          : {};
 
        return (
          <li key={i} className="credentials-container__item">
            <Wrapper
              className={`credentials-container__row ${
                item.link ? "credentials-container__row--link" : ""
              }`}
              {...wrapperProps}
            >
              <span className="credentials-container__icon" aria-hidden="true">
                ✦
              </span>
              <div className="credentials-container__text">
                <span className="credentials-container__name">{item.name}</span>
                {(item.issuer || item.year) && (
                  <span className="credentials-container__meta">
                    {[item.issuer, item.year].filter(Boolean).join(" · ")}
                  </span>
                )}
              </div>
            </Wrapper>
          </li>
        );
      })}
    </ul>
  );
}



export default CredentialsContainer;