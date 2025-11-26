import React from 'react';
import { Link } from 'react-router-dom';
import { UI_STRINGS } from '../../../constants';

const ActionButtons: React.FC = () => {
  return (
    <div className="users-list-actions">
      <Link to="/newlist">
        <button className="btn btn-primary">
          {UI_STRINGS.OPEN_EDITED_LIST}
        </button>
      </Link>
    </div>
  );
};

export default ActionButtons;
