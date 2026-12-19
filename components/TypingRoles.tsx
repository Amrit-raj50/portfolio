'use client';

import React, { useEffect, useState } from 'react';

const ROLES = [
  'MERN Stack Developer',
  'React Native Builder',
  'JavaScript Game Builder',
  'Open Source Contributor',
];

export default function TypingRoles() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let delay = deleting ? 38 : 72;
    if (!deleting && text === current) delay = 1700;
    if (deleting && text === '') delay = 350;

    const timer = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % ROLES.length);
      } else {
        setText(current.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex]);

  return (
    <span aria-label={ROLES.join(', ')}>
      <span aria-hidden="true" className="font-mono text-[#7aa2f7]">
        {text}
        <span className="typing-caret" />
      </span>
    </span>
  );
}
