import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ForumBox from './ForumBox';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext'; // Assuming AuthContext is used
import axios from 'axios'; // Import axios for mocking

// Mock react-router-dom's useNavigate
const mockedUseNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockedUseNavigate,
  };
});

vi.mock('axios'); // Mock axios

describe('ForumBox Component', () => {
  const renderWithProviders = (ui) => {
    return render(
      <BrowserRouter>
        <AuthProvider> {/* You might need to mock the context value if it makes API calls */}
          {ui}
        </AuthProvider>
      </BrowserRouter>
    );
  };

  it('renders the forum box with initial elements and loads threads', async () => {
    // Mock the GET request for fetching threads
    const mockThreads = [
      { _id: '1', title: 'First Thread', body: 'Content of first thread', author: 'User1', createdAt: new Date().toISOString(), comments: [] },
      { _id: '2', title: 'Second Thread', body: 'Content of second thread', author: 'User2', createdAt: new Date().toISOString(), comments: [] },
    ];
    axios.get.mockResolvedValue({ data: mockThreads });

    renderWithProviders(<ForumBox />);

    // Check for elements from the "Create New Thread" form
    expect(screen.getByPlaceholderText('Title')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Share your cosmic thoughts...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Post Thread/i })).toBeInTheDocument();

    // Wait for threads to be loaded and displayed
    const firstThread = await screen.findByText('First Thread');
    const secondThread = await screen.findByText('Second Thread');
    expect(firstThread).toBeInTheDocument();
    expect(secondThread).toBeInTheDocument();
  });
});
