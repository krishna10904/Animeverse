import { io } from 'socket.io-client';

// One shared connection. The login token (if any) is sent on every (re)connect; guests send none.
export const socket = io({
  autoConnect: false,
  auth: (cb) => cb({ token: localStorage.getItem('token') }),
});
