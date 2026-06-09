import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  getAllSupportMessages, 
  getPendingSupportMessages, 
  getResolvedSupportMessages, 
  replyToSupport 
} from '../../State/Admin/Action';
import './styles.css';
import { MessageCircle } from 'lucide-react';

const SupportManagement = () => {
  const dispatch = useDispatch();
  
  // Extracting targeted lists directly from your admin reducer
  const { supportMessages, pendingMessages, resolvedMessages, loading } = useSelector((state) => state.admin);
  
  const [activeFilter, setActiveFilter] = useState('ALL'); // 'ALL' | 'PENDING' | 'RESOLVED'
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [reply, setReply] = useState('');

  // Sync initial fetching with current active filter tab
  useEffect(() => {
    if (activeFilter === 'ALL') dispatch(getAllSupportMessages());
    if (activeFilter === 'PENDING') dispatch(getPendingSupportMessages());
    if (activeFilter === 'RESOLVED') dispatch(getResolvedSupportMessages());
  }, [dispatch, activeFilter]);

  // Determine active array subset to paint to UI list
  const getActiveList = () => {
    if (activeFilter === 'PENDING') return pendingMessages;
    if (activeFilter === 'RESOLVED') return resolvedMessages;
    return supportMessages;
  };

  const currentTickets = getActiveList();

  const handleReplySubmit = (e) => {
    e.preventDefault();
    if (!reply.trim() || !selectedTicket) return;

    dispatch(replyToSupport(selectedTicket.id, reply)).then((res) => {
      if (res?.success) {
        setReply('');
        alert("Official response dispatched successfully!");
        // Auto-refresh the conversation frame object state locally
        setSelectedTicket(prev => ({
          ...prev,
          adminReply: reply,
          replied: true
        }));
      }
    });
  };

  return (
    <div className="support-workspace">
      <div className="workspace-header">
        <h2 className="section-title">Support Command Desk</h2>
        
        {/* Dynamic Filter Navigation Bar */}
        <div className="filter-tab-bar">
          <button 
            className={`filter-tab ${activeFilter === 'ALL' ? 'tab-active' : ''}`}
            onClick={() => { setActiveFilter('ALL'); setSelectedTicket(null); }}
          >
            All Tickets ({supportMessages?.length || 0})
          </button>
          <button 
            className={`filter-tab ${activeFilter === 'PENDING' ? 'tab-active' : ''}`}
            onClick={() => { setActiveFilter('PENDING'); setSelectedTicket(null); }}
          >
            Unresolved ({pendingMessages?.length || 0})
          </button>
          <button 
            className={`filter-tab ${activeFilter === 'RESOLVED' ? 'tab-active' : ''}`}
            onClick={() => { setActiveFilter('RESOLVED'); setSelectedTicket(null); }}
          >
            Resolved ({resolvedMessages?.length || 0})
          </button>
        </div>
      </div>

      {loading && !currentTickets?.length ? (
        <p className="loading-indicator">Retrieving system desk logs...</p>
      ) : (
        <div className="split-workspace-panel">
          
          {/* LEFT COLUMN: Interactive Ticket List Feed */}
          <div className="ticket-feed-column">
            {currentTickets?.length === 0 ? (
              <div className="empty-state-card">No records found matching filter criteria.</div>
            ) : (
              currentTickets?.map((ticket) => (
                <div 
                  key={ticket.id} 
                  className={`feed-item-card ${selectedTicket?.id === ticket.id ? 'feed-item-selected' : ''}`}
                  onClick={() => setSelectedTicket(ticket)}
                >
                  <div className="feed-item-meta">
                    <span className={`badge ${ticket.replied ? 'badge-closed' : 'badge-open'}`}>
                      {ticket.replied ? 'RESOLVED' : 'PENDING'}
                    </span>
                    <small>{ticket.createdAt ? ticket.createdAt.substring(0, 10) : 'Recent'}</small>
                  </div>
                  <h4 className="feed-item-subject">{ticket.subject}</h4>
                  <p className="feed-item-snippet">{ticket.message}</p>
                  <span className="feed-item-author">By: {ticket.name}</span>
                </div>
              ))
            )}
          </div>

          {/* RIGHT COLUMN: Thread Investigation & Reply Frame */}
          <div className="conversation-viewer-column">
            {selectedTicket ? (
              <div className="active-thread-container">
                <div className="thread-header">
                  <h3>{selectedTicket.subject}</h3>
                  <div className="client-identity-card">
                    <strong>Raised by:</strong> {selectedTicket.name} (<span className="text-link">{selectedTicket.email}</span>)
                  </div>
                </div>

                <div className="chat-bubble-stream">
                  {/* Incoming Client Query Message Bubble */}
                  <div className="chat-bubble client-bubble">
                    <div className="bubble-meta">User Inquiry</div>
                    <p>{selectedTicket.message}</p>
                  </div>

                  {/* Outgoing Admin History Response Bubble */}
                  {selectedTicket.adminReply && (
                    <div className="chat-bubble admin-bubble">
                      <div className="bubble-meta">System Resolution Dispatch</div>
                      <p>{selectedTicket.adminReply}</p>
                    </div>
                  )}
                </div>

                {/* Live Action Reply Component Field */}
                <form onSubmit={handleReplySubmit} className="workspace-reply-footer">
                  <textarea
                    rows="3"
                    placeholder={selectedTicket.replied ? "Append or update previous conversation response..." : "Draft official server resolution response..."}
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    required
                  />
                  <div className="action-row">
                    <button type="submit" className="btn-submit">
                      {selectedTicket.replied ? 'Re-dispatch Response' : 'Send Final Resolution'}
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="unselected-workspace-placeholder">
                <div className="placeholder-art"><MessageCircle/></div>
                <h3>No Ticket Chosen</h3>
                <p>Select an incoming support ticket from the feed column left to inspect database attributes and dispatch direct network replies.</p>
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
};

export default SupportManagement;