import { Outlet } from "react-router-dom"
import Header from "./components/Header"
import Laoding from "./components/Laoding"
import { useEffect, useState } from "react";
import Footer from "./components/Footer";

function App() {

  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);
  if (loading) return <Laoding />;

  return (
    <div>
      <Header />
    <Outlet/>
    <Footer />
    </div>  
  )
}

export default App
