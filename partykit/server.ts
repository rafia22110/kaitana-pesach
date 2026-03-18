import type * as Party from "partykit/server";

interface RoomState {
  currentRoom: number;
  room1: { solved: boolean; currentPuzzleIndex: number };
  room2: { solved: boolean; found: Record<string,boolean> };
  room3: { solved: boolean; currentPos: number; wrongSteps: number };
  room4: { solved: boolean; rings: { outer: number; middle: number; inner: number } };
  hintsUsed: number;
  startTime: number;
  groupName: string;
  players: string[];
}

export default class EscapeRoomParty implements Party.Server {
  constructor(readonly room: Party.Room) {}

  state: RoomState = {
    currentRoom: 0,
    room1: { solved: false, currentPuzzleIndex: 0 },
    room2: { solved: false, found: { scarab: false, ankh: false, eye: false, canopic: false } },
    room3: { solved: false, currentPos: 0, wrongSteps: 0 },
    room4: { solved: false, rings: { outer: 0, middle: 45, inner: 180 } },
    hintsUsed: 0, startTime: 0, groupName: '', players: []
  };

  onConnect(conn: Party.Connection) {
    conn.send(JSON.stringify({ type: 'sync', state: this.state }));
  }

  onMessage(message: string) {
    const msg = JSON.parse(message);
    if (msg.type === 'action') {
      this.applyAction(msg.action, msg.data);
      this.room.broadcast(JSON.stringify({ type: 'sync', state: this.state, lastAction: { action: msg.action, data: msg.data } }));
    }
    if (msg.type === 'join') {
      if (msg.playerName && !this.state.players.includes(msg.playerName)) {
        this.state.players.push(msg.playerName);
      }
      this.room.broadcast(JSON.stringify({ type: 'sync', state: this.state }));
    }
  }

  applyAction(action: string, data: any) {
    switch(action) {
      case 'start':
        this.state.currentRoom = 1;
        this.state.startTime = Date.now();
        this.state.groupName = data.groupName || '';
        break;
      case 'room1_puzzle':
        this.state.room1.currentPuzzleIndex = data.index;
        if (data.solved) this.state.room1.solved = true;
        break;
      case 'room2_collect':
        if (data.artifactId) this.state.room2.found[data.artifactId] = true;
        if (Object.values(this.state.room2.found).every(Boolean)) this.state.room2.solved = true;
        break;
      case 'room3_move':
        this.state.room3.currentPos = data.pos;
        this.state.room3.wrongSteps = data.wrongSteps || 0;
        if (data.solved) this.state.room3.solved = true;
        break;
      case 'room4_rotate':
        this.state.room4.rings = data.rings;
        if (data.solved) this.state.room4.solved = true;
        break;
      case 'next_room':
        this.state.currentRoom = data.room;
        break;
      case 'hint':
        this.state.hintsUsed++;
        break;
    }
  }
}
