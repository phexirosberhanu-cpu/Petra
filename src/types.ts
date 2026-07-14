export interface UserProfile {
  id: string;
  name: string;
  email: string;
  password?: string;
  phone?: string;
  address: string;
  telegram: string;
  occupation: string;
  gender: 'Male' | 'Female' | 'Other';
  age: number;
  profilePhoto: string;
  additionalPhotos: string[];
  aboutMe: string;
  isFake?: boolean;
  isReported?: boolean;
  reportsCount?: number;
  reports?: { reporterName: string; reason: string; timestamp: number }[];
  isBanned?: boolean;
}

export interface Match {
  id: string;
  user1Id: string; // The logged-in user or preseeded user
  user2Id: string; // The match
  timestamp: number;
  lastMessage?: string;
  lastMessageTime?: number;
}

export interface Message {
  id: string;
  matchId: string;
  senderId: string; // "user" or the match user's ID
  text: string;
  photoUrl?: string; // photo sharing
  timestamp: number;
}

export interface Like {
  id: string;
  senderId: string;
  receiverId: string;
  timestamp: number;
}

export interface Block {
  id: string;
  blockerId: string;
  blockedId: string;
}

export interface Report {
  id: string;
  reporterId: string;
  reportedId: string;
  reason: string;
  timestamp: number;
}

export interface AppActivityLog {
  id: string;
  type: 'login' | 'register' | 'match' | 'report' | 'block' | 'message' | 'settings';
  details: string;
  timestamp: number;
}
