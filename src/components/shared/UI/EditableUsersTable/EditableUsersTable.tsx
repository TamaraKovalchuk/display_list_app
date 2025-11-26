import React from 'react';
import { UserDetails, EditingState, UI_STRINGS } from '../../../constants';

interface EditableUsersTableProps {
  users: UserDetails[];
  editingEmail: EditingState | null;
  updatingId: number | null;
  updatingMessage: string;
  onChangeEmailValue: (value: string) => void;
  onStartEdit: (userId: number, email: string) => void;
  onCancelEdit: () => void;
  onSave: (userId: number) => void;
}

const EditableUsersTable: React.FC<EditableUsersTableProps> = ({
  users,
  editingEmail,
  updatingId,
  updatingMessage,
  onChangeEmailValue,
  onStartEdit,
  onCancelEdit,
  onSave
}) => {
  return (
    <div className="table-container">
      <table className="users-table">
        <thead>
          <tr>
            <th>{UI_STRINGS.NAME_HEADER}</th>
            <th>{UI_STRINGS.LAST_NAME_HEADER}</th>
            <th>{UI_STRINGS.EMAIL_HEADER}</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.lastName}</td>
              <td>
                {editingEmail?.userId === user.id ? (
                  <input
                    type="email"
                    value={editingEmail.value}
                    onChange={e => onChangeEmailValue(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === "Enter") onSave(user.id);
                      else if (e.key === "Escape") onCancelEdit();
                    }}
                    autoFocus
                    disabled={updatingId === user.id}
                  />
                ) : (
                  <span
                    className="email-display-clickable"
                    onClick={() => onStartEdit(user.id, user.email)}
                  >
                    {updatingId === user.id ? updatingMessage : user.email}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EditableUsersTable;
