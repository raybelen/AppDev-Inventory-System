function Settings() {
  const styles = {
    container: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      backgroundColor: "#90EE90",
      padding: "20px",
    },
  };

  return (
    <div style={styles.container}>
      <h1>Settings Page</h1>
    </div>
  );
}

export default Settings;