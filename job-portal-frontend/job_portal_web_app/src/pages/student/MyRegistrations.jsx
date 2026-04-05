function MyRegistrations({ registrations }) {

  const handleCancel = (id) => {
    const updated = registrations.filter((event) => event.id !== id);
    localStorage.setItem("registrations", JSON.stringify(updated));
    window.location.reload();
  };

  const downloadCertificate = (event) => {
    const blob = new Blob(
      [`Certificate of Participation\n\nThis certifies participation in ${event.title}`],
      { type: "text/plain" }
    );
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${event.title}-certificate.txt`;
    link.click();
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        My Registrations
      </h2>

      {registrations.length === 0 ? (
        <p style={{ textAlign: "center" }}>No registrations yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px"
          }}
        >
          {registrations.map((event) => (
            <div
              key={event.id}
              style={{
                background: "#ffffff",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                transition: "0.3s"
              }}
            >
              <h3 style={{ marginBottom: "10px", color: "#333" }}>
                {event.title}
              </h3>

              {event.description && (
                <p style={{ fontSize: "14px", color: "#666" }}>
                  {event.description}
                </p>
              )}

              <div style={{ marginTop: "15px" }}>
                <button
                  onClick={() => handleCancel(event.id)}
                  style={{
                    padding: "8px 12px",
                    marginRight: "10px",
                    backgroundColor: "#dc3545",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer"
                  }}
                >
                  Cancel Registration
                </button>

                <button
                  onClick={() => downloadCertificate(event)}
                  style={{
                    padding: "8px 12px",
                    backgroundColor: "#28a745",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer"
                  }}
                >
                  Download Certificate
                </button>
              </div>

              {event.result && (
                <p style={{ marginTop: "15px", color: "#007bff" }}>
                  <strong>Result:</strong> {event.result}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyRegistrations;
