import React, { useContext, useState } from 'react'
import AuthLayout from '../../components/layouts/AuthLayout.jsx';
import { useNavigate, Link } from 'react-router-dom';
import Input from '../../components/Inputs/Input.jsx';
import { validateEmail } from '../../utils/helper.js'
import axiosInstance from '../../utils/axiosInstance.js';
import { API_PATHS } from '../../utils/apiPaths.js';
import { UserContext } from '../../context/UserContext.jsx';
import { FiMail, FiLock, FiLogIn, FiAlertCircle } from 'react-icons/fi';

const Login = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const { updateUser } = useContext(UserContext);
    const navigate = useNavigate()

    // Handle Login Form Submit
    const handleLogin = async (e) => {
        e.preventDefault();

        if (!validateEmail(email)) {
            setError('Please enter a valid email address.');
            return;
        }

        if (!password) {
            setError('Please enter the password');
            return;
        }

        setError('');
        setIsLoading(true);

        //Login API Call
        try {
            const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
                email,
                password,
            });

            const { token, role } = response.data;

            if (token) {
                localStorage.setItem('token', token);
                updateUser(response.data);

                // Redirect based on role
                if (role === 'admin') {
                    navigate('/admin/dashboard');
                } else {
                    navigate('/user/dashboard');
                }
            }
        } catch (error) {
            if (error.response && error.response.data.message) {
                setError(error.response.data.message);
            } else {
                setError('Something went wrong. Please try again.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthLayout>
            <div className='w-full max-w-md mx-auto'>
                <div className='text-center mb-8'>
                    <h3 className='text-2xl md:text-3xl font-bold mb-2' style={{
                        color: 'var(--color-text)',
                        fontFamily: 'var(--font-display)'
                    }}>
                        Welcome Back
                    </h3>
                    <p className='text-base' style={{ color: 'var(--color-text-secondary)' }}>
                        Sign in to your account to continue
                    </p>
                </div>

                <form onSubmit={handleLogin} className='space-y-4'>
                    <Input
                        value={email}
                        onChange={({ target }) => setEmail(target.value)}
                        label='Email Address'
                        placeholder='demo@taskmanager.com'
                        type='text'
                        leftIcon={<FiMail className='w-5 h-5' />}
                    />

                    <Input
                        value={password}
                        onChange={({ target }) => setPassword(target.value)}
                        label='Password'
                        placeholder='Enter your password'
                        type='password'
                        leftIcon={<FiLock className='w-5 h-5' />}
                    />

                    {error && (
                        <div className='flex items-center gap-2 p-3 rounded-lg animate-slide-up'
                            style={{
                                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                                color: 'var(--color-error)',
                                border: '1px solid',
                                borderColor: 'rgba(239, 68, 68, 0.2)'
                            }}
                        >
                            <FiAlertCircle className='w-4 h-4 flex-shrink-0' />
                            <p className='text-sm'>{error}</p>
                        </div>
                    )}

                    <button
                        type='submit'
                        className='btn-primary'
                        disabled={isLoading}
                        style={{ opacity: isLoading ? 0.7 : 1 }}
                    >
                        {isLoading ? (
                            <span className='flex items-center justify-center gap-2'>
                                <span className='spinner' />
                                Signing in...
                            </span>
                        ) : (
                            <span className='flex items-center justify-center gap-2'>
                                <FiLogIn className='w-5 h-5' />
                                Sign In
                            </span>
                        )}
                    </button>
                </form>

                <p className='text-center text-sm mt-6' style={{ color: 'var(--color-text-secondary)' }}>
                    Don't have an account?{" "}
                    <Link to="/signup" className='font-medium underline transition-colors'
                        style={{ color: 'var(--color-primary)' }}>
                        Create one
                    </Link>
                </p>
            </div>
        </AuthLayout>
    )
}

export default Login