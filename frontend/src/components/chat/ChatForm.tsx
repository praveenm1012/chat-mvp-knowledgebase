import React, { useState } from 'react';
import type { CreateChatDto } from '../../types/chat.types';

interface ChatFormProps {
  onSubmit: (data: CreateChatDto) => Promise<void>;
  initialData?: Partial<CreateChatDto>;
  isLoading?: boolean;
}

// ── IMPLEMENTATION PLACEHOLDER ──────────────────────────────────────────
// Implement a controlled form with validation for creating/editing
// a Chat. Use Tailwind CSS for styling.
// Handle form submission, loading state, and validation errors.
//
// Entity fields:


//   - id: uuid (unique)

//   - type: varchar

//   - name: varchar (optional)

//   - created_at: timestamp


// ────────────────────────────────────────────────────────────────────────

// TODO: implementation