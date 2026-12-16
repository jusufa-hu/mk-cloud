function ServerTable({ servers = [] }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Nama</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {servers.map((server, i) => (
          <tr key={server.id ?? i}>
            <td>{server.name}</td>
            <td>{server.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ServerTable;
