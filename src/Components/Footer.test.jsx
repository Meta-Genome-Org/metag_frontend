import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Footer from './Footer';

describe('Footer', () => {
  it('renders the partner logos and copyright line', () => {
    render(<Footer />);

    expect(screen.getByAltText('Royce Institute')).toBeInTheDocument();
    expect(screen.getByAltText('UKMMN')).toBeInTheDocument();
    expect(screen.getByText(/meta-genome\.org/)).toBeInTheDocument();
  });
});
