import React, { useContext, useState } from 'react'
import AuthLayout from '../../components/layouts/AuthLayout';
import ProfilePhotoSelector from '../../components/Inputs/ProfilePhotoSelector';
import Input from '../../components/Inputs/Input';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { UserContext } from '../../context/UserContext';
import uploadImage from '../../utils/uploadImage';
import { validateEmail } from '../../utils/helper';
import { FiMail, FiLock, FiUser, FiUserPlus, FiAlertCircle } from 'react-icons/fi';

const SignUp = () => {

    const [profilePic, setProfilePic] = useState(null);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [adminInviteToken, setAdminInviteToken] = useState('');

    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const { updateUser } = useContext(UserContext);
    const navigate = useNavigate()

    // Handle SignUp Form Submit
    const handleSignUp = async (e) => {
        e.preventDefault();

        let profileImageUrl = '';

        if (!fullName) {
            setError('Please enter a full name.');
            return;
        }

        if (!validateEmail(email)) {
            setError('Please enter a valid email address.');
            return;
        }

        if (!password) {
            setError('Please enter the password');
            return;
        }

        if (password.length < 8) {
            setError('Password must be at least 8 characters.');
            return;
        }

        setError('');
        setIsLoading(true);

        //SignUp API Call
        try {


            if (profilePic) {
                const imgUploadRes = await uploadImage(profilePic);
                profileImageUrl = imgUploadRes.imageUrl || "";
            };

            const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
                name: fullName,
                email,
                password,
                profileImageUrl,
                adminInviteToken
            })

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
                        Create an Account
                    </h3>
                    <p className='text-base' style={{ color: 'var(--color-text-secondary)' }}>
                        Join us today by entering your details below
                    </p>
                </div>

                <form onSubmit={handleSignUp} className='space-y-4'>
                    <ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <Input
                            value={fullName}
                            onChange={({ target }) => setFullName(target.value)}
                            label='Full Name'
                            placeholder='John Doe'
                            type='text'
                            leftIcon={<FiUser className='w-5 h-5' />}
                        />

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
                            placeholder='Min 8 characters'
                            type='password'
                            leftIcon={<FiLock className='w-5 h-5' />}
                        />

                        <Input
                            value={adminInviteToken}
                            onChange={({ target }) => setAdminInviteToken(target.value)}
                            label='Admin Invite Token (Optional)'
                            placeholder='6 digit code'
                            type='text'
                            leftIcon={<FiUserPlus className='w-5 h-5' />}
                        />
                    </div>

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
                                Creating account...
                            </span>
                        ) : (
                            <span className='flex items-center justify-center gap-2'>
                                <FiUserPlus className='w-5 h-5' />
                                Create Account
                            </span>
                        )}
                    </button>
                </form>

                <p className='text-center text-sm mt-6' style={{ color: 'var(--color-text-secondary)' }}>
                    Already have an account?{" "}
                    <Link to="/login" className='font-medium underline transition-colors'
                        style={{ color: 'var(--color-primary)' }}>
                        Sign in
                    </Link>
                </p>
            </div>
        </AuthLayout>
    )
}

export default SignUp