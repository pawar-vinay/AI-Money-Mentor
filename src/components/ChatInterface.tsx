"use client";

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import React, { useState, useEffect, useRef } from 'react';

export default function ChatInterface() {
  const { messages, sendMessage, status, error, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  });
  const isLoading = status === 'submitted' || status === 'streaming';
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput('');
  };

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '70vh', minHeight: '500px', width: '100%', maxWidth: '900px', margin: '0 auto', padding: '24px', position: 'relative', zIndex: 10 }}>
      {/* Header Layout */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: '8px' }}>
        <h1 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '12px', margin: 0 }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.2rem' }}>✦</div>
          AI Money Mentor
        </h1>
        <button 
          onClick={() => {
            setMessages([]);
            window.location.reload();
          }} 
          style={{ background: 'rgba(239, 68, 68, 0.2)', border: '1px solid var(--error)', color: 'var(--text-primary)', padding: '6px 12px', borderRadius: '6px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Reset Chat
        </button>
      </div>

      {/* Messages Area */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '20px', paddingRight: '10px' }}>
        {messages.length === 0 && (
           <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '8%' }} className="animate-fade-in">
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤖</div>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '1.5rem' }}>Start Your Journey</h3>
            <p>Try asking: "I earn ₹15 Lakhs and invest ₹1.5L in ELSS. Should I choose Old or New tax regime?"</p>
          </div>
        )}
        
        {messages.map(m => {
          const isUser = m.role === 'user';
          return (
            <div key={m.id} style={{ display: 'flex', flexDirection: 'column', alignItems: isUser ? 'flex-end' : 'flex-start' }} className="animate-fade-in">
              <div style={{
                padding: '16px 20px',
                maxWidth: '85%',
                borderRadius: '20px',
                borderBottomRightRadius: isUser ? '4px' : '20px',
                borderBottomLeftRadius: isUser ? '20px' : '4px',
                background: isUser ? 'var(--accent-gradient)' : 'rgba(255,255,255,0.05)',
                border: isUser ? 'none' : '1px solid var(--border-glass)',
                color: 'var(--text-primary)',
                lineHeight: '1.6',
                boxShadow: isUser ? '0 4px 15px rgba(112,0,255,0.2)' : 'none',
              }}>
                {/* Parse the new structured parts array from AI SDK 5.0, falling back to legacy content */}
                <div style={{ whiteSpace: 'pre-wrap' }}>
                  {m.parts ? m.parts.filter((p: any) => p.type === 'text').map((p: any) => p.text).join('') : (m as any).content}
                </div>
                
                {/* Tool Invocations */}
                {m.parts?.filter((p: any) => p.type && p.type.startsWith('tool-')).map((tool: any) => {
                  if ('output' in tool && tool.output !== undefined) {
                    if (tool.type === 'tool-fire_planner' || tool.toolName === 'fire_planner') {
                      return (
                        <div key={tool.toolCallId} style={{ marginTop: '16px', padding: '16px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--success)', borderRadius: '12px', color: 'var(--success)' }}>
                          <div style={{ fontWeight: 'bold', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span>✅</span> Computed FIRE Roadmap
                          </div>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                            <div>
                              <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Target Corpus</div>
                              <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>₹{tool.output.targetCorpus?.toLocaleString('en-IN')}</div>
                            </div>
                          <div>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Required SIP</div>
                            <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>₹{tool.output.requiredMonthlySIP?.toLocaleString('en-IN')} <span style={{fontSize: '0.8rem', fontWeight: 'normal'}}>/mo</span></div>
                          </div>
                        </div>

                        {/* New Roadmap Features */}
                        {tool.output.roadmap && (
                          <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid rgba(16, 185, 129, 0.2)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div style={{ fontWeight: 'bold', color: 'var(--accent-primary)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Complete Financial Roadmap</div>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px' }}>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>🚨 Emergency Fund</div>
                                <div style={{ fontWeight: 'bold' }}>₹{tool.output.roadmap.emergencyFundTarget?.toLocaleString('en-IN')}</div>
                                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>6 Months Expenses</div>
                              </div>
                              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px' }}>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>⚖️ Asset Allocation</div>
                                <div style={{ fontWeight: 'bold' }}>{tool.output.roadmap.assetAllocation?.equity} Eq / {tool.output.roadmap.assetAllocation?.debt} Debt</div>
                                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Rule of 100 - Age</div>
                              </div>
                            </div>
                            
                            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px' }}>
                              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>🛡️ Recommended Insurance Coverage</div>
                              <div style={{ display: 'flex', gap: '16px', fontWeight: 'bold', fontSize: '0.9rem' }}>
                                <span>Term Life: ₹{(tool.output.roadmap.insuranceGap?.lifeCover / 10000000).toFixed(2)} Cr</span>
                                <span>Health: ₹{(tool.output.roadmap.insuranceGap?.healthCover / 100000).toFixed(0)} Lakhs</span>
                              </div>
                            </div>

                            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px' }}>
                              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>💡 Priority Tax Moves</div>
                              <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '0.85rem', color: 'var(--text-primary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                {tool.output.roadmap.taxSavingMoves?.map((move: string, idx: number) => (
                                  <li key={idx}>{move}</li>
                                ))}
                              </ul>
                            </div>

                          </div>
                        )}
                      </div>
                    );
                  } else if (tool.type === 'tool-tax_wizard' || tool.toolName === 'tax_wizard') {
                    return (
                      <div key={tool.toolCallId} style={{ marginTop: '16px', padding: '16px', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: '12px', width: '100%', maxWidth: '500px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px', gap: '8px' }}>
                          <span style={{ background: 'var(--accent-primary)', color: 'white', padding: '2px 6px', borderRadius: '4px', fontSize: '0.8rem' }}>✓</span>
                          <span style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>Tax Wizard Analysis</span>
                        </div>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '16px' }}>
                          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px' }}>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Old Regime Tax</div>
                            <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: tool.output.recommendation?.bestRegime === 'OLD REGIME' ? 'var(--accent-primary)' : 'inherit' }}>₹{tool.output.totalTaxOld?.toLocaleString('en-IN')}</div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Taxable: ₹{tool.output.taxableOld?.toLocaleString('en-IN')}</div>
                          </div>
                          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px' }}>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>New Regime Tax</div>
                            <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: tool.output.recommendation?.bestRegime === 'NEW REGIME' ? 'var(--accent-primary)' : 'inherit' }}>₹{tool.output.totalTaxNew?.toLocaleString('en-IN')}</div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Taxable: ₹{tool.output.taxableNew?.toLocaleString('en-IN')}</div>
                          </div>
                        </div>

                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px', borderLeft: '4px solid var(--accent-primary)' }}>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>🏆 Mathematical Winner</div>
                          <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--accent-primary)', marginBottom: '4px' }}>{tool.output.recommendation?.bestRegime}</div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{tool.output.recommendation?.actionableAdvice}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>Total Savings: ₹{tool.output.recommendation?.taxSaved?.toLocaleString('en-IN')}</div>
                        </div>
                      </div>
                    );
                  } else if (tool.type === 'tool-health_score_tool' || tool.toolName === 'health_score_tool') {
                    return (
                      <div key={tool.toolCallId} style={{ marginTop: '16px', padding: '20px', background: 'rgba(236, 72, 153, 0.1)', border: '1px solid rgba(236, 72, 153, 0.3)', borderRadius: '12px', width: '100%', maxWidth: '600px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px', gap: '12px' }}>
                          <div style={{ background: 'var(--accent-secondary)', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 'bold', color: 'white', border: '2px solid rgba(255,255,255,0.2)' }}>
                            {tool.output.overallScore}
                          </div>
                          <div>
                            <div style={{ fontWeight: 'bold', color: 'var(--text-primary)', fontSize: '1.1rem' }}>Money Health Score</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{tool.output.summary}</div>
                          </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                          {tool.output.metrics?.map((metric: any, idx: number) => (
                            <div key={idx} style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{metric.label}</span>
                                <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: metric.score >= 80 ? 'var(--success)' : metric.score >= 50 ? 'orange' : 'var(--error)' }}>{metric.score}/100</span>
                              </div>
                              <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden', marginBottom: '4px' }}>
                                <div style={{ height: '100%', width: `${metric.score}%`, background: metric.score >= 80 ? 'var(--success)' : metric.score >= 50 ? 'orange' : 'var(--error)' }} />
                              </div>
                              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Target: {metric.target}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }
                  
                  // Silent fallback if output exists but type is entirely unknown
                  return null;
                  
                } else {
                  // Tool is still streaming / loading
                  return (
                    <div key={tool.toolCallId} style={{ marginTop: '16px', padding: '12px', background: 'rgba(0, 240, 255, 0.1)', border: '1px solid rgba(0,240,255,0.3)', borderRadius: '12px', color: 'var(--accent-primary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ animation: 'pulse 1.5s infinite' }}>⚡</span> Running Advanced Mathematical Models...
                    </div>
                  );
                }
              })}
              </div>
            </div>
          );
        })}
        {isLoading && status !== 'streaming' && (
           <div style={{ alignSelf: 'flex-start', color: 'var(--text-muted)', fontStyle: 'italic', padding: '10px' }} className="animate-fade-in">
             Analyzing your finances...
           </div>
        )}
        
        {error && (
          <div style={{ alignSelf: 'center', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--error)', padding: '12px 16px', borderRadius: '12px', color: 'var(--error)', marginTop: '20px' }}>
            <strong>Connection Error:</strong> Could not reach the AI agent. ({error.message || 'Unknown stream error'})
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      {/* SEBI Disclaimer for Hackathon Compliance */}
      <div style={{ textAlign: 'center', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', margin: '16px 24px 0 24px' }}>
        Disclaimer: The AI Money Mentor provides mathematical guidance and automated planning based on user inputs. It is not licensed financial advisory. Please consult a SEBI registered investment advisor before executing trades, shifting portfolios, or filing taxes.
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '12px', position: 'relative' }}>
        <input
          value={input}
          onChange={handleInputChange}
          placeholder="Ask your mentor anything..."
          disabled={isLoading}
          style={{
            flex: 1,
            padding: '16px 24px',
            borderRadius: '9999px',
            border: '1px solid var(--border-glass)',
            background: 'var(--bg-secondary)',
            color: 'var(--text-primary)',
            fontSize: '1rem',
            outline: 'none',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5)'
          }}
        />
        <button 
          type="submit" 
          disabled={isLoading || !input.trim()} 
          className="btn-primary"
          style={{ padding: '0 32px', opacity: (isLoading || !input.trim()) ? 0.5 : 1, width: '120px' }}
        >
          {isLoading ? '...' : 'Send'}
        </button>
      </form>
    </div>
  );
}
