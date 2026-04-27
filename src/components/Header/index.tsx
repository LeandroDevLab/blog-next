'use client';
import clsx from 'clsx';

export function Header() {
  console.log('Rendering Header');
  return (
    <h1
      className={clsx(
        'text-3xl',
        'font-bold',
        'underline',
        'text-red-500',
        'dark:text-blue-500',
      )}
      onClick={() => alert('Hello, World!')}
    >
      Home Page
    </h1>
  );
}
