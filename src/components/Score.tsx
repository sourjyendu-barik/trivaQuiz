import React from "react";
type scoreProps = {
  total: number;
  obtained: number;
};
const Score: React.FC<scoreProps> = ({ total, obtained }) => {
  return (
    // <div>
    //   Score : {obtained} / {total}
    // </div>
    <div
      className="card shadow-sm border-0 text-center p-3 mx-auto"
      style={{ maxWidth: "250px" }}
    >
      <div className="card-body">
        <h6 className="text-muted mb-2">Your Score</h6>
        <h2 className="fw-bold text-primary mb-0">
          {obtained} <span className="text-dark">/ {total}</span>
        </h2>
      </div>
    </div>
  );
};

export default Score;
