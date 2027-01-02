'use client';

import { Suspense, useState, useEffect, useRef } from 'react';
import { usePrivateChat } from '@/hooks/usePrivateChat';
import { privateChatStyle } from '@/lib/profile-style';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  createConversation,
  resolveProfileConversation,
  type ChatItem,
} from '@/lib/chat-conversations';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { PlatformButton } from '@/components/PlatformButton';
import { PlatformDialog } from '@/components/PlatformDialog';
import { AnchoredPopover } from '@/components/composer/AnchoredPopover';
import { EmojiGrid, ChatSkeleton } from './ChatControls';
import styles from './Messages.module.css';
import { createClient } from '@/lib/supabase/client';
import type { RealtimeChannel } from '@supabase/supabase-js';
import { insertAtCursor } from '@/lib/post-composer';
import { Sidebar } from '@/components/Sidebar';
import { AuthorAvatar } from '@/components/AuthorAvatar';
import { DmName } from '@/components/messages/DmIdentity';
import { ChatPrivacyDialog } from '@/components/messages/ChatPrivacyDialog';
import {
  ConversationOnlineIndicator,
  useConversationStatus,
} from '@/components/messages/ConversationStatus';
import { KlipyGifSearch } from '@/components/gif/KlipyGifSearch';
import { GifIcon } from '@/components/icons/GifIcon';
import { PostActionDialog } from '@/components/posts/PostActionDialog';
import { isKlipyMediaUrl } from '@/lib/klipy';
import { StateMessage } from '@/components/motion/EmptyState';
import { TypingIndicator } from '@/components/motion/TypingIndicator';
import {
  Search,
  Settings,
  Send,
  Plus,
  X,
  Smile,
  Image as ImageIcon,
  MoreHorizontal,
  Reply,
  Share2,
  Pencil,
  Copy,
  Info,
  Trash2,
  ArrowLeft,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { getCurrentUser } from '@/lib/client/current-user';
import { useLocalizedText } from '@/i18n/useLocalizedText';
const ease = [0.16, 1, 0.3, 1] as const;
function useDismissPopover(
  panel: React.RefObject<HTMLElement | null>,
  anchor: React.RefObject<HTMLElement | null>,
  onClose: () => void,
  active: boolean
) {
  useEffect(() => {
    if (!active) return;
    function dismiss(event: Event) {
      if (
        event.target instanceof Node &&
        !panel.current?.contains(event.target) &&
        !anchor.current?.contains(event.target)
      )
        onClose();
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [active, onClose, panel, anchor]);
}

const QUICK_REACTION_EMOJIS = ['❤️', '👍', '😂', '🔥', '🎉', '💡', '🚀', '👀'];

export interface MessageReactionItem {
  id?: string;
  message_id?: string;
  user_id: string;
  emoji: string;
  user?: {
    id: string;
    username: string;
  };
}

interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  created_at: string;
  image_url?: string | null;
  is_edited?: boolean;
  updated_at?: string | null;
  reactions?: MessageReactionItem[];
}

interface UserListItem {
  id: string;
  username: string;
  avatar_url: string | null;
  name?: string | null;
  avatar_config?: unknown;
}

export default function MessagesPage() {
  const { text } = useLocalizedText();
  return (
    <Suspense
      fallback={
        <main role="status" className="min-h-svh bg-dd-bg p-8 text-dd-text">
          {text('Carregando conversas…', 'Loading conversations…')}
        </main>
      }
    >
      <MessagesContent />
    </Suspense>
  );
}

function MessagesContent() {
  const { text, locale } = useLocalizedText();
  const reduced = useReducedMotion();
  // Only the next keyed mount can enter. History, edits and repeated deliveries stay still.
  const [arrivingId, setArrivingId] = useState<string | null>(null);
  const router = useRouter();
  const requestedUsername = useSearchParams().get('to')?.trim() || '';
  const [user, setUser] = useState<any>(null);
  const privateChat = usePrivateChat(user?.id);

  // Conversations & Messages states
  const [chats, setChats] = useState<ChatItem[]>([]);
  const [activeChat, setActiveChat] = useState<ChatItem | null>(null);
  const status = useConversationStatus(activeChat?.partnerId);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [gifOpen, setGifOpen] = useState(false);
  const gifButton = useRef<HTMLButtonElement>(null);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessageText, setNewMessageText] = useState('');
  const [messageImage, setMessageImage] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [loadingChats, setLoadingChats] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [historyCursor, setHistoryCursor] = useState<string | null>(null);
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [historyError, setHistoryError] = useState<string | null>(null);
  const historyRequestRef = useRef<AbortController | null>(null);
  const prependingHistoryRef = useRef(false);
  const historyContainerRef = useRef<HTMLDivElement | null>(null);
  const [isPartnerTyping, setIsPartnerTyping] = useState(false);

  // Search/Filter states
  const [chatSearchQuery, setChatSearchQuery] = useState('');

  // New conversation modal states
  const [newChatModalOpen, setNewChatModalOpen] = useState(false);
  const [allUsers, setAllUsers] = useState<UserListItem[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [usersSearchQuery, setUsersSearchQuery] = useState('');
  const [emojiPanelOpen, setEmojiPanelOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Edit / Delete states
  const [editingMessage, setEditingMessage] = useState<Message | null>(null);
  const [editContent, setEditContent] = useState('');
  const [deletingMessageId, setDeletingMessageId] = useState<string | null>(null);
  const [activeMenuMessageId, setActiveMenuMessageId] = useState<string | null>(null);
  const [activeReactionMessageId, setActiveReactionMessageId] = useState<string | null>(null);
  const [activeReactionPickerMessageId, setActiveReactionPickerMessageId] = useState<string | null>(
    null
  );
  const [replyingToMessage, setReplyingToMessage] = useState<Message | null>(null);
  const [forwardingMessage, setForwardingMessage] = useState<Message | null>(null);
  const [infoMessage, setInfoMessage] = useState<Message | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const messageInputRef = useRef<HTMLInputElement | null>(null);
  const emojiPickerRef = useRef<HTMLDivElement | null>(null);
  const messageMenuRef = useRef<HTMLDivElement | null>(null);
  const reactionBarRef = useRef<HTMLDivElement | null>(null);
  const reactionPickerRef = useRef<HTMLDivElement | null>(null);
  const typingChannelRef = useRef<RealtimeChannel | null>(null);
  const typingIdleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const partnerTypingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const reactionTrigger = useRef<HTMLButtonElement>(null);
  const emojiTrigger = useRef<HTMLButtonElement>(null);
  useDismissPopover(emojiPickerRef, emojiTrigger, () => setEmojiPanelOpen(false), emojiPanelOpen);
  useDismissPopover(
    messageMenuRef,
    menuTrigger,
    () => setActiveMenuMessageId(null),
    activeMenuMessageId !== null
  );
  useDismissPopover(
    reactionBarRef,
    reactionTrigger,
    () => setActiveReactionMessageId(null),
    activeReactionMessageId !== null
  );
  useDismissPopover(
    reactionPickerRef,
    reactionTrigger,
    () => setActiveReactionPickerMessageId(null),
    activeReactionPickerMessageId !== null
  );

  useEffect(() => {
    const updateSoundState = () => {
      setSoundEnabled(localStorage.getItem('stacklyst-sound') !== 'false');
    };

    updateSoundState();

    window.addEventListener('storage', updateSoundState);
    window.addEventListener('stacklyst-sound-changed', updateSoundState);

    return () => {
      window.removeEventListener('storage', updateSoundState);
      window.removeEventListener('stacklyst-sound-changed', updateSoundState);
    };
  }, []);

  const { playSound } = useSoundEffects(soundEnabled);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    const fetchPageData = async () => {
      try {
        const [userData, resChats] = await Promise.all([
          getCurrentUser<any>(),
          fetch('/api/messages/chats', { signal: controller.signal }),
        ]);

        if (!userData) {
          router.replace('/login');
          return;
        }

        const chatData = resChats.ok ? await resChats.json() : [];

        let requestedChat: ChatItem | null = null;
        if (requestedUsername) {
          try {
            requestedChat = await resolveProfileConversation(
              requestedUsername,
              userData.id,
              chatData,
              controller.signal
            );
          } catch {
            if (!active || controller.signal.aborted) return;
            setToastMessage(
              text(
                'Não foi possível abrir esta conversa. O perfil pode estar indisponível. Tente novamente.',
                'Could not open this conversation. The profile may be unavailable. Try again.'
              )
            );
          }
        }

        if (!active) return;
        setUser(userData);
        setChats(
          requestedChat &&
            !chatData.some((chat: ChatItem) => chat.partnerId === requestedChat.partnerId)
            ? [requestedChat, ...chatData]
            : chatData
        );
        if (requestedUsername) setActiveChat(requestedChat);
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        console.error('Error fetching messages page data:', err);
      } finally {
        if (active) setLoadingChats(false);
      }
    };

    fetchPageData();

    return () => {
      active = false;
      controller.abort();
    };
  }, [router, requestedUsername, text]);

  // Fetch message history for active chat
  useEffect(() => {
    setNewMessageText('');
    setMessageImage('');
    setGifOpen(false);
    setEmojiPanelOpen(false);
    setReplyingToMessage(null);
    setSending(false);
    setSendError('');
    setUploadingImage(false);
    if (!activeChat) return;
    const controller = new AbortController();
    historyRequestRef.current?.abort();
    historyRequestRef.current = controller;
    setMessages([]);
    setArrivingId(null);
    setActiveMenuMessageId(null);
    setActiveReactionMessageId(null);
    setActiveReactionPickerMessageId(null);
    setHistoryCursor(null);
    setHistoryError(null);
    setLoadingOlder(false);

    const fetchMessages = async () => {
      setLoadingMessages(true);
      try {
        const res = await fetch(`/api/messages?receiver_id=${activeChat.partnerId}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = await res.json();
          if (!controller.signal.aborted) {
            setMessages(data);
            setHistoryCursor(res.headers.get('X-Next-Cursor') || null);
          }
        } else throw new Error('Não foi possível carregar o histórico.');
      } catch (err) {
        if (!controller.signal.aborted)
          setHistoryError(err instanceof Error ? err.message : 'Erro ao carregar histórico.');
      } finally {
        if (!controller.signal.aborted) setLoadingMessages(false);
      }
    };

    fetchMessages();
    return () => controller.abort();
  }, [activeChat]);

  // Private Message rows are not published through Realtime on all deployments.
  // Read history only when the list indicates a new message in the open conversation.
  useEffect(() => {
    if (!user) return;
    const controller = new AbortController();
    const options = { signal: controller.signal, cache: 'no-store' as const };
    let latestId = activeChat?.lastMessageId;
    let pending = false;
    const refresh = async () => {
      if (document.hidden || pending) return;
      pending = true;
      try {
        const response = await fetch('/api/messages/chats', options);
        if (!response.ok) return;
        const list: ChatItem[] = await response.json();
        if (controller.signal.aborted) return;
        const current = list.find((chat) => chat.partnerId === activeChat?.partnerId);
        setChats(
          activeChat && !activeChat.lastMessageId && !current ? [activeChat, ...list] : list
        );
        if (!current?.lastMessageId || current.lastMessageId === latestId) return;
        const history = await fetch(
          `/api/messages?receiver_id=${encodeURIComponent(current.partnerId)}`,
          options
        );
        if (!history.ok) return;
        const rows: Message[] = await history.json();
        if (controller.signal.aborted) return;

        const cursor = history.headers.get('X-Next-Cursor');
        setArrivingId(current.lastMessageId);
        if (cursor && !rows.some((row) => row.id === latestId)) {
          // A full page arrived between checks. Keep the cursor for the missing interval.
          setHistoryCursor(cursor);
          setMessages(rows);
        } else {
          setMessages((previous) => {
            const merged = new Map(previous.map((msg) => [msg.id, msg]));
            for (const row of rows) merged.set(row.id, row);
            return [...merged.values()].sort(
              (a, b) => a.created_at.localeCompare(b.created_at) || a.id.localeCompare(b.id)
            );
          });
        }
        latestId = current.lastMessageId;
      } catch {
        // Keep loaded history through transient outages and retry on the next tick.
      } finally {
        pending = false;
      }
    };
    const timer = window.setInterval(refresh, 12000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [user, activeChat]);

  async function loadOlderMessages() {
    if (!activeChat || !historyCursor || loadingOlder) return;
    const controller = historyRequestRef.current;
    if (!controller || controller.signal.aborted) return;
    setLoadingOlder(true);
    setHistoryError(null);
    const previousHeight = historyContainerRef.current?.scrollHeight ?? 0;
    try {
      const response = await fetch(
        `/api/messages?receiver_id=${activeChat.partnerId}&cursor=${encodeURIComponent(historyCursor)}`,
        { signal: controller.signal }
      );
      if (!response.ok)
        throw new Error('Não foi possível carregar mensagens anteriores. Tente novamente.');
      const rows: Message[] = await response.json();
      if (controller.signal.aborted) return;
      prependingHistoryRef.current = true;
      setMessages((current) => [
        ...rows.filter((row) => !current.some((message) => message.id === row.id)),
        ...current,
      ]);
      setHistoryCursor(response.headers.get('X-Next-Cursor') || null);
      requestAnimationFrame(() => {
        if (historyContainerRef.current)
          historyContainerRef.current.scrollTop +=
            historyContainerRef.current.scrollHeight - previousHeight;
      });
    } catch (error) {
      if (!controller.signal.aborted)
        setHistoryError(error instanceof Error ? error.message : 'Erro ao carregar histórico.');
    } finally {
      if (!controller.signal.aborted) setLoadingOlder(false);
    }
  }

  useEffect(() => {
    setIsPartnerTyping(false);
    if (!user || !activeChat) return;

    const supabase = createClient();
    const [firstUserId, secondUserId] = [user.id, activeChat.partnerId].sort();
    const channel = supabase
      .channel(`chat-typing:${firstUserId}:${secondUserId}`)
      .on('broadcast', { event: 'typing' }, (event) => {
        const payload = event.payload as {
          senderId?: string;
          receiverId?: string;
          isTyping?: boolean;
        };

        if (payload.senderId !== activeChat.partnerId || payload.receiverId !== user.id) return;

        if (partnerTypingTimerRef.current) {
          clearTimeout(partnerTypingTimerRef.current);
        }

        setIsPartnerTyping(payload.isTyping === true);
        if (payload.isTyping) {
          partnerTypingTimerRef.current = setTimeout(() => setIsPartnerTyping(false), 2000);
        }
      })
      .subscribe();

    typingChannelRef.current = channel;

    return () => {
      if (typingIdleTimerRef.current) clearTimeout(typingIdleTimerRef.current);
      if (partnerTypingTimerRef.current) clearTimeout(partnerTypingTimerRef.current);
      typingChannelRef.current = null;
      setIsPartnerTyping(false);
      void supabase.removeChannel(channel);
    };
  }, [user, activeChat]);

  useEffect(() => {
    const channel = typingChannelRef.current;
    if (!channel || !user || !activeChat) return;

    const sendTypingState = (isTyping: boolean) =>
      channel.send({
        type: 'broadcast',
        event: 'typing',
        payload: {
          senderId: user.id,
          receiverId: activeChat.partnerId,
          isTyping,
        },
      });

    if (typingIdleTimerRef.current) clearTimeout(typingIdleTimerRef.current);

    const hasDraft = newMessageText.trim().length > 0;
    void sendTypingState(hasDraft);

    if (hasDraft) {
      typingIdleTimerRef.current = setTimeout(() => {
        void sendTypingState(false);
      }, 1200);
    }

    return () => {
      if (typingIdleTimerRef.current) clearTimeout(typingIdleTimerRef.current);
    };
  }, [newMessageText, user, activeChat]);

  // Scroll messages to bottom
  useEffect(() => {
    if (prependingHistoryRef.current) {
      prependingHistoryRef.current = false;
      return;
    }
    messagesEndRef.current?.scrollIntoView({
      behavior: !reduced && arrivingId ? 'smooth' : 'instant',
    });
  }, [messages, loadingMessages, arrivingId, reduced]);

  // Setup Supabase Realtime for instant messaging, editing, and deletion
  useEffect(() => {
    if (!user) return;

    const supabase = createClient();
    const channel = supabase
      .channel(`chat-room:${user.id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'Message',
          filter: `receiver_id=eq.${user.id}`,
        },
        async (payload) => {
          const newMsg = payload.new as Message;
          // Only append if it's from the active chat partner
          if (activeChat && newMsg.sender_id === activeChat.partnerId) {
            setArrivingId(newMsg.id);
            setMessages((prev) => {
              if (prev.some((m) => m.id === newMsg.id)) return prev;
              return [...prev, newMsg];
            });
            playSound('notification');
          }

          // Refetch active chats to update list/order
          const resChats = await fetch('/api/messages/chats');
          if (resChats.ok) {
            const data = await resChats.json();
            setChats(data);
          }
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'Message',
        },
        (payload) => {
          const updatedMsg = payload.new as Message;
          if (
            activeChat &&
            ((updatedMsg.sender_id === user.id &&
              updatedMsg.receiver_id === activeChat.partnerId) ||
              (updatedMsg.sender_id === activeChat.partnerId && updatedMsg.receiver_id === user.id))
          ) {
            setMessages((prev) => prev.map((msg) => (msg.id === updatedMsg.id ? updatedMsg : msg)));
          }
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'DELETE',
          schema: 'public',
          table: 'Message',
        },
        (payload) => {
          const deletedId = (payload.old as any).id;
          setMessages((prev) => prev.filter((msg) => msg.id !== deletedId));
        }
      )
      .on('broadcast', { event: 'message_reaction' }, (event) => {
        const { messageId, emoji, userId, username } = event.payload || {};
        if (!messageId || !emoji || !userId) return;

        setMessages((prev) =>
          prev.map((msg) => {
            if (msg.id !== messageId) return msg;

            const currentReactions = msg.reactions || [];
            const hasReactedWithThis = currentReactions.some(
              (r) => r.user_id === userId && r.emoji === emoji
            );

            let newReactions: MessageReactionItem[];
            if (hasReactedWithThis) {
              newReactions = currentReactions.filter(
                (r) => !(r.user_id === userId && r.emoji === emoji)
              );
            } else {
              newReactions = [
                ...currentReactions,
                {
                  id: `rt-${Date.now()}`,
                  message_id: messageId,
                  user_id: userId,
                  emoji,
                  user: { id: userId, username: username || '' },
                },
              ];
            }

            return { ...msg, reactions: newReactions };
          })
        );
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, activeChat, playSound]);

  const handleReactToMessage = async (msgId: string, emoji: string) => {
    if (!user) return;

    playSound('bookmark');
    if (activeReactionMessageId || activeReactionPickerMessageId) reactionTrigger.current?.focus();
    setActiveReactionMessageId(null);
    setActiveReactionPickerMessageId(null);

    // Optimistic UI update
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id !== msgId) return msg;

        const currentReactions = msg.reactions || [];
        const hasReactedWithThis = currentReactions.some(
          (r) => r.user_id === user.id && r.emoji === emoji
        );

        let newReactions: MessageReactionItem[];
        if (hasReactedWithThis) {
          newReactions = currentReactions.filter(
            (r) => !(r.user_id === user.id && r.emoji === emoji)
          );
        } else {
          newReactions = [
            ...currentReactions,
            {
              id: `temp-${Date.now()}`,
              message_id: msgId,
              user_id: user.id,
              emoji,
              user: { id: user.id, username: user.username },
            },
          ];
        }

        return { ...msg, reactions: newReactions };
      })
    );

    // Broadcast to chat partner
    if (activeChat) {
      try {
        const supabase = createClient();
        const partnerChannel = supabase.channel(`chat-room:${activeChat.partnerId}`);
        await partnerChannel.send({
          type: 'broadcast',
          event: 'message_reaction',
          payload: {
            messageId: msgId,
            emoji,
            userId: user.id,
            username: user.username,
          },
        });
      } catch {
        // Broadcast is best effort
      }
    }

    try {
      const res = await fetch(`/api/messages/${msgId}/react`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emoji }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        console.error('Failed to react to message:', res.status, errorData);
      }
    } catch (err) {
      console.error('Error reacting to message:', err);
    }
  };

  const handleEditMessage = async (msgId: string, newContent: string) => {
    if (!newContent.trim()) return;

    // Optimistic UI update
    setMessages((prev) =>
      prev.map((msg) => (msg.id === msgId ? { ...msg, content: newContent, is_edited: true } : msg))
    );
    setEditingMessage(null);

    try {
      const res = await fetch(`/api/messages/${msgId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newContent }),
      });

      if (!res.ok) {
        console.error('Failed to edit message');
      }
    } catch (err) {
      console.error('Error editing message:', err);
    }
  };

  const handleDeleteMessage = async (msgId: string) => {
    // Optimistic UI update
    setMessages((prev) => prev.filter((msg) => msg.id !== msgId));
    setDeletingMessageId(null);

    try {
      const res = await fetch(`/api/messages/${msgId}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        console.error('Failed to delete message');
      }
    } catch (err) {
      console.error('Error deleting message:', err);
    }
  };

  const handleForwardMessage = async (receiverId: string) => {
    if (!forwardingMessage) return;
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          receiver_id: receiverId,
          content: forwardingMessage.content,
          image_url: forwardingMessage.image_url,
        }),
      });
      if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(
          error.message ||
            text('Não foi possível encaminhar a mensagem.', 'Could not forward message.')
        );
      }
      setToastMessage(text('Mensagem encaminhada!', 'Message forwarded!'));
      setTimeout(() => setToastMessage(null), 2500);

      const resChats = await fetch('/api/messages/chats');
      if (resChats.ok) {
        const data = await resChats.json();
        setChats(data);
      }
    } catch (err) {
      setToastMessage(
        err instanceof Error ? err.message : text('Falha ao encaminhar.', 'Forward failed.')
      );
    } finally {
      setForwardingMessage(null);
    }
  };

  const handleToggleMenu = (e: React.MouseEvent, msgId: string) => {
    e.stopPropagation();
    if (activeMenuMessageId === msgId) {
      setActiveMenuMessageId(null);
    } else {
      setActiveMenuMessageId(msgId);
    }
  };

  const insertEmoji = (emoji: string) => {
    if (messageInputRef.current) {
      insertAtCursor(messageInputRef.current, emoji, newMessageText, setNewMessageText);
      setEmojiPanelOpen(false);
      messageInputRef.current.focus();
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const signal = historyRequestRef.current?.signal;
    e.target.value = '';
    setUploadingImage(true);
    setSendError('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
        signal,
      });
      const data = await res.json();
      if (!res.ok)
        throw new Error(
          data.error || text('Falha no envio do anexo.', 'Attachment upload failed.')
        );
      if (!signal?.aborted) setMessageImage(data.url);
    } catch (err) {
      if (!signal?.aborted)
        setSendError(
          err instanceof Error
            ? err.message
            : text('Tente enviar o anexo novamente.', 'Try uploading again.')
        );
    } finally {
      if (!signal?.aborted) setUploadingImage(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !activeChat ||
      (!newMessageText.trim() && !messageImage) ||
      !user ||
      uploadingImage ||
      sending ||
      status?.canSend === false
    )
      return;

    const signal = historyRequestRef.current?.signal;
    setSending(true);
    setSendError('');
    let textToSend = newMessageText.trim();
    if (replyingToMessage) {
      textToSend =
        `⤷ Em resposta a @${replyingToMessage.sender_id === user.id ? 'você' : activeChat.partner.username}: "${replyingToMessage.content}"\n\n` +
        textToSend;
    }
    const imageToSend = messageImage;

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          receiver_id: activeChat.partnerId,
          content: textToSend,
          image_url: imageToSend,
        }),
      });

      const result = await res.json();
      if (!res.ok)
        throw new Error(
          result.message ||
            result.error ||
            text('Falha ao enviar a mensagem.', 'Unable to send message.')
        );
      if (!signal?.aborted) {
        setArrivingId(result.id);
        setMessages((prev) =>
          prev.some((msg) => msg.id === result.id) ? prev : [...prev, result]
        );
        setNewMessageText('');
        setMessageImage('');
        setReplyingToMessage(null);
        playSound('send_dm');
      }
      const updatedChat = {
        ...activeChat,
        lastMessageId: result.id,
        lastMessage: textToSend || (isKlipyMediaUrl(imageToSend) ? 'GIF' : text('Imagem', 'Image')),
        lastSenderId: user.id,
        lastMessageTime: result.created_at,
      };
      setChats((prev) => [
        updatedChat,
        ...prev.filter((chat) => chat.partnerId !== activeChat.partnerId),
      ]);
    } catch (err) {
      if (!signal?.aborted)
        setSendError(
          err instanceof Error
            ? err.message
            : text('Não foi possível enviar. Tente novamente.', 'Could not send. Try again.')
        );
    } finally {
      if (!signal?.aborted) setSending(false);
    }
  };

  const handleOpenNewChatModal = async () => {
    setNewChatModalOpen(true);
    setLoadingUsers(true);
    try {
      // Find all users in the system to choose from
      const res = await fetch('/api/users/search?q=');
      if (res.ok) {
        const data = await res.json();
        // filter out current user
        setAllUsers(data.filter((u: any) => u.id !== user?.id));
      }
    } catch (err) {
      console.error('Failed to fetch users list:', err);
    } finally {
      setLoadingUsers(false);
    }
  };

  const handleSearchUsers = async (query: string) => {
    setUsersSearchQuery(query);
    setLoadingUsers(true);
    try {
      const res = await fetch(`/api/users/search?q=${encodeURIComponent(query)}`);
      if (res.ok) {
        const data = await res.json();
        setAllUsers(data.filter((u: any) => u.id !== user?.id));
      }
    } catch (err) {
      console.error('Failed to search users:', err);
    } finally {
      setLoadingUsers(false);
    }
  };

  const handleStartConversation = (targetUser: UserListItem) => {
    setNewChatModalOpen(false);
    setUsersSearchQuery('');

    // Check if chat already exists in list
    const existingChat = chats.find((c) => c.partnerId === targetUser.id);
    if (existingChat) {
      setActiveChat(existingChat);
    } else {
      // Create a temporary ChatItem structure to mount
      const tempChat = createConversation(targetUser, user?.id || '');
      setChats((prev) => [tempChat, ...prev]);
      setActiveChat(tempChat);
    }
  };

  const formatMessageTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const hrs = date.getHours().toString().padStart(2, '0');
    const mins = date.getMinutes().toString().padStart(2, '0');
    return `${hrs}:${mins}`;
  };

  const formatChatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = diffMs / 3600000;

    if (diffHours < 24) {
      return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    }
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return text('Ontem', 'Yesterday');
    if (diffDays < 7) return text(`Há ${diffDays}d`, `${diffDays}d ago`);
    return `${date.getDate()}/${date.getMonth() + 1}`;
  };

  // Filter local chats sidebar by search input
  const filteredChats = chats.filter(
    (c) =>
      c.partner.username.toLowerCase().includes(chatSearchQuery.toLowerCase()) ||
      c.lastMessage.toLowerCase().includes(chatSearchQuery.toLowerCase())
  );
  const hasChats = chats.length > 0;
  const emptyInbox = !loadingChats && !hasChats && !activeChat;
  const newChatAction = (
    <PlatformButton onClick={handleOpenNewChatModal} aria-haspopup="dialog">
      {text('Iniciar nova conversa', 'Start a new conversation')}
    </PlatformButton>
  );
  return (
    <div className="dd-platform-shell dd-platform-shell--workspace h-dvh overflow-hidden">
      <Sidebar user={user} />

      <div
        className="dd-platform-body flex min-h-0 min-w-0 flex-1 overflow-hidden bg-dd-bg w-full pb-[calc(3.4375rem+max(0.625rem,env(safe-area-inset-bottom)))] md:pb-0"
        style={privateChatStyle(privateChat)}
        data-chat-theme={privateChat.mode}
      >
        <main
          className={cn(
            styles.workspace,
            'dd-platform-main flex w-full min-w-0 h-full overflow-hidden md:border-r md:border-dd-border'
          )}
        >
          {/* Left Panel: Conversation List Sidebar */}
          <div
            className={cn(
              'w-full flex flex-col shrink-0 h-full overflow-hidden bg-dd-bg',
              !emptyInbox && styles.inbox,
              activeChat ? 'hidden md:flex' : 'flex'
            )}
          >
            {/* Header */}
            <div className="p-4 pb-3 flex items-center justify-between shrink-0">
              <h1 className="text-[26px] font-extrabold tracking-[-0.03em] text-dd-text">
                {text('Bate-papo', 'Chats')}
              </h1>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setSettingsOpen(true)}
                  aria-haspopup="dialog"
                  aria-label={text('Configurações do bate-papo', 'Chat settings')}
                  title={text('Configurações do bate-papo', 'Chat settings')}
                  className={styles.tool}
                >
                  <Settings size={21} aria-hidden />
                </button>
                {!emptyInbox && (
                  <button
                    type="button"
                    onClick={handleOpenNewChatModal}
                    aria-haspopup="dialog"
                    className={cn(styles.tool, styles.primary)}
                    title={text('Novo Chat', 'New chat')}
                  >
                    <Plus size={22} aria-hidden />
                  </button>
                )}
              </div>
            </div>

            {/* Local Search Input */}
            {!emptyInbox && (
              <div className="px-4 pb-3 shrink-0">
                <div className="relative">
                  <Search className="absolute left-4.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                  <input
                    type="text"
                    placeholder={text('Buscar conversas', 'Search conversations')}
                    value={chatSearchQuery}
                    onChange={(e) => setChatSearchQuery(e.target.value)}
                    aria-label={text('Buscar conversas', 'Search conversations')}
                    className={styles.search}
                  />
                </div>
              </div>
            )}

            {/* Conversation Partners Scroll */}
            <div className="flex-1 overflow-y-auto flex flex-col">
              {loadingChats ? (
                <ChatSkeleton label={text('Buscando chats...', 'Searching chats...')} />
              ) : emptyInbox ? (
                <StateMessage
                  className="my-auto"
                  title={text('Nenhuma mensagem ainda.', 'No messages yet.')}
                  description={text(
                    'Escolha alguém para começar uma conversa.',
                    'Choose someone to start a conversation.'
                  )}
                  action={newChatAction}
                />
              ) : filteredChats.length === 0 ? (
                <p className="px-5 py-8 text-center text-[15px] text-dd-muted" role="status">
                  {text('Nenhuma conversa encontrada.', 'No conversations found.')}
                </p>
              ) : (
                filteredChats.map((chat) => {
                  const isActive = activeChat?.partnerId === chat.partnerId;

                  return (
                    <button
                      key={chat.partnerId}
                      onClick={() => setActiveChat(chat)}
                      aria-current={isActive ? 'true' : undefined}
                      className={styles.chat}
                    >
                      {/* Avatar */}
                      <AuthorAvatar
                        username={chat.partner.username}
                        avatar_url={chat.partner.avatar_url}
                        avatar_config={chat.partner.avatar_config}
                        className="!h-11 !w-11"
                      />

                      {/* Content Info */}
                      <div className="flex-grow min-w-0 space-y-1">
                        <div className="flex justify-between items-baseline gap-2">
                          <DmName person={chat.partner} showTitle />
                          <span className="text-[13px] text-dd-muted shrink-0 font-medium tabular-nums">
                            {formatChatTime(chat.lastMessageTime)}
                          </span>
                        </div>
                        <p
                          className="text-[15px] text-dd-muted leading-snug [overflow-wrap:anywhere]"
                          title={chat.lastMessage}
                        >
                          {chat.lastSenderId === user?.id && (
                            <span className="text-dd-text font-medium">
                              {text('Você:', 'You:')}{' '}
                            </span>
                          )}
                          {chat.lastMessage ||
                            text('Nenhuma mensagem enviada.', 'No message sent.')}
                        </p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Panel: Chat Active Viewport OR Empty State */}
          {!emptyInbox && (
            <div
              className={cn(
                'flex-1 flex-col bg-dd-bg h-full overflow-hidden min-w-0',
                activeChat ? 'flex' : 'hidden md:flex'
              )}
            >
              {activeChat ? (
                // Active Conversation Screen
                <>
                  {/* Active Header */}
                  <div className="p-3 sm:p-4 border-b border-dd-border bg-dd-bg flex items-center gap-3 shrink-0 max-h-[32dvh] overflow-y-auto">
                    {/* Mobile Back Button */}
                    <button
                      type="button"
                      onClick={() => setActiveChat(null)}
                      className="md:hidden size-11 shrink-0 -ml-2 hover:bg-dd-surface rounded-full text-dd-text flex items-center justify-center"
                      title={text('Voltar para conversas', 'Back to conversations')}
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>

                    <AuthorAvatar
                      username={activeChat.partner.username}
                      avatar_url={activeChat.partner.avatar_url}
                      avatar_config={activeChat.partner.avatar_config}
                      size="lg"
                    />
                    <div className="min-w-0">
                      <h3 className="flex flex-wrap min-w-0 items-center gap-x-2 text-[17px]">
                        <DmName person={activeChat.partner} showTitle />
                        <span className="[overflow-wrap:anywhere] text-[14px] font-medium text-dd-muted">
                          @{activeChat.partner.username.toLowerCase()}
                        </span>
                      </h3>
                      {status?.online && <ConversationOnlineIndicator />}
                    </div>
                  </div>

                  {/* Messages Body */}
                  <div ref={historyContainerRef} className={styles.history}>
                    {historyError &&
                      (messages.length ? (
                        <p role="alert" className="text-[15px] text-dd-text">
                          {text(
                            'Não foi possível carregar mensagens anteriores. Tente novamente.',
                            'Could not load older messages. Try again.'
                          )}
                        </p>
                      ) : (
                        <StateMessage
                          error
                          title={text(
                            'Não foi possível carregar o histórico.',
                            'Could not load the conversation.'
                          )}
                          description={text(
                            'Abra esta conversa novamente para tentar de novo.',
                            'Reopen this conversation to try again.'
                          )}
                        />
                      ))}

                    {historyCursor && (
                      <button
                        type="button"
                        onClick={loadOlderMessages}
                        disabled={loadingOlder}
                        className="mx-auto block min-h-11 rounded-full px-4 text-[15px] font-semibold text-dd-text bg-dd-surface disabled:opacity-50"
                      >
                        {loadingOlder
                          ? text('Carregando...', 'Loading...')
                          : text('Carregar mensagens anteriores', 'Load older messages')}
                      </button>
                    )}
                    {loadingMessages ? (
                      <ChatSkeleton
                        conversation
                        label={text('Buscando mensagens...', 'Searching messages...')}
                      />
                    ) : (
                      <>
                        {messages.map((msg) => {
                          const isCurrentUser = msg.sender_id === user?.id;

                          // Parse reply prefix if any
                          const replyPrefix = '⤷ Em resposta a @';
                          let replyUser = '';
                          let replyText = '';
                          let displayContent = msg.content;

                          if (msg.content && msg.content.startsWith(replyPrefix)) {
                            const firstLineEnd = msg.content.indexOf('\n\n');
                            if (firstLineEnd !== -1) {
                              const replyLine = msg.content.substring(0, firstLineEnd);
                              displayContent = msg.content.substring(firstLineEnd + 2);

                              const match = replyLine.match(
                                /⤷ Em resposta a @([^:]+): "([\s\S]+)"/
                              );
                              if (match) {
                                replyUser = match[1];
                                replyText = match[2];
                              }
                            }
                          }

                          return (
                            <motion.div
                              key={msg.id}
                              initial={
                                !reduced && msg.id === arrivingId
                                  ? { opacity: 0.5, y: 8, x: isCurrentUser ? 4 : -4, scale: 0.97 }
                                  : false
                              }
                              animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
                              transition={{ duration: reduced ? 0 : 0.2, ease }}
                              className={styles.message}
                              data-sent={isCurrentUser}
                            >
                              <div className={styles.row}>
                                <div
                                  className={styles.bubble}
                                  style={
                                    isCurrentUser && privateChat.mode !== 'default'
                                      ? {
                                          backgroundColor:
                                            'var(--chat-bubble, var(--color-dd-text))',
                                          color: 'var(--chat-bubble-text, var(--color-dd-bg))',
                                        }
                                      : undefined
                                  }
                                >
                                  {msg.image_url && (
                                    <Image
                                      src={msg.image_url}
                                      unoptimized={isKlipyMediaUrl(msg.image_url)}
                                      alt={
                                        isKlipyMediaUrl(msg.image_url)
                                          ? 'GIF'
                                          : text('Anexo', 'Attachment')
                                      }
                                      width={320}
                                      height={192}
                                      className={`rounded-xl object-cover max-h-48 max-w-full ${msg.content ? 'mb-2' : ''}`}
                                    />
                                  )}
                                  {replyText && (
                                    <div className="rounded-xl p-2 mb-1.5 border-s-2 border-current text-[15px] max-w-full">
                                      <span className="font-bold block mb-0.5">
                                        {text('Em resposta a', 'In reply to')} @
                                        {replyUser === 'você' ? text('você', 'you') : replyUser}
                                      </span>
                                      <span className="block">{replyText}</span>
                                    </div>
                                  )}
                                  {displayContent && (
                                    <p className="break-words whitespace-pre-wrap">
                                      {displayContent}
                                    </p>
                                  )}
                                </div>

                                <div className={styles.actions}>
                                  {/* Reaction Button with Quick Emojis & Full Emoji Picker */}
                                  <div className="relative">
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        reactionTrigger.current = e.currentTarget;
                                        setActiveReactionMessageId((prev) =>
                                          prev === msg.id ? null : msg.id
                                        );
                                        setActiveReactionPickerMessageId(null);
                                        setActiveMenuMessageId(null);
                                      }}
                                      aria-expanded={
                                        activeReactionMessageId === msg.id ||
                                        activeReactionPickerMessageId === msg.id
                                      }
                                      aria-haspopup="dialog"
                                      className={styles.tool}
                                      title={text('Reagir com emoji', 'React with emoji')}
                                    >
                                      <Smile size={18} aria-hidden />
                                    </button>

                                    {activeReactionMessageId === msg.id && (
                                      <AnchoredPopover
                                        anchorRef={reactionTrigger}
                                        popoverRef={reactionBarRef}
                                        width={414}
                                        maxHeight={160}
                                        label={text('Reagir com emoji', 'React with emoji')}
                                        className={cn(styles.popover, styles.quick)}
                                        onClose={() => setActiveReactionMessageId(null)}
                                      >
                                        {QUICK_REACTION_EMOJIS.map((emoji, index) => (
                                          <button
                                            autoFocus={index === 0}
                                            className={styles.tool}
                                            key={emoji}
                                            type="button"
                                            onClick={() => handleReactToMessage(msg.id, emoji)}
                                          >
                                            {emoji}
                                          </button>
                                        ))}
                                        <button
                                          className={styles.tool}
                                          type="button"
                                          onClick={() => {
                                            setActiveReactionPickerMessageId(msg.id);
                                            setActiveReactionMessageId(null);
                                          }}
                                          title={text('Mais emojis...', 'More emojis...')}
                                        >
                                          <Plus size={18} />
                                        </button>
                                      </AnchoredPopover>
                                    )}
                                    {activeReactionPickerMessageId === msg.id && (
                                      <EmojiGrid
                                        anchorRef={reactionTrigger}
                                        panelRef={reactionPickerRef}
                                        title={text('Reagir com emoji', 'React with emoji')}
                                        onSelect={(emoji) => handleReactToMessage(msg.id, emoji)}
                                        onClose={() => setActiveReactionPickerMessageId(null)}
                                      />
                                    )}
                                  </div>

                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      menuTrigger.current = e.currentTarget;
                                      handleToggleMenu(e, msg.id);
                                    }}
                                    aria-expanded={activeMenuMessageId === msg.id}
                                    aria-haspopup="dialog"
                                    className={styles.tool}
                                    title={text('Mais opções', 'More options')}
                                  >
                                    <MoreHorizontal size={18} aria-hidden />
                                  </button>

                                  {activeMenuMessageId === msg.id && (
                                    <AnchoredPopover
                                      anchorRef={menuTrigger}
                                      popoverRef={messageMenuRef}
                                      label={text('Mais opções', 'More options')}
                                      width={276}
                                      maxHeight={360}
                                      onClose={() => setActiveMenuMessageId(null)}
                                      className={cn(styles.popover, styles.menu)}
                                    >
                                      <button
                                        autoFocus
                                        type="button"
                                        onClick={() => {
                                          setReplyingToMessage(msg);
                                          messageInputRef.current?.focus();
                                          setActiveMenuMessageId(null);
                                        }}
                                      >
                                        <Reply className="size-4 text-dd-muted" />
                                        <span>{text('Responder', 'Reply')}</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setForwardingMessage(msg);
                                          setActiveMenuMessageId(null);
                                        }}
                                      >
                                        <Share2 className="size-4 text-dd-muted" />
                                        <span>{text('Encaminhar', 'Forward')}</span>
                                      </button>
                                      {isCurrentUser && (
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setEditingMessage(msg);
                                            setEditContent(displayContent);
                                            setActiveMenuMessageId(null);
                                          }}
                                        >
                                          <Pencil className="size-4 text-dd-muted" />
                                          <span>{text('Editar mensagem', 'Edit message')}</span>
                                        </button>
                                      )}
                                      <button
                                        type="button"
                                        onClick={() => {
                                          navigator.clipboard.writeText(displayContent);
                                          setToastMessage(text('Copiado!', 'Copied!'));
                                          menuTrigger.current?.focus();
                                          setTimeout(() => setToastMessage(null), 2000);
                                          setActiveMenuMessageId(null);
                                        }}
                                      >
                                        <Copy className="size-4 text-dd-muted" />
                                        <span>
                                          {text('Copiar texto de mensagem', 'Copy message text')}
                                        </span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setInfoMessage(msg);
                                          setActiveMenuMessageId(null);
                                        }}
                                      >
                                        <Info className="size-4 text-dd-muted" />
                                        <span>{text('Informações', 'Info')}</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setMessages((prev) =>
                                            prev.filter((m) => m.id !== msg.id)
                                          );
                                          setToastMessage(
                                            text(
                                              'Mensagem excluída para você',
                                              'Message deleted for you'
                                            )
                                          );
                                          setTimeout(() => setToastMessage(null), 2000);
                                          setActiveMenuMessageId(null);
                                        }}
                                        className={styles.deletion}
                                      >
                                        <Trash2 className="size-4" />
                                        <span>{text('Excluir para mim', 'Delete for me')}</span>
                                      </button>
                                      {isCurrentUser && (
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setDeletingMessageId(msg.id);
                                            setActiveMenuMessageId(null);
                                          }}
                                          className={styles.deletion}
                                        >
                                          <Trash2 className="size-4" />
                                          <span>
                                            {text('Excluir para todos', 'Delete for everyone')}
                                          </span>
                                        </button>
                                      )}
                                    </AnchoredPopover>
                                  )}
                                </div>
                              </div>

                              {/* Message Reactions Pills */}
                              {(() => {
                                const groupedReactions = (msg.reactions || []).reduce<
                                  Record<
                                    string,
                                    {
                                      emoji: string;
                                      count: number;
                                      userNames: string[];
                                      hasReacted: boolean;
                                    }
                                  >
                                >((acc, r) => {
                                  if (!acc[r.emoji]) {
                                    acc[r.emoji] = {
                                      emoji: r.emoji,
                                      count: 0,
                                      userNames: [],
                                      hasReacted: false,
                                    };
                                  }
                                  acc[r.emoji].count += 1;
                                  if (r.user?.username) {
                                    acc[r.emoji].userNames.push(
                                      r.user_id === user?.id
                                        ? text('Você', 'You')
                                        : `@${r.user.username}`
                                    );
                                  } else if (r.user_id === user?.id) {
                                    acc[r.emoji].userNames.push(text('Você', 'You'));
                                  }
                                  if (r.user_id === user?.id) {
                                    acc[r.emoji].hasReacted = true;
                                  }
                                  return acc;
                                }, {});

                                const reactionList = Object.values(groupedReactions);
                                if (reactionList.length === 0) return null;

                                return (
                                  <div
                                    className={`flex flex-wrap gap-1 mt-0.5 px-1 max-w-full z-10 ${
                                      isCurrentUser ? 'justify-end' : 'justify-start'
                                    }`}
                                  >
                                    {reactionList.map((item) => {
                                      const tooltipText =
                                        item.userNames.length > 0
                                          ? item.userNames.join(', ')
                                          : text('Reação', 'Reaction');
                                      return (
                                        <button
                                          key={item.emoji}
                                          type="button"
                                          onClick={() => handleReactToMessage(msg.id, item.emoji)}
                                          title={tooltipText}
                                          aria-pressed={item.hasReacted}
                                          className={styles.reaction}
                                        >
                                          <span>{item.emoji}</span>

                                          <span className="text-[13px] font-semibold">
                                            {item.count}
                                          </span>
                                        </button>
                                      );
                                    })}
                                  </div>
                                );
                              })()}

                              <div className="flex items-center gap-1.5 text-[13px] text-dd-muted px-1.5 font-medium tabular-nums">
                                <span>{formatMessageTime(msg.created_at)}</span>
                                {msg.is_edited && <span>{text('(editada)', '(edited)')}</span>}
                              </div>
                            </motion.div>
                          );
                        })}
                        {isPartnerTyping && (
                          <TypingIndicator username={activeChat.partner.username} />
                        )}
                      </>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Messages Input Bar */}
                  <div className="border-t border-dd-border/60 bg-dd-bg flex flex-col shrink-0">
                    {/* Reply Preview Area */}
                    {replyingToMessage && (
                      <div className="flex items-center justify-between gap-2 px-4 py-2 bg-dd-surface text-[15px] text-dd-muted">
                        <div className="flex items-center gap-2 min-w-0 max-h-24 overflow-y-auto [overflow-wrap:anywhere]">
                          <Reply size={18} className="shrink-0 text-dd-accent" />

                          <span>
                            {text('Respondendo a', 'Replying to')}{' '}
                            <strong className="text-dd-text">
                              @
                              {replyingToMessage.sender_id === user?.id
                                ? text('você', 'you')
                                : activeChat.partner.username}
                            </strong>
                            : &quot;
                            {replyingToMessage.content.replace(
                              /^⤷ Em resposta a @.+: "[\s\S]+"\n\n/,
                              ''
                            )}
                            &quot;
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setReplyingToMessage(null)}
                          className={styles.tool}
                          aria-label={text('Cancelar resposta', 'Cancel reply')}
                        >
                          <X className="size-4" />
                        </button>
                      </div>
                    )}

                    {/* Image Preview Area */}
                    {messageImage && (
                      <div className="p-3 pb-0">
                        <div className="relative inline-block">
                          <Image
                            src={messageImage}
                            unoptimized={isKlipyMediaUrl(messageImage)}
                            alt={
                              isKlipyMediaUrl(messageImage) ? 'GIF' : text('Anexo', 'Attachment')
                            }
                            width={80}
                            height={80}
                            className="h-20 rounded-xl object-cover border border-dd-border shadow-sm"
                          />
                          <button
                            type="button"
                            onClick={() => setMessageImage('')}
                            disabled={sending}
                            aria-label={text('Remover anexo', 'Remove attachment')}
                            className={cn(styles.tool, 'absolute -top-2 -right-2 bg-dd-surface')}
                          >
                            <X className="size-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="px-3 py-2 sm:p-4">
                      {(sendError || status?.canSend === false) && (
                        <p role="alert" className="mb-2 px-2 text-[15px] text-dd-text">
                          {sendError ||
                            text(
                              'As configurações desta pessoa impedem que você inicie uma conversa.',
                              'This person’s settings prevent you from starting a conversation.'
                            )}
                        </p>
                      )}
                      <form onSubmit={handleSendMessage} className={styles.compose}>
                        <fieldset
                          disabled={sending || status?.canSend === false}
                          className={styles.controls}
                        >
                          <div className="relative">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleImageUpload}
                              className="sr-only peer"
                              aria-label={text('Anexar imagem', 'Attach image')}
                              id="dm-image-upload"
                              disabled={uploadingImage}
                            />
                            <label
                              htmlFor="dm-image-upload"
                              aria-label={text('Anexar imagem', 'Attach image')}
                              className={cn(
                                styles.tool,
                                'peer-focus-visible:outline-2 peer-focus-visible:outline-dd-accent'
                              )}
                              aria-busy={uploadingImage}
                            >
                              <ImageIcon className="w-4.5 h-4.5" />
                            </label>
                          </div>
                          <button
                            type="button"
                            ref={gifButton}
                            onClick={() => setGifOpen(true)}
                            disabled={uploadingImage}
                            aria-haspopup="dialog"
                            aria-label={text('Adicionar GIF', 'Add GIF')}
                            title={text('Adicionar GIF', 'Add GIF')}
                            className={styles.tool}
                          >
                            <GifIcon className="size-5" />
                          </button>
                          <div>
                            <button
                              type="button"
                              onClick={() => setEmojiPanelOpen(!emojiPanelOpen)}
                              className={styles.tool}
                              aria-label="Emojis"
                              aria-haspopup="dialog"
                              aria-expanded={emojiPanelOpen}
                              ref={emojiTrigger}
                            >
                              <Smile className="w-4.5 h-4.5" />
                            </button>
                            {emojiPanelOpen && (
                              <EmojiGrid
                                title="Emojis"
                                anchorRef={emojiTrigger}
                                panelRef={emojiPickerRef}
                                onSelect={insertEmoji}
                                onClose={() => setEmojiPanelOpen(false)}
                              />
                            )}
                          </div>

                          <input
                            ref={messageInputRef}
                            type="text"
                            placeholder={text('Enviar uma mensagem...', 'Send a message...')}
                            value={newMessageText}
                            onChange={(e) => setNewMessageText(e.target.value)}
                            className={styles.draft}
                            aria-label={text('Enviar uma mensagem...', 'Send a message...')}
                          />

                          <button
                            type="submit"
                            disabled={(!newMessageText.trim() && !messageImage) || uploadingImage}
                            aria-label={text('Enviar mensagem', 'Send message')}
                            style={
                              privateChat.mode !== 'default' &&
                              (newMessageText.trim() || messageImage)
                                ? {
                                    backgroundColor: 'var(--chat-accent, var(--color-dd-text))',
                                    color: 'var(--chat-accent-text, var(--color-dd-bg))',
                                  }
                                : undefined
                            }
                            className={cn(styles.tool, styles.primary)}
                          >
                            <Send size={19} aria-hidden />
                          </button>
                        </fieldset>
                      </form>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-1 flex-col overflow-y-auto">
                  {!loadingChats && (
                    <StateMessage
                      className="my-auto"
                      title={text('Escolha uma conversa', 'Choose a conversation')}
                      description={text(
                        'Selecione um nome na lista para ler as mensagens.',
                        'Select a name in the list to read your messages.'
                      )}
                    />
                  )}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* New Chat Selection Modal */}
      {settingsOpen && <ChatPrivacyDialog onClose={() => setSettingsOpen(false)} />}
      {gifOpen && activeChat && (
        <PostActionDialog
          titleId="chat-gif-title"
          onClose={() => setGifOpen(false)}
          returnFocusRef={gifButton}
        >
          <header className="flex items-center justify-between">
            <h2 id="chat-gif-title" className="text-[22px] font-extrabold">
              {text('Adicionar GIF', 'Add GIF')}
            </h2>
            <button
              type="button"
              aria-label={text('Fechar', 'Close')}
              onClick={() => setGifOpen(false)}
              className={styles.tool}
            >
              <X size={18} />
            </button>
          </header>
          <KlipyGifSearch
            compact
            autoFocus
            selectedUrl={messageImage}
            onSelect={(gif) => {
              setMessageImage(gif.url);
              setSendError('');
              setGifOpen(false);
            }}
          />
          <label className="block cursor-pointer rounded-xl border border-dd-border p-3 text-center text-[15px] font-semibold focus-within:outline-2">
            {text('Escolher GIF do dispositivo', 'Choose GIF from device')}
            <input
              type="file"
              accept="image/gif"
              className="sr-only"
              onChange={(event) => {
                if (event.target.files?.length) {
                  void handleImageUpload(event);
                  setGifOpen(false);
                }
              }}
            />
          </label>
        </PostActionDialog>
      )}
      {newChatModalOpen && (
        <PlatformDialog
          titleId="new-chat-title"
          onClose={() => setNewChatModalOpen(false)}
          longForm
          className={cn(styles.dialog, styles.listDialog)}
        >
          <div className="flex items-center justify-between px-5 pt-4">
            <h3 id="new-chat-title">{text('Iniciar conversa', 'Start a conversation')}</h3>
            <button
              onClick={() => setNewChatModalOpen(false)}
              className={styles.tool}
              aria-label={text('Fechar', 'Close')}
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Search bar inside modal */}
          <div className="p-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
              <input
                type="text"
                placeholder={text('Pesquisar pessoas', 'Search people')}
                value={usersSearchQuery}
                onChange={(e) => handleSearchUsers(e.target.value)}
                className={styles.search}
                data-dialog-initial-focus
                aria-label={text('Pesquisar pessoas', 'Search people')}
              />
            </div>
          </div>

          {/* Scrollable list of users */}
          <div className="flex-1 overflow-y-auto px-2 pb-3">
            {loadingUsers ? (
              <ChatSkeleton
                label={text('Buscando desenvolvedores...', 'Searching developers...')}
              />
            ) : allUsers.length === 0 ? (
              <div className="text-center py-10 text-[15px] text-dd-muted font-semibold">
                {text('Nenhum desenvolvedor encontrado.', 'No developers found.')}
              </div>
            ) : (
              allUsers.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleStartConversation(item)}
                  className={styles.contact}
                >
                  <AuthorAvatar
                    username={item.username}
                    avatar_url={item.avatar_url}
                    avatar_config={item.avatar_config}
                    size="md"
                  />
                  <div>
                    <DmName person={item} />
                    <p className="text-[13px] text-dd-muted font-bold">
                      @{item.username.toLowerCase()}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        </PlatformDialog>
      )}

      {/* Edit Message Modal */}

      {editingMessage && (
        <PlatformDialog
          titleId="edit-modal-title"
          onClose={() => setEditingMessage(null)}
          returnFocusRef={menuTrigger}
          className={styles.dialog}
        >
          <h3 id="edit-modal-title" className="mb-4">
            {text('Editar mensagem', 'Edit message')}
          </h3>
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            className={styles.edit}
            aria-label={text('Editar mensagem', 'Edit message')}
            placeholder={text('Edite sua mensagem...', 'Edit your message...')}
            data-dialog-initial-focus
          />
          <div className="mt-4 flex flex-wrap justify-end gap-2">
            <PlatformButton variant="neutral" onClick={() => setEditingMessage(null)}>
              {text('Cancelar', 'Cancel')}
            </PlatformButton>
            <PlatformButton
              onClick={() => handleEditMessage(editingMessage.id, editContent)}
              disabled={!editContent.trim()}
            >
              {text('Salvar', 'Save')}
            </PlatformButton>
          </div>
        </PlatformDialog>
      )}

      {/* Delete Message Confirmation Modal */}

      {deletingMessageId && (
        <PlatformDialog
          titleId="delete-modal-title"
          descriptionId="delete-modal-description"
          onClose={() => setDeletingMessageId(null)}
          returnFocusRef={menuTrigger}
          className={styles.dialog}
        >
          <h3 id="delete-modal-title" className="mb-2">
            {text('Excluir mensagem', 'Delete message')}
          </h3>
          <p id="delete-modal-description" className="text-[16px] text-dd-muted mb-4">
            {text(
              'Tem certeza que deseja excluir esta mensagem? Esta ação não pode ser desfeita.',
              'Are you sure you want to delete this message? This action cannot be undone.'
            )}
          </p>
          <div className="flex flex-wrap justify-end gap-2">
            <PlatformButton
              data-dialog-initial-focus
              variant="neutral"
              onClick={() => setDeletingMessageId(null)}
            >
              {text('Cancelar', 'Cancel')}
            </PlatformButton>
            <PlatformButton variant="danger" onClick={() => handleDeleteMessage(deletingMessageId)}>
              {text('Excluir', 'Delete')}
            </PlatformButton>
          </div>
        </PlatformDialog>
      )}

      {/* Forward Message Modal */}
      {forwardingMessage && (
        <PlatformDialog
          titleId="forward-title"
          onClose={() => setForwardingMessage(null)}
          returnFocusRef={menuTrigger}
          className={cn(styles.dialog, styles.listDialog)}
        >
          <div className="flex gap-2 items-center justify-between px-5 pt-4">
            <h3 id="forward-title">{text('Encaminhar mensagem', 'Forward message')}</h3>

            <button
              onClick={() => setForwardingMessage(null)}
              className={styles.tool}
              aria-label={text('Fechar', 'Close')}
              data-dialog-initial-focus
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          <div className="px-5 py-3 text-[15px] text-dd-muted max-h-24 overflow-y-auto">
            &quot;{forwardingMessage.content}&quot;
          </div>

          <div className="flex-1 overflow-y-auto p-2">
            {chats.length <= 1 ? (
              <div className="text-center py-8 text-[15px] text-dd-muted font-semibold">
                {text(
                  'Nenhuma outra conversa ativa para encaminhar.',
                  'No other active conversation to forward to.'
                )}
              </div>
            ) : (
              chats
                .filter((c) => c.partnerId !== activeChat?.partnerId)
                .map((item) => (
                  <button
                    key={item.partnerId}
                    onClick={() => handleForwardMessage(item.partnerId)}
                    className={styles.contact}
                  >
                    <AuthorAvatar
                      username={item.partner.username}
                      avatar_url={item.partner.avatar_url}
                      avatar_config={item.partner.avatar_config}
                      size="md"
                    />
                    <div>
                      <DmName person={item.partner} />
                      <p className="text-[13px] font-bold text-dd-muted">
                        @{item.partner.username.toLowerCase()}
                      </p>
                    </div>
                  </button>
                ))
            )}
          </div>
        </PlatformDialog>
      )}

      {/* Message Info Modal */}
      {infoMessage && (
        <PlatformDialog
          titleId="message-info-title"
          onClose={() => setInfoMessage(null)}
          returnFocusRef={menuTrigger}
          className={styles.dialog}
        >
          <h3 id="message-info-title" className="mb-5">
            {text('Informações da mensagem', 'Message info')}
          </h3>

          <div className="space-y-3.5 text-[15px]">
            <div className="flex flex-wrap justify-between gap-2 border-b border-dd-border/40 pb-2">
              <span className="text-dd-muted font-semibold">{text('Enviada por', 'Sent by')}</span>
              <span className="text-dd-text font-bold">
                {infoMessage.sender_id === user?.id
                  ? text('Você', 'You')
                  : `@${activeChat?.partner.username}`}
              </span>
            </div>

            <div className="flex flex-wrap justify-between gap-2 border-b border-dd-border/40 pb-2">
              <span className="text-dd-muted font-semibold">{text('Enviada em', 'Sent at')}</span>
              <span className="text-dd-text font-bold">
                {new Date(infoMessage.created_at).toLocaleString(locale)}
              </span>
            </div>

            <div className="flex flex-wrap justify-between gap-2 border-b border-dd-border/40 pb-2">
              <span className="text-dd-muted font-semibold">{text('Editada', 'Edited')}</span>
              <span className="text-dd-text font-bold">
                {infoMessage.is_edited ? text('Sim', 'Yes') : text('Não', 'No')}
              </span>
            </div>

            <div className="flex flex-wrap justify-between gap-2 border-b border-dd-border/40 pb-2">
              <span className="text-dd-muted font-semibold">{text('Tamanho', 'Length')}</span>
              <span className="text-dd-text font-bold">
                {infoMessage.content.replace(/^⤷ Em resposta a @.+: "[\s\S]+"\n\n/, '').length}{' '}
                {text('caracteres', 'characters')}
              </span>
            </div>
          </div>

          <PlatformButton
            data-dialog-initial-focus
            onClick={() => setInfoMessage(null)}
            className="mt-5 w-full"
          >
            {text('Fechar', 'Close')}
          </PlatformButton>
        </PlatformDialog>
      )}
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key="dm-toast"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : 6 }}
            transition={{ duration: reduced ? 0 : 0.18, ease }}
            role="status"
            className={styles.toast}
          >
            <span className="text-dd-text">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
