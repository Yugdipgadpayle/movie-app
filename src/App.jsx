import { useEffect, useState } from "react";
import { auth } from "./firebase/firebase.js";
import { onAuthStateChanged } from "firebase/auth";

import Home from "./pages/Home";
import Login from "./pages/Login";

function App() {
  const [user, setUser] = useState(undefined); // 🔥 important

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  if (user === undefined) return <p>Loading...</p>;

  return <div>{user ? <Home user={user} /> : <Login />}</div>;
}

export default App;