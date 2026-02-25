import AiBox from '@/components/ai/aibox';

export default function Home() {
  return (
    <div className='flex flex-col  w-full min-h-screen items-left justify-center bg-zinc-50 font-sans dark:bg-black'>
      <div className='max-w-5xl w-full mx-auto space-y-5  px-10'>
        <h2 className='text-lg font-bold'>KR8V IQ</h2>
        <p>
          A fast, private, local-first semantic search Q&A app for your agency knowledge
          base.
        </p>
      </div>
      <AiBox />
    </div>
  );
}
