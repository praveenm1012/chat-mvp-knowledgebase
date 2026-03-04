import React from 'react';
import type { Message } from '../../types/chat.types';

interface MessageListProps {
  items: Message[];
  onSelect?: (item: Message) => void;
  onDelete?: (id: number) => void;
  isLoading?: boolean;
}

// ── IMPLEMENTATION PLACEHOLDER ──────────────────────────────────────────
// Render a responsive table/list of Message items with
// loading state, empty state, and action buttons (view, edit, delete).
// Use Tailwind CSS for styling.
//
// Entity fields to display:


//   - id: uuid

//   - chat_id: uuid

//   - sender_id: uuid

//   - content: text

//   - created_at: timestamp


// ────────────────────────────────────────────────────────────────────────

// TODO: implementation