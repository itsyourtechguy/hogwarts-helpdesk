import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

const schema = Yup.object().shape({
  username: Yup.string()
    .required('Username is required, young wizard!')
    .min(3, 'Username must be at least 3 characters'),
  password: Yup.string()
    .required('Password is required!')
    .min(6, 'Password must be at least 6 characters'),
});

export const LoginForm = ({ setLoginError, setLoading }) => {
  const { login } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setLoginError('');

    try {
      const response = await api.get('/users');
      const users = response.data;
      const matchedUser = users.find(
        (user) => user.username === data.username && user.password === data.password
      );

      if (matchedUser) {
        setTimeout(() => {
          login(matchedUser);
          navigate('/complaints');
        }, 800);
      } else {
        setLoginError('❌ Invalid username or password. Try “leviosa” instead of “Wingardium Leviosa”!');
      }
    } catch (err) {
      setLoginError('⚠️ Connection failed. Is the Floo Network down?');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };
  // Input class based on theme
  const inputClass = `w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none
    ${theme === 'hogwarts'
      ? 'bg-gray-800 border border-gray-600 text-white placeholder-gray-400'
      : 'bg-white border border-gray-300 text-gray-900 placeholder-gray-500'
    }`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className={`block text-sm font-medium mb-1 ${theme === 'hogwarts' ? 'text-white' : 'text-gray-800'}`}>
          🧙‍♂️ Username
        </label>
        <input
          type="text"
          {...register('username')}
          className={inputClass}
          placeholder="harry.potter"
        />
        {errors.username && (
          <p className="text-red-400 text-sm mt-1">{errors.username.message}</p>
        )}
      </div>

      <div>
        <label className={`block text-sm font-medium mb-1 ${theme === 'hogwarts' ? 'text-white' : 'text-gray-800'}`}>
          🔑 Password
        </label>
        <input
          type="password"
          {...register('password')}
          className={inputClass}
          placeholder="••••••"
        />
        {errors.password && (
          <p className="text-red-400 text-sm mt-1">{errors.password.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 
                   text-white font-semibold py-3 rounded-lg shadow transition
                   transform hover:scale-[1.02] flex items-center justify-center gap-2"
      >
        <span>🪄 Log In</span>
      </button>
    </form>
  );
};