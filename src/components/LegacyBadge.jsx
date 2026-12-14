/*
PROGRAM NAME: LegacyBadge.jsx
DESCRIPTION: ES6 Class Component displaying verified academic standing and campus.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
================================================================================
*/
import { Component } from 'react';

class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = {
      campus: 'Makati City',
      degree: 'Bachelor of Science in Information Technology',
    };
  }

  render() {
    const { campus, degree } = this.state;

    return (
      <p className="mt-1 text-xs text-[var(--ink-muted)]" title="Academic Standing">
        {degree} &middot; Asia Pacific College ({campus})
      </p>
    );
  }
}

export default LegacyBadge;
