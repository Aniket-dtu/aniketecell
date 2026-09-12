'use client'
import { useEffect } from 'react';

const Page = () => {
  useEffect(() => {
    window.location.href = "https://forms.gle/UMC7CUt9ZQEYSRRX9";
  }, []);

  return (
    <div>
      Redirecting to the form...
    </div>
  );
};

export default Page;
