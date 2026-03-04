import React from 'react';
import type { Chat } from '../../types/chat.types';

interface ChatListProps {
  items: Chat[];
  onSelect?: (item: Chat) => void;
  onDelete?: (id: number) => void;
  isLoading?: boolean;
}

// ── IMPLEMENTATION PLACEHOLDER ──────────────────────────────────────────
// Render a responsive table/list of Chat items with
// loading state, empty state, and action buttons (view, edit, delete).
// Use Tailwind CSS for styling.
//
// Entity fields to display:


//   - id: uuid

//   - type: varchar

//   - name: varchar

//   - created_at: timestamp


// ────────────────────────────────────────────────────────────────────────

// TODO: implementation