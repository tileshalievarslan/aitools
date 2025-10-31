document.getElementById("analyzeBtn").addEventListener("click", () => {
  const input = document.getElementById("logInput").value.trim();
  const resultBox = document.getElementById("resultBox");
  resultBox.innerHTML = "";

  if (!input) {
    resultBox.innerHTML = "<p style='color:#ff7b72'>Please paste some logs.</p>";
    return;
  }

  const lines = input.split("\n");
  const suspiciousPatterns = [
    /Failed password/i,
    /Invalid user/i,
    /incorrect password/i,
    /authentication failure/i,
    /error/i
  ];

  let findings = [];

  lines.forEach(line => {
    suspiciousPatterns.forEach(pattern => {
      if (pattern.test(line)) {
        findings.push(`⚠️ Suspicious: ${line}`);
      }
    });
  });

  if (findings.length === 0) {
    resultBox.innerHTML = "<p>✅ No suspicious activity found.</p>";
  } else {
    resultBox.innerHTML = findings.map(f => `<p>${f}</p>`).join("");
  }
});

