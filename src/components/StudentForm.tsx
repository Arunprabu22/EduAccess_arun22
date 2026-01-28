import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import LoadingSpinner from './LoadingSpinner';

const schema = yup.object({
  name: yup.string().min(2, 'Name must be at least 2 characters').required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().when('$isEditing', {
    is: false,
    then: (schema) => schema.min(6, 'Password must be at least 6 characters').required('Password is required'),
    otherwise: (schema) => schema.notRequired(),
  }),
  course: yup.string().required('Course is required'),
  isEmailVerified: yup.boolean(),
});

type FormData = yup.InferType<typeof schema>;

interface StudentFormProps {
  student?: any;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

const StudentForm: React.FC<StudentFormProps> = ({ student, onSubmit, onCancel }) => {
  const isEditing = !!student;
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    context: { isEditing },
    defaultValues: {
      name: student?.name || '',
      email: student?.email || '',
      course: student?.course || 'MERN Bootcamp',
      isEmailVerified: student?.isEmailVerified || false,
    },
  });

  const courseOptions = [
    'MERN Bootcamp',
    'Full Stack Development',
    'React Development',
    'Node.js Backend',
    'JavaScript Fundamentals',
    'Web Development',
    'Software Engineering',
    'Computer Science',
  ];

  const handleFormSubmit = (data: FormData) => {
    const submitData = isEditing 
      ? { name: data.name, email: data.email, course: data.course, isEmailVerified: data.isEmailVerified }
      : data;
    onSubmit(submitData);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Full Name
        </label>
        <input
          {...register('name')}
          type="text"
          className="input-field"
          placeholder="Enter full name"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Email Address
        </label>
        <input
          {...register('email')}
          type="email"
          className="input-field"
          placeholder="Enter email address"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
        )}
      </div>

      {!isEditing && (
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Password
          </label>
          <input
            {...register('password')}
            type="password"
            className="input-field"
            placeholder="Enter password"
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-400">{errors.password.message}</p>
          )}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Course Track
        </label>
        <div className="relative">
          <select
            {...register('course')}
            className="input-field appearance-none cursor-pointer"
          >
            {courseOptions.map((course) => (
              <option key={course} value={course} className="bg-slate-800 text-white">
                {course}
              </option>
            ))}
          </select>
        </div>
        {errors.course && (
          <p className="mt-1 text-sm text-red-400">{errors.course.message}</p>
        )}
      </div>
      
      <div className="flex items-center space-x-3 bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
          <input
            {...register('isEmailVerified')}
            type="checkbox"
            id="isEmailVerified"
            className="w-5 h-5 rounded border-slate-600 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-slate-900 bg-slate-700"
          />
          <label htmlFor="isEmailVerified" className="text-sm font-medium text-slate-200 cursor-pointer select-none">
            Manually Verify Student (Bypass Email Verification)
          </label>
      </div>

      <div className="flex justify-end space-x-3 pt-6 border-t border-slate-700/50">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-slate-600 rounded-xl text-slate-300 hover:bg-slate-800 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <LoadingSpinner size="sm" />
          ) : (
            <span>{isEditing ? 'Update Student' : 'Create Student'}</span>
          )}
        </button>
      </div>
    </form>
  );
};

export default StudentForm;