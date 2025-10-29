import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const LoginSignUp = () => {
  const location = useLocation();
  const [isLogin, setIsLogin] = useState(location.pathname === '/login'); // Set based on route
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    setIsLogin(location.pathname === '/login');
  }, [location.pathname]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      // Dummy login logic
      if (formData.email && formData.password) {
        navigate('/dashboard');
      }
    } else {
      // Dummy signup logic
      if (formData.name && formData.email && formData.password && formData.password === formData.confirmPassword) {
        // After successful signup, switch to login mode
        setIsLogin(true);
        // Clear form data
        setFormData({
          name: '',
          email: '',
          password: '',
          confirmPassword: ''
        });
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="container">
        <div className="bg-gradient-to-b from-slate-800 to-slate-900 p-8 rounded-lg shadow-lg w-full max-w-lg border border-slate-700 mx-auto">
          <div className="flex mb-6">
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 px-4 rounded-l-lg font-bold transition duration-300 ${
                !isLogin
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              Sign Up
            </button>
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 px-4 rounded-r-lg font-bold transition duration-300 ${
                isLogin
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              Login
            </button>
          </div>

          <h2 className="text-2xl font-bold text-center mb-6 text-white">
            {isLogin ? 'Login' : 'Sign Up'}
          </h2>

          {!isLogin && (
            <div className="mb-4 relative">
              <div className="relative">
                <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 text-sm">person</span>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Name"
                  className="shadow appearance-none border border-slate-600 rounded w-full py-2 pl-10 pr-3 text-slate-200 bg-slate-700 leading-tight focus:outline-none focus:border-blue-500 focus:shadow-outline"
                  required={!isLogin}
                />
              </div>
            </div>
          )}

          <div className="mb-4 relative">
            <div className="relative">
              <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 text-sm">email</span>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Email"
                className="shadow appearance-none border border-slate-600 rounded w-full py-2 pl-10 pr-3 text-slate-200 bg-slate-700 leading-tight focus:outline-none focus:border-blue-500 focus:shadow-outline"
                required
              />
            </div>
          </div>

          <div className="mb-4 relative">
            <div className="relative">
              <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 text-sm">lock</span>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Password"
                className="shadow appearance-none border border-slate-600 rounded w-full py-2 pl-10 pr-3 text-slate-200 bg-slate-700 leading-tight focus:outline-none focus:border-blue-500 focus:shadow-outline"
                required
              />
            </div>
          </div>

          {!isLogin && (
            <div className="mb-6 relative">
              <div className="relative">
                <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 text-sm">lock</span>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Confirm Password"
                  className="shadow appearance-none border border-slate-600 rounded w-full py-2 pl-10 pr-3 text-slate-200 bg-slate-700 leading-tight focus:outline-none focus:border-blue-500 focus:shadow-outline"
                  required={!isLogin}
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-center">
            <button
              onClick={handleSubmit}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition duration-300 w-full"
            >
              {isLogin ? 'Login' : 'Sign Up'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginSignUp;
