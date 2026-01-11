import userProfiles from '@/data/userProfiles.json'
import feedPosts from '@/data/feedPosts.json'
import userFriends from '@/data/userFriends.json'
import chatMessages from '@/data/chatMessages.json'
import type {
  UserProfile,
  FeedPost,
  PostComment,
  Friend,
  ChatMessage,
  ChatConversation
} from '@/types'
import { STORAGE_KEYS } from '@/types'

export class ProfileRepository {
  /**
   * Get current user ID (from localStorage or default)
   */
  getCurrentUserId(): string {
    if (typeof window === 'undefined') return 'current-user'
    
    const stored = localStorage.getItem(STORAGE_KEYS.USER_PROFILE)
    if (stored) {
      try {
        const profile = JSON.parse(stored) as UserProfile
        return profile.id
      } catch {
        return 'current-user'
      }
    }
    return 'current-user'
  }

  /**
   * Get user profile by ID
   */
  getProfile(userId: string): UserProfile | null {
    // First check localStorage (user's own profile)
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEYS.USER_PROFILE)
      if (stored) {
        try {
          const profile = JSON.parse(stored) as UserProfile
          if (profile.id === userId) {
            return profile
          }
        } catch {
          // Continue to check seed data
        }
      }
    }

    // Check seed data
    const profile = userProfiles.find(p => p.id === userId) as UserProfile | undefined
    return profile || null
  }

  /**
   * Get current user profile
   */
  getCurrentProfile(): UserProfile {
    const userId = this.getCurrentUserId()
    
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEYS.USER_PROFILE)
      if (stored) {
        try {
          const profile = JSON.parse(stored) as UserProfile
          return profile
        } catch {
          // Continue to default
        }
      }
    }

    const profile = this.getProfile(userId) || userProfiles[0] as UserProfile
    return profile
  }

  /**
   * Update user profile
   */
  updateProfile(updates: Partial<UserProfile>): UserProfile {
    const currentProfile = this.getCurrentProfile()
    const updatedProfile: UserProfile = {
      ...currentProfile,
      ...updates,
      id: currentProfile.id, // Don't allow ID change
      joinedDate: currentProfile.joinedDate, // Don't allow joinedDate change
    }

    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(updatedProfile))
    }

    return updatedProfile
  }

  /**
   * Get all posts for a user's feed
   */
  getFeedPosts(userId?: string): FeedPost[] {
    const currentUserId = userId || this.getCurrentUserId()
    
    // Get posts from localStorage
    let posts: FeedPost[] = []
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEYS.USER_POSTS)
      if (stored) {
        try {
          posts = JSON.parse(stored) as FeedPost[]
        } catch {
          posts = []
        }
      }
    }

    // Add seed posts and ensure they have author info
    const seedPostsRaw = (feedPosts as any[]).filter(p => 
      p.visibility === 'public' || 
      (p.visibility === 'friends' && this.areFriends(currentUserId, p.userId)) ||
      p.userId === currentUserId
    )

    // Enrich seed posts with author info (if not already present)
    const seedPosts: FeedPost[] = seedPostsRaw.map(post => {
      // If author already exists, use it
      if (post.author && post.author.id) {
        return post as FeedPost
      }
      
      // Otherwise, enrich with profile data
      const authorProfile = this.getProfile(post.userId)
      if (!authorProfile) {
        // Skip posts without valid author
        return null
      }
      return {
        ...post,
        author: {
          id: authorProfile.id,
          handle: authorProfile.handle,
          displayName: authorProfile.displayName,
          profilePicture: authorProfile.profilePicture,
          isVerified: authorProfile.isVerified
        }
      }
    }).filter((p): p is FeedPost => p !== null)

    // Ensure localStorage posts also have author info
    const enrichedPosts: FeedPost[] = posts.map(post => {
      if (post.author && post.author.id) {
        return post
      }
      const authorProfile = this.getProfile(post.userId)
      if (!authorProfile) {
        return null
      }
      return {
        ...post,
        author: {
          id: authorProfile.id,
          handle: authorProfile.handle,
          displayName: authorProfile.displayName,
          profilePicture: authorProfile.profilePicture,
          isVerified: authorProfile.isVerified
        }
      }
    }).filter((p): p is FeedPost => p !== null)

    // Combine and sort by date (newest first)
    const allPosts = [...enrichedPosts, ...seedPosts]
    return allPosts.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  }

  /**
   * Get posts by a specific user
   */
  getUserPosts(userId: string): FeedPost[] {
    return this.getFeedPosts().filter(p => p.userId === userId)
  }

  /**
   * Create a new post
   */
  createPost(content: string, options?: {
    images?: string[]
    visibility?: 'public' | 'friends' | 'private'
    tags?: string[]
    location?: string
    type?: 'text' | 'image' | 'video'
  }): FeedPost {
    const currentProfile = this.getCurrentProfile()
    const currentUserId = currentProfile.id

    const newPost: FeedPost = {
      id: `post-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      userId: currentUserId,
      author: {
        id: currentProfile.id,
        handle: currentProfile.handle,
        displayName: currentProfile.displayName,
        profilePicture: currentProfile.profilePicture,
        isVerified: currentProfile.isVerified
      },
      content,
      images: options?.images,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
      shares: 0,
      likedBy: [],
      tags: options?.tags,
      type: options?.type || (options?.images && options.images.length > 0 ? 'image' : 'text'),
      location: options?.location,
      visibility: options?.visibility || 'public'
    }

    // Save to localStorage
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEYS.USER_POSTS)
      const posts: FeedPost[] = stored ? JSON.parse(stored) : []
      posts.push(newPost)
      localStorage.setItem(STORAGE_KEYS.USER_POSTS, JSON.stringify(posts))
      
      // Update profile stats
      const updatedProfile = {
        ...currentProfile,
        stats: {
          ...currentProfile.stats,
          postsCount: currentProfile.stats.postsCount + 1
        }
      }
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(updatedProfile))
    }

    // Trigger update event
    if (typeof globalThis !== 'undefined' && globalThis.window) {
      globalThis.window.dispatchEvent(new Event('feedUpdated'))
    }

    return newPost
  }

  /**
   * Like/unlike a post
   */
  toggleLike(postId: string): { liked: boolean; likesCount: number } {
    const currentUserId = this.getCurrentUserId()
    const posts = this.getFeedPosts()
    const post = posts.find(p => p.id === postId)
    
    if (!post) {
      return { liked: false, likesCount: 0 }
    }

    const isLiked = post.likedBy.includes(currentUserId)
    const updatedLikedBy = isLiked
      ? post.likedBy.filter(id => id !== currentUserId)
      : [...post.likedBy, currentUserId]

    const updatedPost: FeedPost = {
      ...post,
      likes: isLiked ? post.likes - 1 : post.likes + 1,
      likedBy: updatedLikedBy
    }

    // Update in localStorage
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEYS.USER_POSTS)
      const userPosts: FeedPost[] = stored ? JSON.parse(stored) : []
      const postIndex = userPosts.findIndex(p => p.id === postId)
      
      if (postIndex >= 0) {
        userPosts[postIndex] = updatedPost
      } else {
        userPosts.push(updatedPost)
      }
      
      localStorage.setItem(STORAGE_KEYS.USER_POSTS, JSON.stringify(userPosts))
    }

    // Trigger update event
    if (typeof globalThis !== 'undefined' && globalThis.window) {
      globalThis.window.dispatchEvent(new Event('feedUpdated'))
    }

    return { liked: !isLiked, likesCount: updatedPost.likes }
  }

  /**
   * Get all friends for current user
   */
  getFriends(userId?: string): Friend[] {
    const currentUserId = userId || this.getCurrentUserId()
    
    // Get from localStorage
    let friends: Friend[] = []
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEYS.USER_FRIENDS)
      if (stored) {
        try {
          friends = JSON.parse(stored) as Friend[]
        } catch {
          friends = []
        }
      }
    }

    // Add seed friends
    const seedFriendships = (userFriends as any[]).filter(f => 
      f.userId === currentUserId && f.status === 'accepted'
    )

    // Get friend profiles and combine
    const friendsWithProfiles: Friend[] = seedFriendships.map(friendship => {
      const friendProfile = this.getProfile(friendship.friendId)
      return {
        ...friendship,
        friendInfo: friendProfile ? {
          id: friendProfile.id,
          handle: friendProfile.handle,
          displayName: friendProfile.displayName,
          profilePicture: friendProfile.profilePicture,
          isOnline: Math.random() > 0.7, // Random for demo
          lastSeen: new Date(Date.now() - Math.random() * 86400000).toISOString(),
          isVerified: friendProfile.isVerified,
          bio: friendProfile.bio
        } : {
          id: friendship.friendId,
          handle: 'unknown',
          displayName: 'Unknown User',
        }
      }
    }).filter((f): f is Friend => f.friendInfo !== undefined)

    return [...friends, ...friendsWithProfiles].sort((a, b) => 
      new Date(b.acceptedAt || b.createdAt).getTime() - 
      new Date(a.acceptedAt || a.createdAt).getTime()
    )
  }

  /**
   * Get pending friend requests
   */
  getPendingRequests(): Friend[] {
    const currentUserId = this.getCurrentUserId()
    
    if (typeof window === 'undefined') return []

    const stored = localStorage.getItem(STORAGE_KEYS.USER_FRIENDS)
    const allFriends: Friend[] = stored ? JSON.parse(stored) : []
    
    const seedFriendships = (userFriends as any[]).filter(f => 
      f.userId === currentUserId && f.status === 'pending'
    )

    const pendingFriends: Friend[] = seedFriendships.map(friendship => {
      const friendProfile = this.getProfile(friendship.friendId)
      return {
        ...friendship,
        friendInfo: friendProfile ? {
          id: friendProfile.id,
          handle: friendProfile.handle,
          displayName: friendProfile.displayName,
          profilePicture: friendProfile.profilePicture,
          isVerified: friendProfile.isVerified
        } : {
          id: friendship.friendId,
          handle: 'unknown',
          displayName: 'Unknown User',
        }
      }
    }).filter((f): f is Friend => f.friendInfo !== undefined)

    return [...allFriends.filter(f => f.status === 'pending'), ...pendingFriends]
  }

  /**
   * Check if two users are friends
   */
  areFriends(userId1: string, userId2: string): boolean {
    const friends = this.getFriends(userId1)
    return friends.some(f => 
      f.friendId === userId2 && f.status === 'accepted'
    )
  }

  /**
   * Send friend request
   */
  sendFriendRequest(friendId: string): { success: boolean; message?: string } {
    const currentUserId = this.getCurrentUserId()
    
    if (currentUserId === friendId) {
      return { success: false, message: "Vous ne pouvez pas vous ajouter vous-même" }
    }

    if (this.areFriends(currentUserId, friendId)) {
      return { success: false, message: "Vous êtes déjà amis" }
    }

    const newFriend: Friend = {
      id: `friendship-${Date.now()}`,
      userId: currentUserId,
      friendId,
      status: 'pending',
      requestedBy: currentUserId,
      createdAt: new Date().toISOString(),
      friendInfo: {
        id: friendId,
        handle: 'unknown',
        displayName: 'Unknown User',
      }
    }

    // Get friend profile
    const friendProfile = this.getProfile(friendId)
    if (friendProfile) {
      newFriend.friendInfo = {
        id: friendProfile.id,
        handle: friendProfile.handle,
        displayName: friendProfile.displayName,
        profilePicture: friendProfile.profilePicture,
        isVerified: friendProfile.isVerified
      }
    }

    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEYS.USER_FRIENDS)
      const friends: Friend[] = stored ? JSON.parse(stored) : []
      friends.push(newFriend)
      localStorage.setItem(STORAGE_KEYS.USER_FRIENDS, JSON.stringify(friends))
    }

    return { success: true }
  }

  /**
   * Accept friend request
   */
  acceptFriendRequest(friendshipId: string): { success: boolean; message?: string } {
    if (typeof window === 'undefined') {
      return { success: false, message: "Non disponible" }
    }

    const stored = localStorage.getItem(STORAGE_KEYS.USER_FRIENDS)
    const friends: Friend[] = stored ? JSON.parse(stored) : []
    
    const friendship = friends.find(f => f.id === friendshipId)
    if (!friendship) {
      return { success: false, message: "Demande introuvable" }
    }

    if (friendship.status === 'accepted') {
      return { success: false, message: "Demande déjà acceptée" }
    }

    friendship.status = 'accepted'
    friendship.acceptedAt = new Date().toISOString()
    
    localStorage.setItem(STORAGE_KEYS.USER_FRIENDS, JSON.stringify(friends))

    // Update profile stats
    const currentProfile = this.getCurrentProfile()
    const updatedProfile = {
      ...currentProfile,
      stats: {
        ...currentProfile.stats,
        friendsCount: currentProfile.stats.friendsCount + 1
      }
    }
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(updatedProfile))

    return { success: true }
  }

  /**
   * Get chat conversations for current user
   */
  getConversations(): ChatConversation[] {
    const currentUserId = this.getCurrentUserId()
    const friends = this.getFriends()
    
    // Get messages from localStorage
    let messages: ChatMessage[] = []
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEYS.USER_MESSAGES)
      if (stored) {
        try {
          messages = JSON.parse(stored) as ChatMessage[]
        } catch {
          messages = []
        }
      }
    }

    // Add seed messages
    const seedMessages = (chatMessages as ChatMessage[]).filter(m =>
      m.senderId === currentUserId || m.recipientId === currentUserId
    )

    const allMessages = [...messages, ...seedMessages]
    
    // Group by chat (participant pair)
    const conversationsMap = new Map<string, ChatConversation>()

    friends.forEach(friend => {
      const chatId = [currentUserId, friend.friendId].sort().join('-')
      
      const chatMessagesForFriend = allMessages.filter(m => {
        const participants = [m.senderId, m.recipientId].sort()
        return participants.join('-') === chatId
      }).sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )

      const lastMessage = chatMessagesForFriend[0]
      const unreadCount = chatMessagesForFriend.filter(m => 
        m.recipientId === currentUserId && !m.isRead
      ).length

      if (chatMessagesForFriend.length > 0 || friend.status === 'accepted') {
        conversationsMap.set(chatId, {
          id: chatId,
          participantIds: [currentUserId, friend.friendId].sort() as [string, string],
          lastMessage,
          unreadCount,
          updatedAt: lastMessage?.createdAt || friend.acceptedAt || friend.createdAt,
          participantInfo: friend.friendInfo
        })
      }
    })

    return Array.from(conversationsMap.values()).sort((a, b) =>
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
  }

  /**
   * Get messages for a specific chat
   */
  getChatMessages(chatId: string): ChatMessage[] {
    const currentUserId = this.getCurrentUserId()
    
    // Get from localStorage
    let messages: ChatMessage[] = []
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEYS.USER_MESSAGES)
      if (stored) {
        try {
          messages = JSON.parse(stored) as ChatMessage[]
        } catch {
          messages = []
        }
      }
    }

    // Add seed messages
    const seedMessages = (chatMessages as ChatMessage[]).filter(m => {
      const participants = [m.senderId, m.recipientId].sort()
      return participants.join('-') === chatId
    })

    const allMessages = [...messages, ...seedMessages]
    
    // Add sender info
    return allMessages.map(msg => {
      const senderProfile = this.getProfile(msg.senderId)
      return {
        ...msg,
        senderInfo: senderProfile ? {
          id: senderProfile.id,
          handle: senderProfile.handle,
          displayName: senderProfile.displayName,
          profilePicture: senderProfile.profilePicture
        } : undefined
      }
    }).sort((a, b) => 
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    )
  }

  /**
   * Send a message
   */
  sendMessage(recipientId: string, content: string, type: 'text' | 'image' | 'video' | 'file' = 'text', mediaUrl?: string): ChatMessage {
    const currentUserId = this.getCurrentUserId()
    const currentProfile = this.getCurrentProfile()
    const chatId = [currentUserId, recipientId].sort().join('-')

    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      chatId,
      senderId: currentUserId,
      recipientId,
      content,
      type,
      mediaUrl,
      createdAt: new Date().toISOString(),
      isRead: false,
      senderInfo: {
        id: currentProfile.id,
        handle: currentProfile.handle,
        displayName: currentProfile.displayName,
        profilePicture: currentProfile.profilePicture
      }
    }

    // Save to localStorage
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEYS.USER_MESSAGES)
      const messages: ChatMessage[] = stored ? JSON.parse(stored) : []
      messages.push(newMessage)
      localStorage.setItem(STORAGE_KEYS.USER_MESSAGES, JSON.stringify(messages))
    }

    // Trigger update event
    if (typeof globalThis !== 'undefined' && globalThis.window) {
      globalThis.window.dispatchEvent(new Event('messagesUpdated'))
    }

    return newMessage
  }

  /**
   * Mark messages as read
   */
  markMessagesAsRead(chatId: string): void {
    if (typeof window === 'undefined') return

    const currentUserId = this.getCurrentUserId()
    const stored = localStorage.getItem(STORAGE_KEYS.USER_MESSAGES)
    const messages: ChatMessage[] = stored ? JSON.parse(stored) : []

    const updatedMessages = messages.map(msg => {
      if (msg.chatId === chatId && msg.recipientId === currentUserId && !msg.isRead) {
        return {
          ...msg,
          isRead: true,
          readAt: new Date().toISOString()
        }
      }
      return msg
    })

    localStorage.setItem(STORAGE_KEYS.USER_MESSAGES, JSON.stringify(updatedMessages))

    // Trigger update event
    if (typeof globalThis !== 'undefined' && globalThis.window) {
      globalThis.window.dispatchEvent(new Event('messagesUpdated'))
    }
  }
}

export const profileRepo = new ProfileRepository()

