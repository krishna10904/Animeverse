import { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { socket } from '../socket';
import * as api from '../api';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [guest, setGuest] = useState(() => localStorage.getItem('guest') === '1');
  const [ready, setReady] = useState(false);

  // restore the session, then open the realtime connection with the right token
  useEffect(() => {
    (async () => {
      if (localStorage.getItem('token')) {
        try {
          setUser((await api.me()).user);
        } catch {
          localStorage.removeItem('token');
        }
      }
      socket.connect();
      setReady(true);
    })();
    return () => socket.disconnect();
  }, []);

  // watchlist changed in another tab/device -> update here instantly
  useEffect(() => {
    const onList = (list) => setUser((u) => (u ? { ...u, watchlist: list } : u));
    socket.on('watchlist:update', onList);
    return () => socket.off('watchlist:update', onList);
  }, []);

  const reconnect = () => socket.disconnect().connect(); // so the server knows who we are now

  const finish = ({ token, user }) => {
    localStorage.setItem('token', token);
    localStorage.removeItem('guest');
    setGuest(false);
    setUser(user);
    reconnect();
  };

  const value = {
    user,
    guest,
    ready,
    login: async (email, pw) => finish(await api.login(email, pw)),
    register: async (name, email, pw) => finish(await api.register(name, email, pw)),
    continueAsGuest: () => {
      localStorage.setItem('guest', '1');
      setGuest(true);
      navigate('/');
    },
    logout: () => {
      localStorage.removeItem('token');
      localStorage.removeItem('guest');
      setUser(null);
      setGuest(false);
      reconnect();
    },
    openAuth: () => navigate('/login'), // used by "log in to comment / save" prompts
    toggleWatch: async (malId) => {
      const list = user.watchlist.includes(malId) ? await api.removeWatch(malId) : await api.addWatch(malId);
      setUser((u) => ({ ...u, watchlist: list }));
    },
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
