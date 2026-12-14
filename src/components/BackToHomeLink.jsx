/*
PROGRAM NAME: BackToHomeLink.jsx
DESCRIPTION: Reusable Back to Home pill link rendered across secondary routes.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 14, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/14/2026                     INITIAL                            RMP         
================================================================================
*/
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const BackToHomeLink = ({ className = '' }) => (
  <Link
    to="/"
    className={`cta-neutral inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold no-underline ${className}`.trim()}
  >
    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
    <span>Back to Home</span>
  </Link>
);

export default BackToHomeLink;
