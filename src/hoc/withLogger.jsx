/*
PROGRAM NAME: withLogger.jsx
DESCRIPTION: Higher-Order Component adding dev mount logging for wrapped cards.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
================================================================================
*/
import { useEffect } from 'react';

const withLogger = (WrappedComponent, componentName) => {
  const LoggedComponent = (props) => {
    useEffect(() => {
      if (import.meta.env.DEV) {
        console.debug(`[Portfolio Trace] Mounted: ${componentName}`);
      }
    }, []);

    return <WrappedComponent {...props} />;
  };

  LoggedComponent.displayName = `withLogger(${componentName})`;
  return LoggedComponent;
};

export default withLogger;
