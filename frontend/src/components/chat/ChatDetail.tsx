import React from 'react';
import type { Chat } from '../../types/chat.types';

interface ChatDetailProps {
  item: Chat | null;
  isLoading?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

// ── IMPLEMENTATION PLACEHOLDER ──────────────────────────────────────────
// Display a detailed view of a single Chat with all fields,
// edit and delete action buttons, and loading/empty states.
// Use Tailwind CSS for styling.
//
// Entity fields to display:


//   - id: uuid

//   - type: varchar

//   - name: varchar

//   - created_at: timestamp


// ────────────────────────────────────────────────────────────────────────

// TODO: implementation