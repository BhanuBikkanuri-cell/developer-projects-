import React, { useEffect, useRef, useCallback } from 'react';
import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';
import { QuillBinding } from 'y-quill';
import Quill from 'quill';

interface CollaborativeEditorProps {
  roomId: string;
  userName: string;
}

export const CollaborativeEditor: React.FC<CollaborativeEditorProps> = ({
  roomId,
  userName,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const quillRef = useRef<Quill | null>(null);
  const bindingRef = useRef<QuillBinding | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize Yjs document
    const ydoc = new Y.Doc();

    // Create WebSocket provider
    const provider = new WebsocketProvider(
      `${window.location.protocol === 'https:' ? 'wss' : 'ws'}://${window.location.host}`,
      roomId,
      ydoc
    );

    provider.on('status', (event: { status: string }) => {
      console.log(`Connection status: ${event.status}`);
    });

    // Initialize Quill editor
    quillRef.current = new Quill(containerRef.current, {
      theme: 'snow',
      modules: {
        toolbar: [
          ['bold', 'italic', 'underline'],
          [{ list: 'ordered' }, { list: 'bullet' }],
        ],
      },
    });

    // Get shared text from Yjs
    const yText = ydoc.getText('shared-text');

    // Bind Quill to Yjs
    bindingRef.current = new QuillBinding(yText, quillRef.current, new Set([provider.awareness]), {
      bold: true,
      italic: true,
      underline: true,
    });

    // Update awareness with user info
    provider.awareness.setLocalState({
      user: { name: userName, color: `hsl(${Math.random() * 360}, 100%, 50%)` },
    });

    return () => {
      provider.disconnect();
      ydoc.destroy();
    };
  }, [roomId, userName]);

  return (
    <div className="w-full h-screen flex flex-col">
      <div className="bg-gray-800 text-white p-4">
        <h1 className="text-2xl font-bold">Collaborative Editor</h1>
        <p className="text-sm">Room: {roomId}</p>
      </div>
      <div ref={containerRef} className="flex-1 overflow-auto border border-gray-300" />
    </div>
  );
};

export default CollaborativeEditor;
