// partykit/client.js — PartyKit client for browser
// This file is a reference / standalone module.
// The actual integration is inlined in escape-rooms.js for simplicity.

var PARTY_HOST = 'kaitana-escape.rafia22110.partykit.dev';

var PartySync = {
  socket: null,
  roomCode: null,
  onStateUpdate: null,

  connect: function(roomCode, playerName, onUpdate) {
    this.roomCode = roomCode;
    this.onStateUpdate = onUpdate;

    var wsUrl = 'wss://' + PARTY_HOST + '/parties/main/' + roomCode;
    this.socket = new WebSocket(wsUrl);

    this.socket.onopen = function() {
      PartySync.send({ type: 'join', playerName: playerName });
    };

    this.socket.onmessage = function(evt) {
      try {
        var msg = JSON.parse(evt.data);
        if (msg.type === 'sync' && PartySync.onStateUpdate) {
          PartySync.onStateUpdate(msg.state, msg.lastAction);
        }
      } catch(e) {}
    };

    this.socket.onerror = function() {
      console.warn('PartyKit: חִיבּוּר נִכְשַׁל — מַצָּב לֹא מְחוּבָּר');
    };
  },

  send: function(msg) {
    if (this.socket && this.socket.readyState === 1) {
      this.socket.send(JSON.stringify(msg));
    }
  },

  action: function(actionType, data) {
    this.send({ type: 'action', action: actionType, data: data || {} });
  },

  disconnect: function() {
    if (this.socket) this.socket.close();
    this.socket = null;
  }
};
