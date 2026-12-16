function ServerTable({ tasks = [], onEdit, onDelete }) {
  return (
    <div>
      <h3>Task List</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Description</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length === 0 ? (
            <tr>
              <td colSpan={5}>Belum ada task</td>
            </tr>
          ) : (
            tasks.map((task, i) => (
              <tr key={task.id ?? i}>
                <td>{task.id}</td>
                <td>{task.title}</td>
                <td>{task.description}</td>
                <td>{task.status}</td>
                <td>
                  <button onClick={() => onEdit?.(task)}>Edit</button>
                  <button onClick={() => onDelete?.(task)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ServerTable;