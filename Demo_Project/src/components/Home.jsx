import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const handleGoDashboard = () => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    if (loggedIn) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };

  return (
    <div>
      <h1>Welcome to Home Page</h1>
      <p>This is a public page. Anyone can view it.</p>

      <button onClick={handleGoDashboard}>
        Go to Dashboard
      </button>
    </div>
  );
}

export default Home;
