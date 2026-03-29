import ChatInterface from '../../components/ChatInterface';

export default function MentorPage() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', position: 'relative', overflow: 'hidden' }}>
      {/* Background decorations matching home */}
      <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '40%', height: '40%', borderRadius: '50%', background: 'var(--accent-secondary)', opacity: 0.1, filter: 'blur(120px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '40%', height: '40%', borderRadius: '50%', background: 'var(--accent-primary)', opacity: 0.1, filter: 'blur(120px)', pointerEvents: 'none' }} />
      
      <div style={{ textAlign: 'center', marginBottom: '2rem', zIndex: 10 }}>
        <h1 className="gradient-text" style={{ fontSize: '3.5rem', marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>AI Money Mentor</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>Your personal agent for achieving financial independence.</p>
      </div>

      <ChatInterface />
    </main>
  );
}
