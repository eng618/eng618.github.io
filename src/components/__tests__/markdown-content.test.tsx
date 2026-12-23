import { render } from '@testing-library/react';
import { marked } from 'marked';
import { expect, test, vi } from 'vitest';

import { MarkdownContent } from '@/components/markdown-content';

test('renders the original text without interpreting HTML when Markdown parsing fails', () => {
  const parse = vi.spyOn(marked, 'parse').mockImplementation(() => {
    throw new Error('Parsing failed');
  });
  try {
    const content = '<strong>unparsed text</strong>';
    const { container } = render(<MarkdownContent content={content} />);
    expect(container.textContent).toBe(content);
    expect(container.querySelector('strong')).toBeNull();
  } finally {
    parse.mockRestore();
  }
});
