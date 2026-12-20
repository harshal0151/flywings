const TICKER_ITEMS = [
  "IT Consultancy",
  "GeM & Tenders",
  "Enterprise Hardware",
  "AWS & Azure Cloud",
  "Custom Software",
  "ERP & CRM",
  "AMC & CMC Support",
  "LAN / WAN & Wi-Fi",
  "DPR & IT Audits",
  "E-Governance",
  "Technical Staffing",
  "Digital Transformation",
];

export default function CapabilityTicker() {
  return (
    <div className="ticker-band" aria-label="Core capabilities">
      <div className="ticker-fade ticker-fade-l" aria-hidden="true" />
      <div className="ticker-fade ticker-fade-r" aria-hidden="true" />
      <div className="ticker-track">
        {[0, 1].map((dup) => (
          <ul className="ticker-group" key={dup} aria-hidden={dup === 1}>
            {TICKER_ITEMS.map((item) => (
              <li key={`${dup}-${item}`}>
                <span className="ticker-dot" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

