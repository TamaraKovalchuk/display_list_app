import React from 'react';
import { Link } from 'react-router-dom';
import { UI_STRINGS } from '../../../constants';

const BackButton: React.FC = () => {
  return (
    <div className="back-button-container">
      <Link to="/">
        <button className="btn btn-primary">
          {UI_STRINGS.BACK_TO_MAIN_PAGE}
        </button>
      </Link>
    </div>
  );
};

export default BackButton;
