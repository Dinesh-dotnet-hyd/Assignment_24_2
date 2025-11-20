const logout = () => {

  localStorage.removeItem("isLoggedIn");

  navigate("/login");

};

 