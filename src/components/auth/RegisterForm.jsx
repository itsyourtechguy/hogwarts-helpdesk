import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { api } from '../../services/api';
import { useTheme } from '../../context/ThemeContext';

const schema = Yup.object().shape({
  username: Yup.string()
    .required('Username is required!')
    .min(3, 'Too short for a wizard name!')
    .matches(/^[a-zA-Z0-9._]+$/, 'No magic runes allowed — use letters, numbers, . or _'),
  password: Yup.string()
    .required('Password is required!')
    .min(6, 'Minimum 6 characters, like a proper incantation'),
  confirmPassword: Yup.string()
    .required('Please confirm your password')
    .oneOf([Yup.ref('password')], 'Passwords do not match, spellcheck!'),
});

export const RegisterForm = ({ setLoginError, setRegisterSuccess, setLoading }) => {
  const { theme } = useTheme();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setLoginError('');
    setRegisterSuccess('');

    try {
      const response = await api.get('/users');
      const users = response.data;
      const userExists = users.some((user) => user.username === data.username);

      if (userExists) {
        setLoginError('🧙‍♀️ A wizard with that name already exists in the registry!');
        setLoading(false);
        return;
      }

      await api.post('/users', {
        username: data.username,
        password: data.password,
      });

      setRegisterSuccess('✅ You’ve been enrolled at Hogwarts! Now log in with your wand.');
      setTimeout(() => {
        reset();
      }, 2000);
    } catch (err) {
      setLoginError('⚠️ The Ministry of Magic blocked your registration. Try again later.');
      console.error('Registration error:', err);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = `w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none
    ${theme === 'hogwarts'
      ? 'bg-gray-800 border border-gray-600 text-white placeholder-gray-400'
      : 'bg-white border border-gray-300 text-gray-900 placeholder-gray-500'
    }`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className={`block text-sm font-medium mb-1 ${theme === 'hogwarts' ? 'text-white' : 'text-gray-800'}`}>
          🧙‍♂️ Choose Your Wizard Name
        </label>
        <input
          type="text"
          {...register('username')}
          className={inputClass}
          placeholder="e.g. neville.longbottom"
        />
        {errors.username && (
          <p className="text-red-400 text-sm mt-1">{errors.username.message}</p>
        )}
      </div>

      <div>
        <label className={`block text-sm font-medium mb-1 ${theme === 'hogwarts' ? 'text-white' : 'text-gray-800'}`}>
          🔑 Set Your Password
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

      <div>
        <label className={`block text-sm font-medium mb-1 ${theme === 'hogwarts' ? 'text-white' : 'text-gray-800'}`}>
          🔁 Confirm Password
        </label>
        <input
          type="password"
          {...register('confirmPassword')}
          className={inputClass}
          placeholder="••••••"
        />
        {errors.confirmPassword && (
          <p className="text-red-400 text-sm mt-1">{errors.confirmPassword.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 
                   text-white font-semibold py-3 rounded-lg shadow transition
                   transform hover:scale-[1.02] flex items-center justify-center gap-2"
      >
        <span>🪄 Enroll Now</span>
      </button>
    </form>
  );
};