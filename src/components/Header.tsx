import React from "react";
type header_props = {
  title: string;
  totalQuestion: number;
  currentQuestion: number;
};
const Header: React.FC<header_props> = ({
  title,
  totalQuestion,
  currentQuestion,
}) => {
  return (
    <header className="navbar navbar-light bg-white bg-opacity-75 border-bottom sticky-top py-3 mb-5">
      <div className="container d-flex justify-content-between align-items-center">
        <span className="navbar-brand fw-bold text-primary fs-4 m-0">
          {title}
        </span>
        <span className="badge bg-light text-dark border border-secondary-subtle px-3 py-2 rounded-pill font-monospace">
          Question Answered: {`${currentQuestion}/${totalQuestion}`}
        </span>
      </div>
    </header>
  );
};

export default Header;
