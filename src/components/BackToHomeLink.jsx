/*
PROGRAM NAME: BackToHomeLink.jsx
DESCRIPTION: Reusable Back button navigating to the previous route or Home.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 14, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/14/2026        Created reusable Back to Home link              RMP         
  12/14/2026      Updated Back pill to navigate history             RMP         
================================================================================
*/
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BackToHomeLink = ({ className = '' }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.state?.idx > 0) {
      navigate(-1);
      return;
    }
    navigate('/');
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className={`cta-neutral inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${className}`.trim()}
    >
      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Back</span>
    </button>
  );
};

export default BackToHomeLink;
