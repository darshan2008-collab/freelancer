import React from 'react';
import { Link as RouterLink } from 'react-router-dom';

export default function Link({ href, to, children, ...props }: any) {
  const destination = href || to || '/';
  
  // If external link or hash
  if (typeof destination === 'string' && (destination.startsWith('http') || destination.startsWith('#'))) {
    return (
      <a href={destination} {...props}>
        {children}
      </a>
    );
  }

  return (
    <RouterLink to={destination} {...props}>
      {children}
    </RouterLink>
  );
}
