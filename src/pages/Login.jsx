import { useState } from 'react';
import { LoginForm } from '../components/auth/LoginForm';
import { RegisterForm } from '../components/auth/RegisterForm';
import { QuoteDisplay } from '../components/auth/QuoteDisplay';
import { useTheme } from '../context/ThemeContext';

const Login = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [registerSuccess, setRegisterSuccess] = useState('');
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen flex transition-colors duration-300 ${theme === 'hogwarts' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      {/* Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8">
        <div className="max-w-md w-full">
          <h2 className="text-3xl font-bold mb-2 text-center">
            {isRegistering ? '✨ Enroll at Hogwarts' : '🔐 Enter the Castle'}
          </h2>
          <p className={`text-center mb-8 ${theme === 'hogwarts' ? 'text-gray-400' : 'text-gray-600'}`}>
            {isRegistering
              ? 'Sign up to report magical mishaps'
              : 'Log in to access the Helpdesk'}
          </p>

          {loginError && (
            <div className="bg-red-900 text-red-200 p-3 rounded mb-6 text-sm border border-red-700">
              {loginError}
            </div>
          )}

          {registerSuccess && (
            <div className="bg-green-900 text-green-200 p-3 rounded mb-6 text-sm border border-green-700">
              {registerSuccess}
            </div>
          )}

          {/* Register Form / Login Form */}
          {isRegistering ? (
            <RegisterForm
              setLoginError={setLoginError}
              setRegisterSuccess={setRegisterSuccess}
              setLoading={setLoading}
            />
          ) : (
            <LoginForm
              setLoginError={setLoginError}
              setLoading={setLoading}
            />
          )}

          <div className="text-center mt-6 text-sm">
            {isRegistering ? (
              <p>
                Already have a wand?{' '}
                <button
                  onClick={() => setIsRegistering(false)}
                  className="text-purple-400 hover:underline focus:outline-none"
                >
                  Log in instead
                </button>
              </p>
            ) : (
              <p>
                No account?{' '}
                <button
                  onClick={() => {
                    setIsRegistering(true);
                    setLoginError('');
                    setRegisterSuccess('');
                  }}
                  className="text-purple-400 hover:underline focus:outline-none"
                >
                  Enroll as a wizard
                </button>
              </p>
            )}
          </div>

          <div className="text-center mt-4 text-xs">
            Try{' '}
            <strong className={theme === 'hogwarts' ? 'text-purple-300' : 'text-purple-700'}>
              harry.potter
            </strong>{' '}
            /{' '}
            <em className={theme === 'hogwarts' ? 'text-pink-300' : 'text-pink-700'}>
              expelliarmus
            </em>{' '}
            or{' '}
            <strong className={theme === 'hogwarts' ? 'text-purple-300' : 'text-purple-700'}>
              hermione.granger
            </strong>{' '}
            /{' '}
            <em className={theme === 'hogwarts' ? 'text-pink-300' : 'text-pink-700'}>
              leviosa
            </em>
          </div>
        </div>
      </div>

      {/* Magical Quote */}
      <QuoteDisplay mode={isRegistering ? 'register' : 'login'} />
    </div>
  );
};

export default Login;