import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import HoroscopeBox from './HoroscopeBox';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';

// Mock react-router-dom's useNavigate and useParams
const mockedUseNavigate = vi.fn();
// Provide a default mock for useParams, can be overridden in tests
const mockedUseParams = vi.fn(() => ({ userId: 'testuser@example.com' })); 

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockedUseNavigate,
    useParams: () => mockedUseParams(),
  };
});

// Mock global fetch used by HoroscopeBox
global.fetch = vi.fn();

describe('HoroscopeBox Component', () => {
  const renderWithProviders = (ui, authContextValue = { user: { email: 'testuser@example.com' }, token: 'fake-token' }) => {
    return render(
      <BrowserRouter>
        <AuthProvider value={authContextValue}>
          {ui}
        </AuthProvider>
      </BrowserRouter>
    );
  };

  beforeEach(() => {
    vi.clearAllMocks(); // Clear all mocks before each test
    // Default mock for fetch, specific tests can override this
    global.fetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ 
        zodiacSign: 'Aries', 
        overall: ['Great day!'], 
        mood: ['Happy'],
        luckyNumber: '7',
        luckyColor: 'Red',
        luckyFood: 'Apples',
        doThings: ['Be active'],
        dontThings: ['Worry'],
        scores: { love: 80, wealth: 70, career: 90, health: 85 }
      }),
    });
    // Reset params to default for each test, or set specific ones if needed
    mockedUseParams.mockReturnValue({ userId: 'testuser@example.com' });
  });

  it('renders the horoscope box and fetches data successfully', async () => {
    renderWithProviders(<HoroscopeBox userId="testuser@example.com" type="daily" />);
    
    // Wait for loading to finish and data to be displayed
    // Check for the title which includes the type and zodiac sign
    await waitFor(() => {
      expect(screen.getByText(/DAILY HOROSCOPE • ARIES/i)).toBeInTheDocument();
    });

    // Check for other elements that appear after data fetching
    expect(screen.getByText(/Great day!/i)).toBeInTheDocument();
    expect(screen.getByText(/Happy/i)).toBeInTheDocument(); // Mood
    expect(screen.getByText(/Lucky Number/i)).toBeInTheDocument();
    // More specific selector for the lucky number to avoid conflict with scores
    const luckyNumberElement = screen.getByText(/^7$/, { selector: 'p' });
    expect(luckyNumberElement).toBeInTheDocument();

    // Verify fetch was called correctly
    // The component uses `email` from props or context, ensure it matches
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining(`/api/horoscope/details?email=${encodeURIComponent('testuser@example.com')}`),
      expect.any(Object)
    );
  });

  it('shows loading state initially', () => {
    // Prevent fetch from resolving immediately to check loading state
    global.fetch.mockImplementation(() => new Promise(() => {})); 
    renderWithProviders(<HoroscopeBox userId="testuser@example.com" type="daily" />);
    expect(document.querySelector('.horoscope-box.loading')).toBeInTheDocument();
  });

  it('shows error message if user email is not available', async () => {
    // Pass null for user in AuthProvider and no userId prop
    renderWithProviders(<HoroscopeBox userId={null} />, { user: null, token: null });
    await waitFor(() => {
        expect(screen.getByText(/Login Required/i)).toBeInTheDocument();
    });
  });

  it('shows error message if fetching horoscope fails', async () => {
    global.fetch.mockRejectedValue(new Error('Failed to fetch horoscope'));
    renderWithProviders(<HoroscopeBox userId="testuser@example.com" type="daily" />);
    await waitFor(() => {
      expect(screen.getByText(/Error Reading the Stars/i)).toBeInTheDocument();
      expect(screen.getByText(/Failed to fetch horoscope/i)).toBeInTheDocument();
    });
  });

});
