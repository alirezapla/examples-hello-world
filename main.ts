Deno.serve((req) => {
  if (req.headers.get("upgrade") != "websocket") {
    return new Response("Server is running! Send a message via WebSocket.");
  }

  const { socket, response } = Deno.upgradeWebSocket(req);

  socket.onopen = () => console.log("ESP8266 Connected!");
  
  socket.onmessage = (e) => {
    console.log("Message from ESP8266:", e.data);
  };

  socket.onclose = () => console.log("ESP8266 Disconnected!");
  socket.onerror = (e) => console.error("Socket Error:", e);

  return response;
});
