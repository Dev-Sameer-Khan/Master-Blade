import React from 'react'

const heroSectionStyle = {
  maxWidth: "1400px",
  width: "100%",
  padding: "0 60px",
  display: "grid",
  color:"#fff",
  gridTemplateColumns: "1fr 1fr",
  gap: "100px",
  alignItems: "center",
  position: "fixed",
  top: "50%",
  left: "10%",
  transform: "translate(-10%, -50%)",
  zIndex: 20,
};

const badgeStyle = {
  display: "inline-block",
  background: "rgba(255, 0, 0, 0.1)",
  border: "1px solid rgba(255, 0, 0, 0.3)",
  padding: "8px 20px",
  borderRadius: "50px",
  marginBottom: "30px",
  fontSize: "12px",
  letterSpacing: "2px",
  fontWeight: 600,
};

const titleStyle = {
  fontSize: "80px",
  fontWeight: 900,
  lineHeight: 1,
  margin: "0 0 30px 0",
  letterSpacing: "-2px",
};

const bladeStyle = {
  color: "#ff0000",
};

const descStyle = {
  fontSize: "20px",
  lineHeight: 1.6,
  opacity: 0.7,
  margin: "0 0 50px 0",
  maxWidth: "500px",
};

const buttonStyle = {
  background: "#ff0000",
  border: "none",
  color: "#fff",
  padding: "22px 50px",
  fontSize: "18px",
  fontWeight: 700,
  cursor: "pointer",
  borderRadius: "8px",
  letterSpacing: "1px",
  boxShadow: "0 20px 60px rgba(255, 0, 0, 0.4)",
  transition: "all 0.3s",
  position: "relative",
  overflow: "hidden",
};

const shineDivStyle = {
  position: "absolute",
  top: 0,
  left: "-100%",
  width: "100%",
  height: "100%",
  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
  animation: "shine 3s infinite",
};

const particle1 = {
  position: "absolute",
  top: "20%",
  left: "15%",
  width: "6px",
  height: "6px",
  background: "#ff0000",
  borderRadius: "50%",
  boxShadow: "0 0 30px #ff0000",
  animation: "float 6s infinite ease-in-out",
  zIndex: 3
};

const particle2 = {
  position: "absolute",
  top: "70%",
  right: "20%",
  width: "8px",
  height: "8px",
  background: "#ff0000",
  borderRadius: "50%",
  boxShadow: "0 0 40px #ff0000",
  animation: "float 8s infinite ease-in-out",
  zIndex: 3
};

const particle3 = {
  position: "absolute",
  bottom: "15%",
  left: "25%",
  width: "4px",
  height: "4px",
  background: "#ff0000",
  borderRadius: "50%",
  boxShadow: "0 0 20px #ff0000",
  animation: "float 7s infinite ease-in-out",
  zIndex: 3
};

const gridBG = {
  position: "absolute",
  inset: 0,
  backgroundImage:
    "linear-gradient(rgba(255, 0, 0, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 0, 0, 0.03) 1px, transparent 1px)",
  backgroundSize: "50px 50px",
  opacity: 0.3,
  pointerEvents: "none",
  zIndex: 0,
};

const styleTag = `
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-30px); }
}
@keyframes shine {
  0% { left: -100%; }
  100% { left: 200%; }
}
`;

function handleButtonMouseOver(e) {
  e.currentTarget.style.transform = 'translateY(-3px)';
  e.currentTarget.style.boxShadow = '0 25px 70px rgba(255, 0, 0, 0.6)';
}
function handleButtonMouseOut(e) {
  e.currentTarget.style.transform = 'translateY(0)';
  e.currentTarget.style.boxShadow = '0 20px 60px rgba(255, 0, 0, 0.4)';
}

const UI = () => {
  return (
    <div style={{ minHeight: "100vh", width: "100%", overflow: "hidden"}}>
      <style>{styleTag}</style>

      {/* Hero Section */}
      <div style={heroSectionStyle}>
        {/* Left Side - Text & Button */}
        <div>
          <div style={badgeStyle}>
            ⚔️ SHADOW WARRIOR
          </div>
          <h1 style={titleStyle}>
            MASTER THE<br />
            <span style={bladeStyle}>BLADE</span>
          </h1>
          <p style={descStyle}>
            Embark on an epic journey through feudal Japan. Honor, discipline, and the way of the samurai await you.
          </p>
          <button
            style={buttonStyle}
            onMouseOver={handleButtonMouseOver}
            onMouseOut={handleButtonMouseOut}
          >
            BEGIN YOUR QUEST
            <div style={shineDivStyle}></div>
          </button>
        </div>
        {/* You may place an image/illustration for the right column here if needed */}
      </div>

      {/* Floating Red Particles */}
      {/* <div style={particle1}></div>
      <div style={particle2}></div>
      <div style={particle3}></div> */}

      {/* Background Grid */}
      <div style={gridBG}></div>
    </div>
  );
}

export default UI