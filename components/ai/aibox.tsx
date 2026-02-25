'use client';

import { useState, useRef } from 'react';

import { ArrowBigUp } from 'lucide-react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';

export default function AiBox() {
  const [inputValue, setInputValue] = useState('');
  const [answer, setAnswer] = useState('');
  const [sources, setSources] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = async () => {
    if (!inputValue) return;
    setIsLoading(true);

    const res = await fetch('/api/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: inputValue }),
    });
    const data = await res.json();

    setAnswer(data.answer);
    setSources(data.sources || []);
    setIsLoading(false);
  };

  return (
    <div className='p-8 max-w-5xl w-full mx-auto flex flex-col gap-4'>
      <div className='flex flex-col  w-full border rounded-lg p-4 bg-card gap-2'>
        <Textarea
          ref={inputRef}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder='Ask a business question'
          className='min-h-[80px]'
        />
        <Button
          onClick={handleSend}
          disabled={!inputValue || isLoading}
          className='self-end'
        >
          <ArrowBigUp className='mr-2 h-4 w-4' />
          {isLoading ? 'Loading...' : 'Send'}
        </Button>
      </div>

      {answer && (
        <div className='p-4 border rounded-lg bg-muted/50'>
          <h4 className='font-bold mb-2'>AI Answer:</h4>
          <p>{answer}</p>
          {sources.length > 0 && (
            <div className='mt-2 text-sm text-muted-foreground'>
              <strong>Sources:</strong> {sources.map((s) => s.question).join(', ')}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
