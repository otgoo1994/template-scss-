import { ComTable } from '~/shared/ui';
import { TableQuery, UserType } from '~/entities/table';
import { useQuery } from '@tanstack/react-query';

export const Table = () => {
  const { data: users, refetch } = useQuery(TableQuery.getUsers());

  return (
    <section className="table-container">
      <h3>Table Component</h3>
      <div>
        <ComTable>
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>USENAME</th>
              <th>PHONE</th>
              <th>EMAIL</th>
              <th>WEBSITE</th>
            </tr>
          </thead>
          <tbody>
            {users &&
              users.map((user: UserType) => (
                <tr key={`user-table-${user.id}`}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.username}</td>
                  <td>{user.phone}</td>
                  <td>{user.email}</td>
                  <td>{user.website}</td>
                </tr>
              ))}
          </tbody>
        </ComTable>
      </div>
    </section>
  );
};
