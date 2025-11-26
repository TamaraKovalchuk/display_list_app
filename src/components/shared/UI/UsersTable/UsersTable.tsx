import React from 'react';
import { UserDetails, UI_STRINGS } from '../../../constants';

interface UsersTableProps {
  userDetails: UserDetails[];
  isReady: boolean;
}

const UsersTable: React.FC<UsersTableProps> = ({ userDetails, isReady }) => {
  return (
    <table className="users-list-table" border={1}>
      <thead>
        <tr>
          <th>{UI_STRINGS.NAME_HEADER}</th>
          <th>{UI_STRINGS.EMAIL_HEADER}</th>
        </tr>
      </thead>
      <tbody>
        {isReady && userDetails.map((user) => (
          <tr key={user.id}>
            <td>{user.name}</td>
            <td>{user.email}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UsersTable;
