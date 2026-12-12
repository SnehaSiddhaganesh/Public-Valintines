import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import MusicPlayer from './MusicPlayer';

describe('MusicPlayer', () => {
  beforeEach(() => {
    Object.defineProperty(HTMLMediaElement.prototype, 'play', {
      configurable: true,
      value: vi.fn(function (this: HTMLMediaElement) {
        this.dispatchEvent(new Event('play'));
        return Promise.resolve();
      }),
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows a start-song control for the bundled track', () => {
    const { container } = render(<MusicPlayer />);

    expect(screen.getByRole('button', { name: 'Start song' })).toBeVisible();
    expect(container.querySelector('audio')).toHaveAttribute(
      'src',
      '/Tere%20Liye%20-%20Shreya%20Ghoshal%20_%20Atif%20Aslam.mp3',
    );
  });

  it('plays the bundled track when Start Song is clicked', async () => {
    render(<MusicPlayer />);

    fireEvent.click(screen.getByRole('button', { name: 'Start song' }));

    await waitFor(() => {
      expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
      expect(screen.getByRole('button', { name: 'Pause song' })).toHaveAttribute(
        'aria-pressed',
        'true',
      );
    });
  });
});
