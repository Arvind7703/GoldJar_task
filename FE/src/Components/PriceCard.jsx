import { usePriceStore } from "../store/priceStore";

export default function PriceCard() {
  const price = usePriceStore((state) => state.price);
  const history = usePriceStore((state) => state.history);

  return (
    <div
      style={{
        width: "350px",
        padding: "24px",
        borderRadius: "16px",
        background: "#ffffff",
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        marginTop: "20px",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <h2
        style={{
          margin: "0",
          fontSize: "20px",
          fontWeight: "600",
          color: "#333",
          borderBottom: "1px solid #eee",
          paddingBottom: "8px",
        }}
      >
        📈 Live Gold Price
      </h2>

      <h1
        style={{
          fontSize: "36px",
          fontWeight: "700",
          margin: "20px 0 10px 0",
          color: price ? "#0BA34F" : "#999",
          textAlign: "center",
        }}
      >
        {price ? price.price : "Waiting..."}
      </h1>

      {/* Timestamp */}
      {price && (
        <p
          style={{
            margin: "0",
            fontSize: "14px",
            textAlign: "center",
            color: "#777",
          }}
        >
          Updated at: {new Date(price.time).toLocaleTimeString()}
        </p>
      )}

      <h3
        style={{
          marginTop: "24px",
          fontSize: "18px",
          fontWeight: "600",
          color: "#444",
        }}
      >
        ⏳ Price History
      </h3>

      <div
        style={{
          maxHeight: "170px",
          overflowY: "auto",
          marginTop: "10px",
          paddingRight: "6px",
        }}
      >
        <ul
          style={{
            padding: "0",
            margin: "0",
            listStyle: "none",
          }}
        >
          {history.map((p, index) => (
            <li
              key={index}
              style={{
                padding: "10px 12px",
                marginBottom: "8px",
                background: "#f8f8f8",
                borderRadius: "8px",
                display: "flex",
                justifyContent: "space-between",
                fontSize: "14px",
                color: "#333",
              }}
            >
              <span>₹ {p.price}</span>
              <span>{new Date(p.time).toLocaleTimeString()}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
