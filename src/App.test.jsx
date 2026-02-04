import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App', () => {
  test('renders the header title', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /personal project showcase app/i })
    ).toBeInTheDocument();
  });

  test('renders the initial list of projects', () => {
    render(<App />);

    expect(screen.getByText(/movie explorer app/i)).toBeInTheDocument();
    expect(screen.getByText(/personal portfolio website/i)).toBeInTheDocument();
  });

  test('filters projects based on search term', () => {
    render(<App />);

    const searchInput = screen.getByPlaceholderText(/search projects/i);

    // Narrow down to the movie project
    fireEvent.change(searchInput, { target: { value: 'movie' } });

    expect(screen.getByText(/movie explorer app/i)).toBeInTheDocument();
    expect(
      screen.queryByText(/personal portfolio website/i)
    ).not.toBeInTheDocument();
  });

  test('can add a new project via the form', () => {
    render(<App />);

    const titleInput = screen.getByLabelText(/title/i);
    const descriptionInput = screen.getByLabelText(/description/i);
    const addButton = screen.getByRole('button', { name: /add/i });

    fireEvent.change(titleInput, { target: { value: 'New Cool Project' } });
    fireEvent.change(descriptionInput, {
      target: { value: 'This is a brand new project.' },
    });
    fireEvent.click(addButton);

    expect(
      screen.getByText(/new cool project/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/this is a brand new project\./i)
    ).toBeInTheDocument();
  });
});

