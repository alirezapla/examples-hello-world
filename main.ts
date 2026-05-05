const connectedClients = new Set();

Deno.serve((req) => {
  if (req.headers.get("upgrade") !== "websocket") {
    return new Response(`
      <button onclick="ws.send('on')">Turn ON</button>
      <button onclick="ws.send('off')">Turn OFF</button>
      <script>
        const ws = new WebSocket('ws://' + location.host);
        ws.onmessage = (e) => alert('From ESP: ' + e.data);
      </script>
    `, { headers: { "content-type": "text/html; charset=utf-8" } });
  }

  const { socket, response } = Deno.upgradeWebSocket(req);

  socket.onopen = () => connectedClients.add(socket);
  
  socket.onmessage = (e) => {
    for (const client of connectedClients) {
      if (client !== socket) client.send(e.data);
    }
  };

  socket.onclose = () => connectedClients.delete(socket);

  return response;
});
