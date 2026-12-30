// @vitest-environment jsdom
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { expect, it, vi } from 'vitest';

import { saveBlob } from '../api/download';
import { AnswerCard } from './AnswerCard';

vi.mock('../api/download', () => ({ saveBlob: vi.fn() }));

it('downloads the full answer even when the table preview stops at 50 rows', async () => {
  const rows = Array.from({ length: 51 }, (_, i) => [i + 1]);
  const result = { columns: [{ name: 'id', dtype: 'number' }], rows };
  const container = document.createElement('div');
  const root = createRoot(container);
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} unobserve() {} });
  try {
    flushSync(() => root.render(
      <AnswerCard turn={{ question: 'List IDs', result }} datasetId="test" conversationId={null} onRun={vi.fn()} />
    ));
    const button = Array.from(container.querySelectorAll('button')).find((b) => b.textContent?.includes('Download CSV'));
    expect(container.querySelectorAll('tbody tr')).toHaveLength(50);
    expect(button).toBeDefined();
    button!.click();
    expect(saveBlob).toHaveBeenCalledOnce();
    const [blob, name] = vi.mocked(saveBlob).mock.calls[0];
    expect(name).toBe('answer-1.csv');
    expect(await blob.text()).toMatch(/50\r\n51\r\n$/);
  } finally {
    root.unmount();
    vi.unstubAllGlobals();
  }
});
