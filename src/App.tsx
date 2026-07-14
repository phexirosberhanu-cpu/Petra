import React, { useState, useEffect, useRef } from "react";
import { 
  Heart, 
  X, 
  MessageCircle, 
  User, 
  Settings as SettingsIcon, 
  ShieldAlert, 
  Search, 
  SlidersHorizontal, 
  ChevronRight, 
  MapPin, 
  Briefcase, 
  Calendar, 
  Send, 
  Camera, 
  LogOut, 
  Lock, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  AlertTriangle, 
  Trash2, 
  BarChart3, 
  Users, 
  Flag, 
  Activity,
  Menu,
  ChevronLeft,
  Upload,
  UserCheck,
  Check,
  Smartphone,
  Sparkles,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { UserProfile, Match, Message, Like, Block, Report, AppActivityLog } from "./types";
import { PRESEEDED_PROFILES, PRESET_AVATARS } from "./data";

const translations = {
  en: {
    findConnection: "Find true connection near you",
    swipe: "Swipe",
    chats: "Chats",
    settings: "Settings",
    admin: "Admin Moderation",
    signIn: "Sign In",
    createAccount: "Create Account",
    emailAddress: "Email Address",
    password: "Password",
    forgotPassword: "Forgot Password?",
    noAccount: "New to Petraa?",
    fullName: "Full Name",
    age: "Age",
    gender: "Gender",
    phone: "Phone Number",
    telegram: "Telegram Username",
    occupation: "Occupation / Job",
    cityAddress: "City Address",
    aboutMe: "About Me",
    registerTitle: "Create Your Profile",
    saveChanges: "Save Profile Changes",
    changePassword: "Change Account Password",
    currentPassword: "Current Password",
    newPassword: "New Password",
    confirmNewPassword: "Confirm New Password",
    privacyControls: "Privacy & Notifications",
    goIncognito: "Go Incognito",
    hideDiscovery: "Hide your card from Discovery feeds",
    emailNotifications: "Email Notifications",
    notifyMatches: "Notify me about new matches",
    logout: "Log Out of Petraa",
    bannedMessage: "This account has been banned due to policy violations.",
    welcomeBack: "Welcome back",
    userBanned: "User has been banned/unbanned",
    like: "Like",
    skip: "Skip",
    discoverySettings: "Discovery Settings",
    searchPlaceholder: "Search by name, job, city...",
    minAge: "Min Age",
    maxAge: "Max Age",
    noProfiles: "No more profiles around you! Try expanding your filters.",
    matchesTitle: "Your Mutual Matches",
    noMatches: "No matches yet. Keep swiping!",
    typeMessage: "Type a playful message...",
    send: "Send",
    report: "Report User",
    block: "Block User",
    reportReason: "Reason for reporting",
    submitReport: "Submit Report",
    reportedTimes: "Reported times",
    systemEventFeed: "System Event Feed",
    quickAdmin: "Quick Admin Mode",
    exitAdmin: "Exit Admin",
    language: "Language",
    oromo: "Afaan Oromoo",
    english: "English",
  },
  om: {
    findConnection: "Wal-qunnamtii dhugaa si biratti argadhu",
    swipe: "Kallattii",
    chats: "Haasawa",
    settings: "Sajata",
    admin: "Bulchaa",
    signIn: "Seeni",
    createAccount: "Akkaawuntii Uumi",
    emailAddress: "Imeelii",
    password: "Jecha Icchitii",
    forgotPassword: "Jecha icchitii dagattee?",
    noAccount: "Petraa irratti haaraadha?",
    fullName: "Maqaa Guutuu",
    age: "Umrii",
    gender: "Saala",
    phone: "Lakk Bilbilaa",
    telegram: "Maqaa Telegram",
    occupation: "Hojii",
    cityAddress: "Teessoo / Magaalaa",
    aboutMe: "Waa'ee Koo",
    registerTitle: "Eenyummeessaa Keessan Uumaa",
    saveChanges: "Jijjiirama Gidduu-galeessaa Teessisi",
    changePassword: "Jecha Icchitii Jijjiiri",
    currentPassword: "Jecha Icchitii Ammee",
    newPassword: "Jecha Icchitii Haaraa",
    confirmNewPassword: "Jecha Icchitii Mirkaneessi",
    privacyControls: "Iccitii & Beeksisa",
    goIncognito: "Dhoksaadhaan Adeemi",
    hideDiscovery: "Kaardii kee Discovery irraa dhoksi",
    emailNotifications: "Beeksisa Imeelii",
    notifyMatches: "Wal-arguu haaraa irratti na beeksisi",
    logout: "Petraa irraa bahi",
    bannedMessage: "Akkaawuntii kun sababa sarbama imaammataatiin uggurameera.",
    welcomeBack: "Baga nagaan deebite",
    userBanned: "Fayyadamaan uggurameera/uggurri ka'eera",
    like: "Jaalladhu",
    skip: "Darbaddhu",
    discoverySettings: "Sajata Discovery",
    searchPlaceholder: "Maqaan, hojiin, magaalaan barbaadi...",
    minAge: "Umrii Gadi-aanaa",
    maxAge: "Umrii Ol-aanaa",
    noProfiles: "Naannoo keetti dabalata hin jiru! Sifoo bal'isi.",
    matchesTitle: "Wal-argiinsa Keessan",
    noMatches: "Hanga ammaatti wal-argiinsi hin jiru. Swaayip gochuu ittifufi!",
    typeMessage: "Ergaa taphaa barreessi...",
    send: "Ergi",
    report: "Gabaasi",
    block: "Hordofuu Dhaabi (Block)",
    reportReason: "Sababa gabaasameef",
    submitReport: "Gabaasa Ergi",
    reportedTimes: "Yeroo gabaasame",
    systemEventFeed: "Giddu-gala Taateewwan Sirnaa",
    quickAdmin: "Bulchaa Saffisaa",
    exitAdmin: "Bulchaa irraa Bahi",
    language: "Afaan",
    oromo: "Afaan Oromoo",
    english: "English",
  }
};

export default function App() {
  // --- STATE SYSTEM ---
  const [language, setLanguage] = useState<"en" | "om">(() => {
    return (localStorage.getItem("petraa_language") as "en" | "om") || "en";
  });

  const t = (key: keyof typeof translations.en) => {
    return translations[language][key] || translations.en[key] || key;
  };

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [likes, setLikes] = useState<Like[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [activityLogs, setActivityLogs] = useState<AppActivityLog[]>([]);

  // Navigation & Sub-views
  const [activeTab, setActiveTab] = useState<"swipe" | "chats" | "admin" | "settings">("swipe");
  const [authScreen, setAuthScreen] = useState<"login" | "register" | "forgot">("login");
  const [selectedChatMatch, setSelectedChatMatch] = useState<Match | null>(null);
  
  // Swipe Detail Modal / Profile Inspection
  const [inspectedProfile, setInspectedProfile] = useState<UserProfile | null>(null);

  // Swipe Stack States
  const [currentIndex, setCurrentIndex] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState<"left" | "right" | null>(null);

  // Filter & Search State
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterGender, setFilterGender] = useState<string>("All");
  const [filterAddress, setFilterAddress] = useState<string>("");
  const [filterOccupation, setFilterOccupation] = useState<string>("");
  const [filterMinAge, setFilterMinAge] = useState<number>(18);
  const [filterMaxAge, setFilterMaxAge] = useState<number>(60);

  // Match alert modal overlay
  const [newMatchCelebration, setNewMatchCelebration] = useState<{ match: Match; profile: UserProfile } | null>(null);

  // Auth Forms
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  // Registration Form
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regAddress, setRegAddress] = useState("");
  const [regTelegram, setRegTelegram] = useState("");
  const [regOccupation, setRegOccupation] = useState("");
  const [regGender, setRegGender] = useState<'Male' | 'Female' | 'Other'>("Female");
  const [regAge, setRegAge] = useState<number>(25);
  const [regProfilePhoto, setRegProfilePhoto] = useState(PRESET_AVATARS[0].url);
  const [regAdditionalPhotos, setRegAdditionalPhotos] = useState<string[]>([]);
  const [regAboutMe, setRegAboutMe] = useState("");

  // Edit Profile Form
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editAddress, setEditAddress] = useState("");
  const [editTelegram, setEditTelegram] = useState("");
  const [editOccupation, setEditOccupation] = useState("");
  const [editGender, setEditGender] = useState<'Male' | 'Female' | 'Other'>("Male");
  const [editAge, setEditAge] = useState<number>(25);
  const [editProfilePhoto, setEditProfilePhoto] = useState("");
  const [editAdditionalPhotos, setEditAdditionalPhotos] = useState<string[]>([]);
  const [editAboutMe, setEditAboutMe] = useState("");

  // Password Change
  const [settingsOldPassword, setSettingsOldPassword] = useState("");
  const [settingsNewPassword, setSettingsNewPassword] = useState("");
  const [settingsConfirmPassword, setSettingsConfirmPassword] = useState("");

  // Custom User Reporting
  const [reportModalUser, setReportModalUser] = useState<UserProfile | null>(null);
  const [reportReason, setReportReason] = useState("");

  // Quick Photo Sharing in Chat
  const [showPhotoSelectorInChat, setShowPhotoSelectorInChat] = useState(false);

  // Dynamic system time
  const [timeStr, setTimeStr] = useState("12:00 PM");

  // Notifications/Toasts
  const [toasts, setToasts] = useState<{ id: string; message: string; type: "success" | "error" | "info" }[]>([]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // --- INITIALIZATION ---
  useEffect(() => {
    // Clock update
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12;
      setTimeStr(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  // Load from LocalStorage
  useEffect(() => {
    const storedUsers = localStorage.getItem("petraa_users");
    const storedLikes = localStorage.getItem("petraa_likes");
    const storedMatches = localStorage.getItem("petraa_matches");
    const storedMessages = localStorage.getItem("petraa_messages");
    const storedBlocks = localStorage.getItem("petraa_blocks");
    const storedReports = localStorage.getItem("petraa_reports");
    const storedLogs = localStorage.getItem("petraa_logs");
    const storedSession = localStorage.getItem("petraa_session");

    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      // Default initial profiles
      setUsers(PRESEEDED_PROFILES);
      localStorage.setItem("petraa_users", JSON.stringify(PRESEEDED_PROFILES));
    }

    if (storedLikes) setLikes(JSON.parse(storedLikes));
    if (storedMatches) setMatches(JSON.parse(storedMatches));
    if (storedMessages) setMessages(JSON.parse(storedMessages));
    if (storedBlocks) setBlocks(JSON.parse(storedBlocks));
    if (storedReports) setReports(JSON.parse(storedReports));
    if (storedLogs) setActivityLogs(JSON.parse(storedLogs));

    if (storedSession) {
      try {
        setCurrentUser(JSON.parse(storedSession));
      } catch {
        setCurrentUser(null);
      }
    }
  }, []);

  // Sync to LocalStorage Helper
  const saveState = (
    updatedUsers?: UserProfile[],
    updatedLikes?: Like[],
    updatedMatches?: Match[],
    updatedMessages?: Message[],
    updatedBlocks?: Block[],
    updatedReports?: Report[],
    updatedLogs?: AppActivityLog[]
  ) => {
    if (updatedUsers) {
      setUsers(updatedUsers);
      localStorage.setItem("petraa_users", JSON.stringify(updatedUsers));
    }
    if (updatedLikes) {
      setLikes(updatedLikes);
      localStorage.setItem("petraa_likes", JSON.stringify(updatedLikes));
    }
    if (updatedMatches) {
      setMatches(updatedMatches);
      localStorage.setItem("petraa_matches", JSON.stringify(updatedMatches));
    }
    if (updatedMessages) {
      setMessages(updatedMessages);
      localStorage.setItem("petraa_messages", JSON.stringify(updatedMessages));
    }
    if (updatedBlocks) {
      setBlocks(updatedBlocks);
      localStorage.setItem("petraa_blocks", JSON.stringify(updatedBlocks));
    }
    if (updatedReports) {
      setReports(updatedReports);
      localStorage.setItem("petraa_reports", JSON.stringify(updatedReports));
    }
    if (updatedLogs) {
      setActivityLogs(updatedLogs);
      localStorage.setItem("petraa_logs", JSON.stringify(updatedLogs));
    }
  };

  // Toast notifier
  const addToast = (message: string, type: "success" | "error" | "info" = "success") => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Log Activity helper
  const logActivity = (type: AppActivityLog["type"], details: string) => {
    const newLog: AppActivityLog = {
      id: "log_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4),
      type,
      details,
      timestamp: Date.now(),
    };
    const updated = [newLog, ...activityLogs];
    saveState(undefined, undefined, undefined, undefined, undefined, undefined, updated);
  };

  // Scroll to bottom of chats
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, selectedChatMatch]);

  // --- ACTIONS ---

  // Register
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPassword || !regConfirmPassword || !regAddress || !regAge || !regOccupation) {
      addToast("Please fill in all required fields", "error");
      return;
    }
    if (regPassword !== regConfirmPassword) {
      addToast("Passwords do not match", "error");
      return;
    }
    if (users.some(u => u.email.toLowerCase() === regEmail.toLowerCase())) {
      addToast("Email is already registered", "error");
      return;
    }

    const newUser: UserProfile = {
      id: "user_" + Date.now(),
      name: regName,
      email: regEmail,
      password: regPassword,
      phone: regPhone,
      address: regAddress,
      telegram: regTelegram || "@" + regName.toLowerCase().replace(/\s+/g, "_"),
      occupation: regOccupation,
      gender: regGender,
      age: Number(regAge),
      profilePhoto: regProfilePhoto,
      additionalPhotos: regAdditionalPhotos,
      aboutMe: regAboutMe || "Hi there! I am new here on Petraa.",
    };

    const updatedUsers = [...users, newUser];
    saveState(updatedUsers);
    
    // Auto-login
    setCurrentUser(newUser);
    localStorage.setItem("petraa_session", JSON.stringify(newUser));
    logActivity("register", `New user registered: ${newUser.name} (${newUser.email})`);
    addToast("Welcome to Petraa! Profile created.", "success");
    
    // Clear registration state
    setRegName("");
    setRegEmail("");
    setRegPassword("");
    setRegConfirmPassword("");
    setRegPhone("");
    setRegAddress("");
    setRegTelegram("");
    setRegOccupation("");
    setRegAge(25);
    setRegAboutMe("");
    setRegAdditionalPhotos([]);
    setActiveTab("swipe");
  };

  // Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      addToast("Email and Password are required", "error");
      return;
    }

    // Special dev bypass
    if (loginEmail === "admin@petraa.com" && loginPassword === "admin123") {
      const adminUser: UserProfile = {
        id: "admin_user",
        name: "Admin Moderator",
        email: "admin@petraa.com",
        address: "HQ Command Center",
        telegram: "@petraa_admin",
        occupation: "Petraa Administrator",
        gender: "Other",
        age: 35,
        profilePhoto: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200",
        additionalPhotos: [],
        aboutMe: "Platform Administrator Mode",
      };
      setCurrentUser(adminUser);
      localStorage.setItem("petraa_session", JSON.stringify(adminUser));
      setActiveTab("admin");
      addToast("Logged in as Administrator", "success");
      logActivity("login", "Admin user logged into moderations panel");
      return;
    }

    const matchedUser = users.find(u => u.email.toLowerCase() === loginEmail.toLowerCase());
    if (!matchedUser) {
      addToast("User not found with this email", "error");
      return;
    }

    if (matchedUser.isBanned) {
      addToast("This account has been banned due to policy violations.", "error");
      return;
    }

    if (matchedUser.password !== loginPassword) {
      addToast("Incorrect password", "error");
      return;
    }

    setCurrentUser(matchedUser);
    localStorage.setItem("petraa_session", JSON.stringify(matchedUser));
    logActivity("login", `${matchedUser.name} logged into the app`);
    addToast(`Welcome back, ${matchedUser.name}!`, "success");
    setActiveTab("swipe");
  };

  // Logout
  const handleLogout = () => {
    if (currentUser) {
      logActivity("login", `${currentUser.name} logged out`);
    }
    setCurrentUser(null);
    localStorage.removeItem("petraa_session");
    addToast("Logged out successfully");
  };

  // Swipe Card Controls
  const getFilteredProfiles = () => {
    if (!currentUser) return [];

    // Filter out: logged in user, banned users, blocked users
    const filterSelfAndBad = users.filter(u => {
      if (u.id === currentUser.id) return false;
      if (u.isBanned) return false;
      
      // Filter out blocks
      const isBlocked = blocks.some(b => 
        (b.blockerId === currentUser.id && b.blockedId === u.id) ||
        (b.blockerId === u.id && b.blockedId === currentUser.id)
      );
      if (isBlocked) return false;

      // Filter out already liked or skipped (for simplicity we can reset loop or keep history)
      const hasLiked = likes.some(l => l.senderId === currentUser.id && l.receiverId === u.id);
      if (hasLiked) return false;

      return true;
    });

    // Apply filters
    return filterSelfAndBad.filter(u => {
      // Gender Filter
      if (filterGender !== "All" && u.gender !== filterGender) return false;
      
      // Age range
      if (u.age < filterMinAge || u.age > filterMaxAge) return false;

      // Search Query / Occupation / Address
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesQuery = 
          u.name.toLowerCase().includes(query) ||
          u.occupation.toLowerCase().includes(query) ||
          u.address.toLowerCase().includes(query) ||
          u.aboutMe.toLowerCase().includes(query);
        if (!matchesQuery) return false;
      }

      if (filterAddress && !u.address.toLowerCase().includes(filterAddress.toLowerCase())) return false;
      if (filterOccupation && !u.occupation.toLowerCase().includes(filterOccupation.toLowerCase())) return false;

      return true;
    });
  };

  const filteredProfiles = getFilteredProfiles();
  const currentProfile = filteredProfiles[currentIndex];

  const handleLike = (profileId: string) => {
    if (!currentUser) return;
    setSwipeDirection("right");

    const newLike: Like = {
      id: "like_" + Date.now(),
      senderId: currentUser.id,
      receiverId: profileId,
      timestamp: Date.now(),
    };

    const updatedLikes = [...likes, newLike];
    saveState(undefined, updatedLikes);

    // Dynamic match simulator
    // Check if the other profile already liked us OR preseeded matches simulate like-back (85% match rate for interactive preview fun)
    const isPreseeded = profileId.startsWith("match-");
    const otherLikesUs = likes.some(l => l.senderId === profileId && l.receiverId === currentUser.id);
    const shouldMatch = otherLikesUs || (isPreseeded && Math.random() < 0.85);

    if (shouldMatch) {
      const matchId = `match_${Date.now()}`;
      const newMatch: Match = {
        id: matchId,
        user1Id: currentUser.id,
        user2Id: profileId,
        timestamp: Date.now(),
        lastMessage: "Great to match with you! Send a greeting.",
        lastMessageTime: Date.now(),
      };

      const targetProfile = users.find(u => u.id === profileId)!;
      const updatedMatches = [newMatch, ...matches];
      
      // Insert initial greeting message from the match
      const initialMsgs: Message[] = [
        {
          id: `msg_init_${Date.now()}`,
          matchId: matchId,
          senderId: profileId,
          text: `Hey! Thanks for the like 😊 I saw your profile and thought we'd hit it off. What are you up to today?`,
          timestamp: Date.now() - 1000,
        },
      ];
      
      const updatedMessages = [...messages, ...initialMsgs];

      saveState(undefined, undefined, updatedMatches, updatedMessages);
      logActivity("match", `New mutual match between ${currentUser.name} and ${targetProfile.name}`);
      
      // Delay for swipe animation
      setTimeout(() => {
        setNewMatchCelebration({ match: newMatch, profile: targetProfile });
      }, 500);
    }

    setTimeout(() => {
      setSwipeDirection(null);
      setCurrentIndex(prev => prev + 1);
    }, 300);
  };

  const handleSkip = () => {
    setSwipeDirection("left");
    setTimeout(() => {
      setSwipeDirection(null);
      setCurrentIndex(prev => prev + 1);
    }, 300);
  };

  // Send Message with Gemini response simulation
  const [chatInputText, setChatInputText] = useState("");
  const [isChatSending, setIsChatSending] = useState(false);

  const handleSendMessage = async (photoUrl?: string) => {
    if (!currentUser || !selectedChatMatch) return;
    if (!chatInputText.trim() && !photoUrl) return;

    const matchId = selectedChatMatch.id;
    const matchPartnerId = selectedChatMatch.user1Id === currentUser.id 
      ? selectedChatMatch.user2Id 
      : selectedChatMatch.user1Id;
    const matchPartner = users.find(u => u.id === matchPartnerId)!;

    const userMessage: Message = {
      id: "msg_" + Date.now(),
      matchId: matchId,
      senderId: currentUser.id,
      text: chatInputText,
      photoUrl: photoUrl,
      timestamp: Date.now(),
    };

    const updatedMessages = [...messages, userMessage];

    // Update match last message
    const updatedMatches = matches.map(m => {
      if (m.id === matchId) {
        return {
          ...m,
          lastMessage: photoUrl ? "📷 Sent a photo" : chatInputText,
          lastMessageTime: Date.now(),
        };
      }
      return m;
    });

    saveState(undefined, undefined, updatedMatches, updatedMessages);
    setChatInputText("");
    setIsChatSending(true);

    // Get chat messages in this room to provide as context to Gemini
    const chatRoomMessages = updatedMessages
      .filter(m => m.matchId === matchId)
      .map(m => ({
        sender: m.senderId === currentUser.id ? "user" : "match",
        text: m.text,
      }));

    try {
      // Query Gemini API on custom Express server backend
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: chatRoomMessages,
          matchProfile: {
            name: matchPartner.name,
            age: matchPartner.age,
            job: matchPartner.occupation,
            bio: matchPartner.aboutMe,
            address: matchPartner.address,
            gender: matchPartner.gender,
            telegram: matchPartner.telegram,
          },
        }),
      });

      const data = await response.json();
      const replyText = data.reply;

      // Add match reply
      const partnerReply: Message = {
        id: "msg_reply_" + Date.now(),
        matchId: matchId,
        senderId: matchPartnerId,
        text: replyText,
        timestamp: Date.now(),
      };

      const finalMessages = [...updatedMessages, partnerReply];
      
      // Update match last message again
      const finalMatches = updatedMatches.map(m => {
        if (m.id === matchId) {
          return {
            ...m,
            lastMessage: replyText,
            lastMessageTime: Date.now(),
          };
        }
        return m;
      });

      saveState(undefined, undefined, finalMatches, finalMessages);
      logActivity("message", `Chat interactive exchange in match ${matchId}`);
    } catch (err) {
      console.error("Failed to query simulated chat API:", err);
    } finally {
      setIsChatSending(false);
    }
  };

  // Photo Select simulation in chat
  const handleSharePhoto = (url: string) => {
    handleSendMessage(url);
    setShowPhotoSelectorInChat(false);
    addToast("Photo shared in chat!", "success");
  };

  // Profile Edit
  const initEditProfileForm = () => {
    if (!currentUser) return;
    setEditName(currentUser.name);
    setEditPhone(currentUser.phone || "");
    setEditAddress(currentUser.address);
    setEditTelegram(currentUser.telegram);
    setEditOccupation(currentUser.occupation);
    setEditGender(currentUser.gender);
    setEditAge(currentUser.age);
    setEditProfilePhoto(currentUser.profilePhoto);
    setEditAdditionalPhotos(currentUser.additionalPhotos || []);
    setEditAboutMe(currentUser.aboutMe);
  };

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    const updatedUser: UserProfile = {
      ...currentUser,
      name: editName,
      phone: editPhone,
      address: editAddress,
      telegram: editTelegram,
      occupation: editOccupation,
      gender: editGender,
      age: Number(editAge),
      profilePhoto: editProfilePhoto,
      additionalPhotos: editAdditionalPhotos,
      aboutMe: editAboutMe,
    };

    const updatedUsers = users.map(u => u.id === currentUser.id ? updatedUser : u);
    saveState(updatedUsers);
    setCurrentUser(updatedUser);
    localStorage.setItem("petraa_session", JSON.stringify(updatedUser));
    logActivity("settings", `${currentUser.name} updated their profile info`);
    addToast("Profile updated successfully!", "success");
  };

  // Change Password
  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    if (currentUser.password && currentUser.password !== settingsOldPassword) {
      addToast("Current password is incorrect", "error");
      return;
    }
    if (settingsNewPassword !== settingsConfirmPassword) {
      addToast("New passwords do not match", "error");
      return;
    }
    if (settingsNewPassword.length < 4) {
      addToast("Password must be at least 4 characters long", "error");
      return;
    }

    const updatedUser = { ...currentUser, password: settingsNewPassword };
    const updatedUsers = users.map(u => u.id === currentUser.id ? updatedUser : u);
    saveState(updatedUsers);
    setCurrentUser(updatedUser);
    localStorage.setItem("petraa_session", JSON.stringify(updatedUser));
    
    setSettingsOldPassword("");
    setSettingsNewPassword("");
    setSettingsConfirmPassword("");
    addToast("Password updated successfully!", "success");
    logActivity("settings", `${currentUser.name} updated their security password`);
  };

  // Reporting / Moderation
  const handleReportUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !reportModalUser || !reportReason) return;

    const newReport: Report = {
      id: "report_" + Date.now(),
      reporterId: currentUser.id,
      reportedId: reportModalUser.id,
      reason: reportReason,
      timestamp: Date.now(),
    };

    // Update user reports counts
    const updatedUsers = users.map(u => {
      if (u.id === reportModalUser.id) {
        const currentReports = u.reports || [];
        return {
          ...u,
          reportsCount: (u.reportsCount || 0) + 1,
          reports: [...currentReports, { reporterName: currentUser.name, reason: reportReason, timestamp: Date.now() }],
          isReported: true
        };
      }
      return u;
    });

    const updatedReports = [...reports, newReport];
    saveState(updatedUsers, undefined, undefined, undefined, undefined, updatedReports);
    
    logActivity("report", `${currentUser.name} reported user ${reportModalUser.name} for: ${reportReason}`);
    addToast(`Thank you. Your report against ${reportModalUser.name} has been submitted for review.`, "info");
    
    setReportModalUser(null);
    setReportReason("");
  };

  const handleBlockUser = (blockedId: string) => {
    if (!currentUser) return;

    const newBlock: Block = {
      id: "block_" + Date.now(),
      blockerId: currentUser.id,
      blockedId: blockedId,
    };

    const updatedBlocks = [...blocks, newBlock];
    // Remove match if blocked
    const updatedMatches = matches.filter(m => 
      !((m.user1Id === currentUser.id && m.user2Id === blockedId) || 
        (m.user1Id === blockedId && m.user2Id === currentUser.id))
    );

    saveState(undefined, undefined, updatedMatches, undefined, updatedBlocks);
    addToast("User blocked. They will no longer appear in your discovery list.", "info");
    logActivity("block", `${currentUser.name} blocked user ${blockedId}`);
    
    // Close message screens
    setSelectedChatMatch(null);
    setInspectedProfile(null);
  };

  // Admin moderation actions
  const handleAdminBan = (userId: string) => {
    const targetUser = users.find(u => u.id === userId);
    if (!targetUser) return;

    const updatedUsers = users.map(u => {
      if (u.id === userId) {
        return { ...u, isBanned: !u.isBanned };
      }
      return u;
    });

    saveState(updatedUsers);
    const action = targetUser.isBanned ? "unbanned" : "banned";
    addToast(`User ${targetUser.name} has been ${action}`, "success");
    logActivity("report", `Admin ${action} user ${targetUser.name} (${targetUser.email})`);
  };

  const handleAdminDelete = (userId: string) => {
    const updatedUsers = users.filter(u => u.id !== userId);
    const updatedMatches = matches.filter(m => m.user1Id !== userId && m.user2Id !== userId);
    const updatedMessages = messages.filter(m => {
      const parentMatch = matches.find(match => match.id === m.matchId);
      return parentMatch ? (parentMatch.user1Id !== userId && parentMatch.user2Id !== userId) : true;
    });

    saveState(updatedUsers, undefined, updatedMatches, updatedMessages);
    addToast("User account removed permanently", "success");
    logActivity("report", `Admin deleted account of user ID: ${userId}`);
  };

  const handleAdminClearReports = (userId: string) => {
    const updatedUsers = users.map(u => {
      if (u.id === userId) {
        return { ...u, reportsCount: 0, reports: [], isReported: false };
      }
      return u;
    });
    saveState(updatedUsers);
    addToast("Reports dismissed for user", "success");
  };

  // Image Upload Simulate (Converts to base64)
  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>, isProfilePhoto: boolean, isAdditional: boolean = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      if (isProfilePhoto) {
        if (isAdditional) {
          setRegAdditionalPhotos(prev => [...prev, base64String]);
        } else {
          setRegProfilePhoto(base64String);
          setEditProfilePhoto(base64String);
        }
      } else {
        if (isAdditional) {
          setEditAdditionalPhotos(prev => [...prev, base64String]);
        } else {
          setEditProfilePhoto(base64String);
        }
      }
      addToast("Image uploaded successfully!", "success");
    };
    reader.readAsDataURL(file);
  };

  // Get active match partner profiles
  const getMatchPartner = (match: Match) => {
    if (!currentUser) return null;
    const partnerId = match.user1Id === currentUser.id ? match.user2Id : match.user1Id;
    return users.find(u => u.id === partnerId) || null;
  };

  const getMyMatches = () => {
    if (!currentUser) return [];
    return matches.filter(m => m.user1Id === currentUser.id || m.user2Id === currentUser.id);
  };

  // Stats calculation for Admin Panel
  const getAdminStats = () => {
    return {
      totalUsers: users.length,
      bannedUsers: users.filter(u => u.isBanned).length,
      reportedUsersCount: users.filter(u => u.isReported).length,
      matchesCount: matches.length,
      messagesCount: messages.length,
    };
  };

  const stats = getAdminStats();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between font-sans relative overflow-hidden">
      
      {/* Decorative ambient background spots */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-rose-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Toast Alert System */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 w-full max-w-sm px-4">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              className={`p-3.5 rounded-2xl shadow-xl flex items-center gap-3 text-sm font-medium border ${
                toast.type === "success" 
                  ? "bg-emerald-950/90 text-emerald-300 border-emerald-500/30" 
                  : toast.type === "error"
                  ? "bg-rose-950/90 text-rose-300 border-rose-500/30"
                  : "bg-indigo-950/90 text-indigo-300 border-indigo-500/30"
              }`}
            >
              {toast.type === "success" ? <CheckCircle2 className="w-5 h-5 flex-shrink-0" /> : <AlertTriangle className="w-5 h-5 flex-shrink-0" />}
              <span>{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Outer App Header (Web Presentation Layer) */}
      <header className="px-6 py-4 border-b border-slate-800 flex items-center justify-between z-10 bg-slate-900/80 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-tr from-rose-500 to-pink-500 p-2 rounded-2xl shadow-lg shadow-rose-500/20">
            <Heart className="w-6 h-6 text-white fill-white animate-pulse" />
          </div>
          <div>
            <span className="font-bold text-2xl tracking-tight bg-gradient-to-r from-rose-400 via-pink-400 to-rose-500 bg-clip-text text-transparent">Petraa</span>
            <span className="hidden md:inline-block ml-2.5 text-xs text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full border border-slate-700/50">Dating Framework</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Language / Afaan Selection Toggle */}
          <button
            onClick={() => {
              const val = language === "en" ? "om" : "en";
              setLanguage(val);
              localStorage.setItem("petraa_language", val);
              addToast(val === "en" ? "Language updated to English" : "Afaan gara Afaan Oromootti jijjiirameera", "success");
            }}
            className="text-xs flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-xl transition duration-200 border border-slate-700/50 font-medium cursor-pointer"
            title="Switch Language / Afaan Jijjiiri"
          >
            <span>🌐</span>
            <span className="font-semibold">{language === "en" ? "Afaan Oromoo" : "English"}</span>
          </button>

          {currentUser && (
            <div className="flex items-center gap-3 bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700/50">
              <img 
                src={currentUser.profilePhoto} 
                alt={currentUser.name} 
                className="w-8 h-8 rounded-full object-cover ring-2 ring-rose-500"
                referrerPolicy="no-referrer"
              />
              <div className="text-left hidden sm:block">
                <p className="text-xs font-semibold text-slate-200 line-clamp-1">{currentUser.name}</p>
                <p className="text-[10px] text-rose-400 font-mono tracking-wider">
                  {currentUser.id === "admin_user" ? "ADMIN" : "USER SESSION"}
                </p>
              </div>
            </div>
          )}

          {/* Quick Admin Toggle Helper for Previewer */}
          <button
            onClick={() => {
              if (currentUser?.id === "admin_user") {
                handleLogout();
              } else {
                setLoginEmail("admin@petraa.com");
                setLoginPassword("admin123");
                addToast("Filled Administrator access keys, click Login!", "info");
                setAuthScreen("login");
                setCurrentUser(null);
              }
            }}
            className="text-xs flex items-center gap-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 px-3 py-2 rounded-xl transition duration-200 border border-indigo-500/20 font-medium cursor-pointer"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>{currentUser?.id === "admin_user" ? "Exit Admin" : "Quick Admin Mode"}</span>
          </button>
        </div>
      </header>

      {/* Main Content Area: Centered Mobile Device Mockup Container */}
      <main className="flex-1 py-8 px-4 flex items-center justify-center relative overflow-y-auto max-h-[calc(100vh-140px)]">
        
        {/* The Phone Container */}
        <div id="phone-shell" className="relative w-full max-w-[410px] h-[780px] bg-slate-950 rounded-[50px] shadow-2xl shadow-black border-[12px] border-slate-800 overflow-hidden flex flex-col">
          
          {/* Phone Status Bar Accent */}
          <div className="absolute top-0 inset-x-0 h-11 bg-slate-950 flex items-center justify-between px-8 z-30 select-none pointer-events-none">
            <span className="text-xs font-medium text-slate-300 font-sans tracking-tight">{timeStr}</span>
            {/* Phone Notch */}
            <div className="w-32 h-5.5 bg-slate-950 rounded-b-2xl absolute left-1/2 -translate-x-1/2 top-0" />
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-slate-300" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.9-1.9C9.07 19.58 10.48 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 15c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/>
              </svg>
              <div className="w-5.5 h-3 border border-slate-400 rounded-sm p-0.5 flex items-center">
                <div className="h-full w-4 bg-slate-300 rounded-2xs" />
              </div>
            </div>
          </div>

          {/* Virtual Content inside Phone Frame */}
          <div className="flex-1 pt-11 flex flex-col h-full overflow-hidden bg-slate-950 relative">
            
            {/* NO SESSION: LOGIN & REGISTRATION SCREENS */}
            {!currentUser ? (
              <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col justify-center">
                
                {/* Brand Showcase */}
                <div className="text-center mb-8">
                  <div className="inline-block bg-gradient-to-tr from-rose-500 to-pink-500 p-4 rounded-[26px] shadow-xl shadow-rose-500/20 mb-4">
                    <Heart className="w-10 h-10 text-white fill-white" />
                  </div>
                  <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-rose-400 via-pink-400 to-rose-500 bg-clip-text text-transparent">Petraa</h1>
                  <p className="text-slate-400 text-sm mt-1 font-medium">{t("findConnection")}</p>
                </div>

                {/* LOGIN SCREEN */}
                {authScreen === "login" && (
                  <motion.form 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onSubmit={handleLogin} 
                    className="space-y-4"
                  >
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">{t("emailAddress")}</label>
                      <div className="relative">
                        <input 
                          type="email" 
                          value={loginEmail}
                          onChange={e => setLoginEmail(e.target.value)}
                          placeholder="e.g. peter@example.com"
                          className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-3.5 px-4 text-slate-100 text-sm focus:outline-none focus:border-rose-500 transition"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">{t("password")}</label>
                      <div className="relative">
                        <input 
                          type={showPassword ? "text" : "password"} 
                          value={loginPassword}
                          onChange={e => setLoginPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-3.5 pl-4 pr-11 text-slate-100 text-sm focus:outline-none focus:border-rose-500 transition"
                        />
                        <button 
                          type="button" 
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                        >
                          {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <button 
                        type="button"
                        onClick={() => setAuthScreen("forgot")}
                        className="text-xs font-semibold text-rose-400 hover:text-rose-300 transition"
                      >
                        {t("forgotPassword")}
                      </button>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 font-semibold text-white shadow-lg shadow-rose-500/20 active:scale-[0.98] transition cursor-pointer"
                    >
                      {t("signIn")}
                    </button>

                    <div className="text-center pt-4 border-t border-slate-900">
                      <p className="text-xs text-slate-400">
                        {t("noAccount")}{" "}
                        <button 
                          type="button"
                          onClick={() => {
                            setAuthScreen("register");
                            // Set initial preset avatar just in case
                            setRegProfilePhoto(PRESET_AVATARS[0].url);
                          }}
                          className="text-rose-400 font-bold hover:underline"
                        >
                          {t("createAccount")}
                        </button>
                      </p>
                    </div>
                  </motion.form>
                )}

                {/* FORGOT PASSWORD SCREEN */}
                {authScreen === "forgot" && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4"
                  >
                    <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 text-center space-y-2">
                      <Lock className="w-8 h-8 text-rose-400 mx-auto" />
                      <h3 className="text-sm font-semibold text-slate-200">Reset Your Password</h3>
                      <p className="text-xs text-slate-400">
                        Enter your registration email below and we will simulate password verification helper.
                      </p>
                    </div>

                    <input 
                      type="email" 
                      placeholder="Enter your email"
                      className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-3.5 px-4 text-slate-100 text-sm focus:outline-none focus:border-rose-500 transition"
                    />

                    <button 
                      onClick={() => {
                        addToast("Password recovery link sent! (Mock verification)", "success");
                        setAuthScreen("login");
                      }}
                      className="w-full py-3.5 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-semibold text-sm cursor-pointer"
                    >
                      Send Password Link
                    </button>

                    <button 
                      onClick={() => setAuthScreen("login")}
                      className="w-full text-center text-xs text-slate-400 font-semibold hover:text-slate-200 block"
                    >
                      Back to Sign In
                    </button>
                  </motion.div>
                )}

                {/* USER REGISTRATION SCREEN */}
                {authScreen === "register" && (
                  <motion.form 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onSubmit={handleRegister}
                    className="space-y-4 text-left overflow-y-auto max-h-[640px] pr-1.5"
                  >
                    <h2 className="text-xl font-bold text-slate-100 mb-2">Create Your Profile</h2>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Full Name *</label>
                      <input 
                        type="text" 
                        required
                        value={regName}
                        onChange={e => setRegName(e.target.value)}
                        placeholder="Peter Parker"
                        className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-2.5 px-4 text-slate-100 text-sm focus:outline-none focus:border-rose-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Age *</label>
                        <input 
                          type="number" 
                          required
                          min={18}
                          max={99}
                          value={regAge}
                          onChange={e => setRegAge(Number(e.target.value))}
                          className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-2.5 px-4 text-slate-100 text-sm focus:outline-none focus:border-rose-500"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Gender *</label>
                        <select 
                          value={regGender}
                          onChange={e => setRegGender(e.target.value as any)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-2.5 px-4 text-slate-100 text-sm focus:outline-none focus:border-rose-500"
                        >
                          <option value="Female">Female</option>
                          <option value="Male">Male</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Email Address *</label>
                      <input 
                        type="email" 
                        required
                        value={regEmail}
                        onChange={e => setRegEmail(e.target.value)}
                        placeholder="peter@gmail.com"
                        className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-2.5 px-4 text-slate-100 text-sm focus:outline-none focus:border-rose-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Password *</label>
                        <input 
                          type="password" 
                          required
                          value={regPassword}
                          onChange={e => setRegPassword(e.target.value)}
                          placeholder="••••••"
                          className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-2.5 px-4 text-slate-100 text-sm focus:outline-none focus:border-rose-500"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Confirm Pass *</label>
                        <input 
                          type="password" 
                          required
                          value={regConfirmPassword}
                          onChange={e => setRegConfirmPassword(e.target.value)}
                          placeholder="••••••"
                          className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-2.5 px-4 text-slate-100 text-sm focus:outline-none focus:border-rose-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Phone Number</label>
                        <input 
                          type="text" 
                          value={regPhone}
                          onChange={e => setRegPhone(e.target.value)}
                          placeholder="+1 (555) 234-1234"
                          className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-2.5 px-4 text-slate-100 text-sm focus:outline-none focus:border-rose-500"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Telegram Username</label>
                        <input 
                          type="text" 
                          value={regTelegram}
                          onChange={e => setRegTelegram(e.target.value)}
                          placeholder="@peter_parker"
                          className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-2.5 px-4 text-slate-100 text-sm focus:outline-none focus:border-rose-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Occupation / Job *</label>
                      <input 
                        type="text" 
                        required
                        value={regOccupation}
                        onChange={e => setRegOccupation(e.target.value)}
                        placeholder="e.g. Photographer, Student, Baker"
                        className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-2.5 px-4 text-slate-100 text-sm focus:outline-none focus:border-rose-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">City Address *</label>
                      <input 
                        type="text" 
                        required
                        value={regAddress}
                        onChange={e => setRegAddress(e.target.value)}
                        placeholder="e.g. New York, NY"
                        className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-2.5 px-4 text-slate-100 text-sm focus:outline-none focus:border-rose-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">About Me</label>
                      <textarea 
                        value={regAboutMe}
                        onChange={e => setRegAboutMe(e.target.value)}
                        placeholder="Tell others about yourself..."
                        rows={2}
                        className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-2.5 px-4 text-slate-100 text-sm focus:outline-none focus:border-rose-500 resize-none"
                      />
                    </div>

                    {/* PHOTO SELECTION / UPLOAD FOR REGISTER */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Profile Photo *</label>
                      
                      <div className="flex gap-3 items-center">
                        <img 
                          src={regProfilePhoto} 
                          alt="Reg photo" 
                          className="w-16 h-16 rounded-2xl object-cover ring-2 ring-rose-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 space-y-1.5">
                          {/* File input */}
                          <label className="flex items-center gap-2 justify-center py-2 bg-slate-900 border border-dashed border-slate-700 hover:border-rose-500 rounded-xl cursor-pointer text-xs text-slate-300 transition">
                            <Upload className="w-3.5 h-3.5 text-slate-400" />
                            <span>Upload Photo File</span>
                            <input 
                              type="file" 
                              accept="image/*"
                              onChange={e => handleImageFileChange(e, true, false)}
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>

                      {/* Select from presets instead */}
                      <div>
                        <p className="text-[10px] font-semibold text-slate-500 uppercase mb-1">Or Pick From Preset Avatars</p>
                        <div className="flex gap-1.5 overflow-x-auto py-1 pr-1">
                          {PRESET_AVATARS.map((av, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setRegProfilePhoto(av.url)}
                              className={`relative rounded-lg overflow-hidden w-9 h-9 flex-shrink-0 border-2 ${
                                regProfilePhoto === av.url ? "border-rose-500 scale-95" : "border-transparent"
                              }`}
                            >
                              <img src={av.url} alt="preset" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Register Submit */}
                    <button 
                      type="submit"
                      className="w-full py-3.5 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-2xl shadow-lg cursor-pointer"
                    >
                      Create Petraa Account
                    </button>

                    <button 
                      type="button"
                      onClick={() => setAuthScreen("login")}
                      className="w-full text-center text-xs text-slate-400 font-semibold hover:text-slate-200 pb-4 block"
                    >
                      Already have an account? Sign In
                    </button>
                  </motion.form>
                )}
              </div>
            ) : (
              
              // LOGGED IN SCREENS (SWIPE, CHATS, ADMIN, SETTINGS)
              <div className="flex-1 flex flex-col overflow-hidden h-full">
                
                {/* IN-APP INNER HEADER */}
                <div className="px-5 py-3.5 border-b border-slate-900 flex items-center justify-between bg-slate-950/90 z-20">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-rose-400 to-pink-500 bg-clip-text text-transparent">Petraa</span>
                    {currentUser.id === "admin_user" && (
                      <span className="bg-rose-950 text-rose-400 border border-rose-900/60 text-[9px] px-1.5 py-0.5 font-bold uppercase rounded-md tracking-wider">MOD</span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {activeTab === "swipe" && (
                      <button 
                        onClick={() => setShowFilters(!showFilters)}
                        className={`p-2 rounded-xl border transition cursor-pointer ${
                          showFilters || filterGender !== "All" || filterAddress
                            ? "bg-rose-950 text-rose-400 border-rose-900"
                            : "bg-slate-900 text-slate-400 border-slate-800"
                        }`}
                        title="Filters & Search"
                      >
                        <SlidersHorizontal className="w-4 h-4" />
                      </button>
                    )}

                    {/* Quick indicator of matches */}
                    {activeTab === "swipe" && getMyMatches().length > 0 && (
                      <button 
                        onClick={() => setActiveTab("chats")}
                        className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 rounded-xl px-2.5 py-1.5 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>{getMyMatches().length}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* ACTIVE CONTENT VIEW */}
                <div className="flex-1 overflow-hidden flex flex-col relative">

                  {/* 1. SWIPE / DISCOVERY SCREEN */}
                  {activeTab === "swipe" && (
                    <div className="flex-1 flex flex-col overflow-hidden p-4">
                      
                      {/* Search & Filter Drawer inside phone */}
                      <AnimatePresence>
                        {showFilters && (
                          <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="bg-slate-900 border border-slate-800 rounded-3xl p-4 mb-3 space-y-3 overflow-hidden text-left"
                          >
                            <div className="relative">
                              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                              <input 
                                type="text"
                                value={searchQuery}
                                onChange={e => {
                                  setSearchQuery(e.target.value);
                                  setCurrentIndex(0); // reset stack
                                }}
                                placeholder="Search by name, bio, job..."
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-9 pr-4 text-xs text-slate-200 focus:outline-none focus:border-rose-500"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-2 text-xs">
                              <div className="space-y-1">
                                <label className="text-slate-400 uppercase tracking-wider font-semibold text-[9px]">Gender</label>
                                <select 
                                  value={filterGender}
                                  onChange={e => {
                                    setFilterGender(e.target.value);
                                    setCurrentIndex(0);
                                  }}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-300 focus:outline-none"
                                >
                                  <option value="All">All Genders</option>
                                  <option value="Female">Female</option>
                                  <option value="Male">Male</option>
                                  <option value="Other">Other</option>
                                </select>
                              </div>
                              <div className="space-y-1">
                                <label className="text-slate-400 uppercase tracking-wider font-semibold text-[9px]">City/Address</label>
                                <input 
                                  type="text"
                                  value={filterAddress}
                                  onChange={e => {
                                    setFilterAddress(e.target.value);
                                    setCurrentIndex(0);
                                  }}
                                  placeholder="e.g. Seattle"
                                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-300 focus:outline-none text-xs"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2 text-xs">
                              <div className="space-y-1">
                                <label className="text-slate-400 uppercase tracking-wider font-semibold text-[9px]">Occupation</label>
                                <input 
                                  type="text"
                                  value={filterOccupation}
                                  onChange={e => {
                                    setFilterOccupation(e.target.value);
                                    setCurrentIndex(0);
                                  }}
                                  placeholder="e.g. Designer"
                                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-300 focus:outline-none text-xs"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-slate-400 uppercase tracking-wider font-semibold text-[9px]">Age Range</label>
                                <div className="flex items-center gap-1">
                                  <input 
                                    type="number"
                                    value={filterMinAge}
                                    onChange={e => {
                                      setFilterMinAge(Number(e.target.value));
                                      setCurrentIndex(0);
                                    }}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-1.5 text-center text-slate-300 text-xs"
                                  />
                                  <span>-</span>
                                  <input 
                                    type="number"
                                    value={filterMaxAge}
                                    onChange={e => {
                                      setFilterMaxAge(Number(e.target.value));
                                      setCurrentIndex(0);
                                    }}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-1.5 text-center text-slate-300 text-xs"
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="flex justify-between items-center pt-1">
                              <span className="text-[10px] text-slate-400">Found {filteredProfiles.length} potential matches</span>
                              <button 
                                onClick={() => {
                                  setSearchQuery("");
                                  setFilterGender("All");
                                  setFilterAddress("");
                                  setFilterOccupation("");
                                  setFilterMinAge(18);
                                  setFilterMaxAge(60);
                                  setCurrentIndex(0);
                                }}
                                className="text-[10px] font-bold text-rose-400 hover:underline"
                              >
                                Reset Filters
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* SWIPE CARD CONTAINER */}
                      <div className="flex-1 relative flex items-center justify-center overflow-hidden">
                        
                        {currentProfile ? (
                          <div className="w-full h-full relative">
                            
                            <AnimatePresence mode="popLayout">
                              <motion.div
                                key={currentProfile.id}
                                initial={{ scale: 0.95, opacity: 0 }}
                                animate={{ 
                                  scale: 1, 
                                  opacity: 1,
                                  x: swipeDirection === "left" ? -400 : swipeDirection === "right" ? 400 : 0,
                                  rotate: swipeDirection === "left" ? -15 : swipeDirection === "right" ? 15 : 0,
                                }}
                                transition={{ type: "spring", stiffness: 260, damping: 25 }}
                                className="w-full h-full rounded-[32px] overflow-hidden bg-slate-900 border border-slate-800 shadow-xl flex flex-col relative cursor-pointer"
                                onClick={() => setInspectedProfile(currentProfile)}
                              >
                                {/* Swipe Indicator Overlays */}
                                {swipeDirection === "right" && (
                                  <div className="absolute top-10 left-10 z-30 border-4 border-emerald-500 text-emerald-500 font-bold uppercase tracking-widest text-3xl px-4 py-1.5 rounded-xl rotate-[-12deg] bg-slate-950/75 select-none">
                                    LIKE
                                  </div>
                                )}
                                {swipeDirection === "left" && (
                                  <div className="absolute top-10 right-10 z-30 border-4 border-rose-500 text-rose-500 font-bold uppercase tracking-widest text-3xl px-4 py-1.5 rounded-xl rotate-[12deg] bg-slate-950/75 select-none">
                                    SKIP
                                  </div>
                                )}

                                {/* Main Profile Photo */}
                                <div className="flex-1 w-full h-full relative overflow-hidden group">
                                  <img 
                                    src={currentProfile.profilePhoto} 
                                    alt={currentProfile.name}
                                    className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
                                    referrerPolicy="no-referrer"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                                  
                                  {/* Quick Badges */}
                                  <div className="absolute top-4 left-4 flex gap-1.5">
                                    <span className="bg-slate-950/70 text-slate-200 text-[10px] font-bold tracking-wide px-2.5 py-1 rounded-full backdrop-blur-md border border-slate-800">
                                      {currentProfile.gender}
                                    </span>
                                    <span className="bg-slate-950/70 text-slate-200 text-[10px] font-bold tracking-wide px-2.5 py-1 rounded-full backdrop-blur-md border border-slate-800 flex items-center gap-1">
                                      <MapPin className="w-2.5 h-2.5 text-rose-500" />
                                      {currentProfile.address}
                                    </span>
                                  </div>

                                  {/* Info Area Overlayed at bottom of card */}
                                  <div className="absolute bottom-0 inset-x-0 p-5 space-y-2 text-left">
                                    <div className="flex items-baseline gap-2">
                                      <h2 className="text-2xl font-bold text-white tracking-tight">{currentProfile.name}</h2>
                                      <span className="text-xl font-bold text-rose-400">{currentProfile.age}</span>
                                    </div>
                                    
                                    <p className="text-slate-300 text-xs font-medium flex items-center gap-1">
                                      <Briefcase className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                                      <span>{currentProfile.occupation}</span>
                                    </p>

                                    <p className="text-slate-300 text-xs line-clamp-2 leading-relaxed">
                                      {currentProfile.aboutMe}
                                    </p>

                                    <div className="pt-2 text-[10px] font-bold text-rose-400 flex items-center gap-1 uppercase tracking-wider">
                                      <Sparkles className="w-3.5 h-3.5 text-rose-500" />
                                      <span>Tap card to view full gallery</span>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            </AnimatePresence>

                            {/* Floating Actions Overlayed */}
                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-6 z-20">
                              <button 
                                onClick={handleSkip}
                                className="bg-slate-950/90 text-rose-500 hover:bg-slate-900 border border-slate-800 hover:border-rose-500/40 p-4 rounded-full shadow-lg active:scale-95 transition cursor-pointer"
                                title="Skip"
                              >
                                <X className="w-7 h-7" />
                              </button>
                              
                              <button 
                                onClick={() => handleLike(currentProfile.id)}
                                className="bg-gradient-to-tr from-rose-500 to-pink-500 text-white hover:opacity-90 p-5 rounded-full shadow-lg active:scale-95 transition cursor-pointer hover:shadow-rose-500/20"
                                title="Like"
                              >
                                <Heart className="w-8 h-8 fill-white" />
                              </button>
                            </div>

                          </div>
                        ) : (
                          // END OF DECK
                          <div className="text-center py-12 px-6 bg-slate-900 border border-slate-800 rounded-[32px] space-y-4 max-w-sm">
                            <div className="w-16 h-16 rounded-full bg-slate-850 flex items-center justify-center mx-auto border border-slate-800">
                              <Sparkles className="w-8 h-8 text-rose-400" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-200">No More Profiles Around</h3>
                            <p className="text-xs text-slate-400 leading-relaxed">
                              You've seen everyone matching your current filters. Try resetting filters or expanding your age range to find more connections.
                            </p>
                            <button 
                              onClick={() => {
                                setCurrentIndex(0);
                                setSearchQuery("");
                                setFilterGender("All");
                                setFilterAddress("");
                                setFilterOccupation("");
                                setFilterMinAge(18);
                                setFilterMaxAge(60);
                                addToast("Deck reshuffled and reset!", "info");
                              }}
                              className="bg-slate-800 hover:bg-slate-700 text-rose-400 border border-slate-700 text-xs font-bold py-2.5 px-5 rounded-2xl transition cursor-pointer"
                            >
                              Reshuffle Deck
                            </button>
                          </div>
                        )}

                      </div>
                    </div>
                  )}

                  {/* 2. CHATS & MATCHES LIST VIEW */}
                  {activeTab === "chats" && !selectedChatMatch && (
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                      
                      {/* Active Matches grid (Matches who haven't chatted yet) */}
                      <div>
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">Your Mutual Matches</h3>
                        {getMyMatches().length === 0 ? (
                          <div className="bg-slate-900/50 rounded-2xl p-4 text-center border border-slate-900/40">
                            <p className="text-xs text-slate-500">Keep swiping to get mutual matches!</p>
                          </div>
                        ) : (
                          <div className="flex gap-3 overflow-x-auto py-1">
                            {getMyMatches().map(match => {
                              const partner = getMatchPartner(match);
                              if (!partner) return null;
                              return (
                                <button
                                  key={match.id}
                                  onClick={() => setSelectedChatMatch(match)}
                                  className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer"
                                >
                                  <div className="relative">
                                    <img 
                                      src={partner.profilePhoto} 
                                      alt={partner.name}
                                      className="w-14 h-14 rounded-full object-cover ring-2 ring-rose-500/80"
                                      referrerPolicy="no-referrer"
                                    />
                                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full ring-2 ring-slate-950" />
                                  </div>
                                  <span className="text-[10px] font-semibold text-slate-300 max-w-[64px] truncate">{partner.name.split(" ")[0]}</span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Chats Conversation List */}
                      <div className="space-y-2">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Conversations</h3>
                        
                        {getMyMatches().length === 0 ? (
                          <div className="py-12 text-center text-slate-500 space-y-2 bg-slate-900/20 border border-dashed border-slate-800/60 rounded-3xl">
                            <MessageCircle className="w-8 h-8 mx-auto text-slate-700" />
                            <p className="text-xs">No active chats. Start likes to match!</p>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            {getMyMatches().map(match => {
                              const partner = getMatchPartner(match);
                              if (!partner) return null;
                              
                              // Get last message in state
                              const roomMessages = messages.filter(m => m.matchId === match.id);
                              const lastMsg = roomMessages[roomMessages.length - 1];

                              return (
                                <button
                                  key={match.id}
                                  onClick={() => setSelectedChatMatch(match)}
                                  className="w-full flex items-center gap-3.5 p-3 rounded-2xl bg-slate-900/60 hover:bg-slate-900 hover:translate-x-1 border border-slate-900 hover:border-slate-800/80 transition cursor-pointer text-left"
                                >
                                  <img 
                                    src={partner.profilePhoto} 
                                    alt={partner.name}
                                    className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                                    referrerPolicy="no-referrer"
                                  />
                                  <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-baseline mb-0.5">
                                      <h4 className="text-xs font-bold text-slate-200 truncate">{partner.name}</h4>
                                      <span className="text-[9px] text-slate-500 font-mono">
                                        {lastMsg ? new Date(lastMsg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Just now"}
                                      </span>
                                    </div>
                                    <p className="text-[11px] text-slate-400 truncate leading-relaxed">
                                      {lastMsg ? lastMsg.text : match.lastMessage}
                                    </p>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                    </div>
                  )}

                  {/* 3. ACTIVE CHAT MESSAGE SCREEN */}
                  {activeTab === "chats" && selectedChatMatch && (
                    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-950">
                      
                      {/* Chat Room Header */}
                      {(() => {
                        const partner = getMatchPartner(selectedChatMatch);
                        if (!partner) return null;
                        return (
                          <div className="px-4 py-3 border-b border-slate-900 bg-slate-950 flex items-center justify-between z-10">
                            <div className="flex items-center gap-2.5 text-left">
                              <button 
                                onClick={() => setSelectedChatMatch(null)}
                                className="p-1 text-slate-400 hover:text-slate-200 cursor-pointer"
                              >
                                <ChevronLeft className="w-6 h-6" />
                              </button>

                              <img 
                                src={partner.profilePhoto} 
                                alt={partner.name}
                                className="w-10 h-10 rounded-full object-cover cursor-pointer hover:opacity-90"
                                onClick={() => setInspectedProfile(partner)}
                                referrerPolicy="no-referrer"
                              />

                              <div>
                                <h4 
                                  className="text-xs font-bold text-slate-200 cursor-pointer hover:underline"
                                  onClick={() => setInspectedProfile(partner)}
                                >
                                  {partner.name}
                                </h4>
                                <span className="text-[10px] text-emerald-400 font-medium">Online (AI Assisted)</span>
                              </div>
                            </div>

                            {/* Dropdown Options */}
                            <div className="flex gap-1">
                              <button 
                                onClick={() => setReportModalUser(partner)}
                                className="p-1.5 text-slate-500 hover:text-rose-400 transition cursor-pointer"
                                title="Report User"
                              >
                                <Flag className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => handleBlockUser(partner.id)}
                                className="p-1.5 text-slate-500 hover:text-rose-400 transition cursor-pointer"
                                title="Block User"
                              >
                                <X className="w-4.5 h-4.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })()}

                      {/* Chat Messages Scrolling List */}
                      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 flex flex-col">
                        {messages
                          .filter(m => m.matchId === selectedChatMatch.id)
                          .map(msg => {
                            const isMe = msg.senderId === currentUser.id;
                            return (
                              <div 
                                key={msg.id}
                                className={`flex flex-col max-w-[80%] ${isMe ? "self-end items-end" : "self-start items-start"}`}
                              >
                                {msg.photoUrl && (
                                  <div className="mb-1 rounded-2xl overflow-hidden border border-slate-800 max-w-[200px]">
                                    <img src={msg.photoUrl} alt="shared pic" className="w-full object-cover" />
                                  </div>
                                )}
                                <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                                  isMe 
                                    ? "bg-rose-500 text-white rounded-tr-none text-left" 
                                    : "bg-slate-900 text-slate-200 rounded-tl-none text-left"
                                }`}>
                                  {msg.text}
                                </div>
                                <span className="text-[9px] text-slate-500 font-mono mt-1">
                                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </div>
                            );
                          })}
                        
                        {/* Interactive Gemini typing indicator */}
                        {isChatSending && (
                          <div className="self-start flex flex-col items-start max-w-[80%]">
                            <div className="p-3 bg-slate-900 text-slate-400 rounded-2xl rounded-tl-none flex items-center gap-1">
                              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                          </div>
                        )}

                        <div ref={chatEndRef} />
                      </div>

                      {/* Photo Selector Dialog */}
                      {showPhotoSelectorInChat && (
                        <div className="absolute inset-x-0 bottom-[64px] bg-slate-900 border-t border-slate-800 p-3 z-30 space-y-2">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider text-left">Share a Photo</p>
                          <div className="flex gap-2 overflow-x-auto pb-1.5">
                            {[
                              "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=200", // books
                              "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=200", // cozy cafe
                              "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=200", // vinyl records
                              "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=200", // sunset hike
                            ].map((url, i) => (
                              <button
                                key={i}
                                onClick={() => handleSharePhoto(url)}
                                className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 hover:opacity-80 transition cursor-pointer"
                              >
                                <img src={url} alt="pic preset" className="w-full h-full object-cover" />
                              </button>
                            ))}
                          </div>
                          <button 
                            onClick={() => setShowPhotoSelectorInChat(false)}
                            className="w-full text-center text-xs py-1 text-slate-400 hover:text-slate-200"
                          >
                            Cancel
                          </button>
                        </div>
                      )}

                      {/* Chat Input Dock */}
                      <div className="p-3 border-t border-slate-900 bg-slate-950 flex items-center gap-2">
                        <button 
                          onClick={() => setShowPhotoSelectorInChat(!showPhotoSelectorInChat)}
                          className="p-2.5 bg-slate-900 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-xl transition cursor-pointer"
                          title="Share Photo"
                        >
                          <Camera className="w-5 h-5" />
                        </button>
                        
                        <input 
                          type="text"
                          value={chatInputText}
                          onChange={e => setChatInputText(e.target.value)}
                          onKeyDown={e => e.key === "Enter" && handleSendMessage()}
                          placeholder="Type a playful message..."
                          className="flex-1 bg-slate-900 text-slate-100 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-rose-500"
                        />

                        <button 
                          onClick={() => handleSendMessage()}
                          className="p-2.5 bg-rose-500 hover:bg-rose-600 text-white rounded-xl transition cursor-pointer"
                          title="Send Message"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>

                    </div>
                  )}

                  {/* 4. ADMIN PANEL SCREEN */}
                  {activeTab === "admin" && (
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 text-left">
                      
                      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                        <ShieldAlert className="w-5 h-5 text-indigo-400" />
                        <h2 className="text-base font-bold text-slate-100">Petraa Admin Moderation</h2>
                      </div>

                      {/* Statistics Cards Grid */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800">
                          <p className="text-[10px] uppercase text-slate-500 font-semibold tracking-wider">Total Users</p>
                          <div className="flex items-baseline gap-1.5 mt-1">
                            <span className="text-xl font-extrabold text-slate-100">{stats.totalUsers}</span>
                            <span className="text-[10px] text-emerald-400">Live</span>
                          </div>
                        </div>
                        <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800">
                          <p className="text-[10px] uppercase text-slate-500 font-semibold tracking-wider">Mutual Matches</p>
                          <div className="flex items-baseline gap-1.5 mt-1">
                            <span className="text-xl font-extrabold text-rose-400">{stats.matchesCount}</span>
                            <span className="text-[10px] text-slate-400">chats</span>
                          </div>
                        </div>
                        <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 col-span-2">
                          <p className="text-[10px] uppercase text-slate-500 font-semibold tracking-wider">Reported Accounts</p>
                          <div className="flex items-baseline gap-1.5 mt-1">
                            <span className="text-xl font-extrabold text-rose-500">{stats.reportedUsersCount}</span>
                            <span className="text-xs text-rose-400 font-semibold">Requires Action</span>
                          </div>
                        </div>
                      </div>

                      {/* Reported Users Module */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Report Reviews</h3>
                          <span className="text-[10px] bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-full font-bold">Policy violations</span>
                        </div>

                        {users.filter(u => u.isReported).length === 0 ? (
                          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-4 text-center">
                            <p className="text-xs text-slate-500">No pending profiles reported! 😇</p>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {users.filter(u => u.isReported).map(u => (
                              <div key={u.id} className="bg-slate-900 border border-slate-800/80 rounded-2xl p-3 space-y-2">
                                <div className="flex items-center gap-2.5">
                                  <img src={u.profilePhoto} alt="mod" className="w-9 h-9 rounded-full object-cover" />
                                  <div className="flex-1 min-w-0">
                                    <h4 className="text-xs font-bold text-slate-200 truncate">{u.name}</h4>
                                    <p className="text-[10px] text-rose-400">Reported ({u.reportsCount || 0} times)</p>
                                  </div>
                                </div>

                                <div className="bg-slate-950 p-2 rounded-xl text-[10px] text-slate-400 space-y-1">
                                  <p className="font-semibold text-slate-300">Latest Reason:</p>
                                  <p className="italic">"{u.reports?.[u.reports.length - 1]?.reason || "No detail provided"}"</p>
                                </div>

                                <div className="flex gap-2">
                                  <button
                                    onClick={() => handleAdminBan(u.id)}
                                    className={`flex-1 py-1.5 rounded-xl text-[10px] font-bold cursor-pointer ${
                                      u.isBanned 
                                        ? "bg-slate-800 text-slate-300" 
                                        : "bg-rose-500/20 text-rose-400 hover:bg-rose-500/30"
                                    }`}
                                  >
                                    {u.isBanned ? "Unban Account" : "Ban Account"}
                                  </button>
                                  <button
                                    onClick={() => handleAdminClearReports(u.id)}
                                    className="px-2 py-1.5 bg-slate-800 hover:bg-slate-750 text-slate-300 text-[10px] font-bold rounded-xl cursor-pointer"
                                  >
                                    Dismiss
                                  </button>
                                  <button
                                    onClick={() => handleAdminDelete(u.id)}
                                    className="p-1.5 bg-slate-950 hover:bg-slate-900 text-rose-500 rounded-xl cursor-pointer"
                                    title="Delete Permanently"
                                  >
                                    <Trash2 className="w-4.5 h-4.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Simulated Activity Logs Dashboard */}
                      <div className="space-y-2">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">System Event Feed</h3>
                        <div className="bg-slate-950 rounded-2xl border border-slate-900 p-3 h-48 overflow-y-auto font-mono text-[10px] text-slate-300 space-y-2">
                          {activityLogs.length === 0 ? (
                            <p className="text-slate-600 italic">No events generated yet.</p>
                          ) : (
                            activityLogs.map(log => (
                              <div key={log.id} className="border-b border-slate-900 pb-1 flex justify-between gap-1.5">
                                <span className="text-indigo-400 flex-shrink-0">[{new Date(log.timestamp).toLocaleTimeString([], { hour12: false })}]</span>
                                <span className="flex-1 break-all text-slate-300">{log.details}</span>
                              </div>
                            ))
                          )}
                        </div>
                      </div>

                    </div>
                  )}

                  {/* 5. SETTINGS SCREEN */}
                  {activeTab === "settings" && (
                    <div className="flex-1 overflow-y-auto p-4 space-y-5 text-left">
                      
                      {/* My profile summary card */}
                      <div className="bg-gradient-to-tr from-slate-900 to-slate-950 p-4 rounded-3xl border border-slate-800 flex items-center gap-4">
                        <img 
                          src={currentUser.profilePhoto} 
                          alt={currentUser.name} 
                          className="w-16 h-16 rounded-2xl object-cover ring-2 ring-rose-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-extrabold text-slate-100 truncate">{currentUser.name}</h3>
                          <p className="text-xs text-slate-400">{currentUser.occupation}</p>
                          <span className="inline-block mt-1 bg-rose-500/10 text-rose-400 text-[10px] px-2 py-0.5 font-bold uppercase rounded-md tracking-wider">
                            {currentUser.age} • {currentUser.gender}
                          </span>
                        </div>
                      </div>

                      {/* EDIT PROFILE COLLAPSIBLE FORM */}
                      <div className="space-y-3">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Edit Profile Settings</h3>
                        
                        <form onSubmit={handleUpdateProfile} className="space-y-3.5 bg-slate-900/60 p-4 rounded-2xl border border-slate-900">
                          
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Full Name</label>
                            <input 
                              type="text"
                              value={editName}
                              onChange={e => setEditName(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200"
                              placeholder="Peter Find Love"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-400 uppercase">Age</label>
                              <input 
                                type="number"
                                value={editAge}
                                onChange={e => setEditAge(Number(e.target.value))}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-400 uppercase">Gender</label>
                              <select 
                                value={editGender}
                                onChange={e => setEditGender(e.target.value as any)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200"
                              >
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                              </select>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-400 uppercase">City Address</label>
                              <input 
                                type="text"
                                value={editAddress}
                                onChange={e => setEditAddress(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-slate-400 uppercase">Telegram</label>
                              <input 
                                type="text"
                                value={editTelegram}
                                onChange={e => setEditTelegram(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200"
                              />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Occupation</label>
                            <input 
                              type="text"
                              value={editOccupation}
                              onChange={e => setEditOccupation(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Phone Number</label>
                            <input 
                              type="text"
                              value={editPhone}
                              onChange={e => setEditPhone(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Bio / About Me</label>
                            <textarea 
                              value={editAboutMe}
                              onChange={e => setEditAboutMe(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200 resize-none"
                              rows={2}
                            />
                          </div>

                          {/* Profile Photo edit */}
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase block">Profile Image File</label>
                            <label className="flex items-center gap-2 justify-center py-2 bg-slate-950 border border-dashed border-slate-800 hover:border-rose-500 rounded-xl cursor-pointer text-[11px] text-slate-300 transition">
                              <Upload className="w-3.5 h-3.5 text-slate-400" />
                              <span>Replace Profile Image</span>
                              <input 
                                type="file" 
                                accept="image/*"
                                onChange={e => handleImageFileChange(e, false, false)}
                                className="hidden"
                              />
                            </label>
                          </div>

                          <button 
                            type="submit"
                            onClick={initEditProfileForm} // prep before saving
                            className="w-full py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs rounded-xl transition cursor-pointer"
                          >
                            Save Profile Changes
                          </button>
                        </form>
                      </div>

                      {/* SECURITY PASSWORD CHANGE SECTION */}
                      <div className="space-y-3">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Change Account Password</h3>
                        
                        <form onSubmit={handleChangePassword} className="space-y-3 bg-slate-900/60 p-4 rounded-2xl border border-slate-900">
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Current Password</label>
                            <input 
                              type="password"
                              value={settingsOldPassword}
                              onChange={e => setSettingsOldPassword(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200"
                              placeholder="••••••"
                              required
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">New Password</label>
                            <input 
                              type="password"
                              value={settingsNewPassword}
                              onChange={e => setSettingsNewPassword(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200"
                              placeholder="••••••"
                              required
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Confirm New Password</label>
                            <input 
                              type="password"
                              value={settingsConfirmPassword}
                              onChange={e => setSettingsConfirmPassword(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200"
                              placeholder="••••••"
                              required
                            />
                          </div>

                          <button 
                            type="submit"
                            className="w-full py-2.5 bg-slate-800 hover:bg-slate-750 text-slate-100 font-bold text-xs rounded-xl border border-slate-700 transition cursor-pointer"
                          >
                            Change Password
                          </button>
                        </form>
                      </div>

                      {/* PRIVACY CONTROLS */}
                      <div className="space-y-3">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Privacy & Notifications</h3>
                        <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-900 space-y-3 text-xs text-slate-300">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-semibold text-slate-200">Go Incognito</p>
                              <p className="text-[10px] text-slate-400">Hide your card from Discovery feeds</p>
                            </div>
                            <input type="checkbox" className="w-4 h-4 text-rose-500 bg-slate-900 border-slate-800 rounded focus:ring-0" />
                          </div>
                          <div className="flex items-center justify-between pt-2 border-t border-slate-950">
                            <div>
                              <p className="font-semibold text-slate-200">Email Notifications</p>
                              <p className="text-[10px] text-slate-400">Notify me about new matches</p>
                            </div>
                            <input type="checkbox" defaultChecked className="w-4 h-4 text-rose-500 bg-slate-900 border-slate-800 rounded focus:ring-0" />
                          </div>
                        </div>
                      </div>

                      {/* LANGUAGE SELECTOR */}
                      <div className="space-y-3">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t("language")}</h3>
                        <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-900 space-y-3 text-xs text-slate-300">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-semibold text-slate-200">{t("language")}</p>
                              <p className="text-[10px] text-slate-400">Filannoo afaanii jijjiiri / Select app language</p>
                            </div>
                            <select 
                              value={language}
                              onChange={e => {
                                const val = e.target.value as "en" | "om";
                                setLanguage(val);
                                localStorage.setItem("petraa_language", val);
                                addToast(val === "en" ? "Language updated to English" : "Afaan gara Afaan Oromootti jijjiirameera", "success");
                              }}
                              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-rose-500 cursor-pointer"
                            >
                              <option value="en">English</option>
                              <option value="om">Afaan Oromoo</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* LOGOUT BUTTON */}
                      <button 
                        onClick={handleLogout}
                        className="w-full py-3.5 bg-rose-950/40 hover:bg-rose-950/60 text-rose-400 border border-rose-900/40 hover:border-rose-900 font-bold text-xs rounded-2xl transition cursor-pointer flex items-center justify-center gap-2"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>{t("logout")}</span>
                      </button>

                    </div>
                  )}

                </div>

                {/* BOTTOM PERSISTENT PHONE NAVIGATION TAB BAR */}
                <div className="border-t border-slate-900 bg-slate-950/95 py-2.5 px-6 flex items-center justify-between z-10 text-slate-400">
                  <button 
                    onClick={() => {
                      setActiveTab("swipe");
                      setSelectedChatMatch(null);
                    }}
                    className={`flex flex-col items-center gap-1 cursor-pointer transition ${activeTab === "swipe" ? "text-rose-500" : "hover:text-slate-200"}`}
                  >
                    <Heart className={`w-5 h-5 ${activeTab === "swipe" ? "fill-rose-500" : ""}`} />
                    <span className="text-[9px] font-semibold">{t("swipe")}</span>
                  </button>

                  <button 
                    onClick={() => {
                      setActiveTab("chats");
                    }}
                    className={`flex flex-col items-center gap-1 cursor-pointer transition relative ${activeTab === "chats" ? "text-rose-500" : "hover:text-slate-200"}`}
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-[9px] font-semibold">{t("chats")}</span>
                    {/* Badge alert indicator for matches */}
                    {getMyMatches().length > 0 && (
                      <span className="absolute top-[-2px] right-0.5 bg-rose-500 text-white font-mono text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">
                        {getMyMatches().length}
                      </span>
                    )}
                  </button>

                  {/* ADMIN BAR TAB (Only visible for Admins, or as dynamic link in this prototype for review) */}
                  <button 
                    onClick={() => {
                      setActiveTab("admin");
                      setSelectedChatMatch(null);
                    }}
                    className={`flex flex-col items-center gap-1 cursor-pointer transition relative ${activeTab === "admin" ? "text-rose-500" : "hover:text-slate-200"}`}
                  >
                    <ShieldAlert className="w-5 h-5" />
                    <span className="text-[9px] font-semibold">{t("admin")}</span>
                  </button>

                  <button 
                    onClick={() => {
                      setActiveTab("settings");
                      setSelectedChatMatch(null);
                      initEditProfileForm();
                    }}
                    className={`flex flex-col items-center gap-1 cursor-pointer transition ${activeTab === "settings" ? "text-rose-500" : "hover:text-slate-200"}`}
                  >
                    <SettingsIcon className="w-5 h-5" />
                    <span className="text-[9px] font-semibold">{t("settings")}</span>
                  </button>
                </div>

              </div>
            )}

            {/* VIRTUAL HOME INDICATOR FOR PHONE BAR ACCENT */}
            <div className="h-6 w-full flex items-center justify-center bg-slate-950 pb-1 z-30 select-none pointer-events-none">
              <div className="w-32 h-1 bg-slate-700 rounded-full" />
            </div>

          </div>

          {/* DYNAMIC INNER OVERLAY: PROFILE FULL GALLEY / DETAILS MODAL */}
          <AnimatePresence>
            {inspectedProfile && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-slate-950/95 z-40 flex flex-col overflow-hidden text-left"
              >
                {/* Header */}
                <div className="px-5 py-4 border-b border-slate-900 bg-slate-950/80 backdrop-blur flex items-center justify-between sticky top-0">
                  <div className="flex items-center gap-1.5">
                    <button 
                      onClick={() => setInspectedProfile(null)}
                      className="p-1 text-slate-400 hover:text-slate-200"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <span className="font-bold text-sm text-slate-200">Gallery & Profile Info</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setReportModalUser(inspectedProfile);
                      }}
                      className="text-xs bg-slate-900 border border-slate-800 text-slate-400 px-2.5 py-1 rounded-xl flex items-center gap-1"
                    >
                      <Flag className="w-3.5 h-3.5" />
                      <span>Report</span>
                    </button>
                    <button
                      onClick={() => {
                        handleBlockUser(inspectedProfile.id);
                      }}
                      className="text-xs bg-slate-900 border border-slate-800 text-rose-400 px-2.5 py-1 rounded-xl"
                    >
                      Block
                    </button>
                  </div>
                </div>

                {/* Gallery Scroll Content */}
                <div className="flex-1 overflow-y-auto p-5 space-y-5">
                  
                  {/* Photo List Gallery */}
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Photo Gallery</p>
                    
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="col-span-2 aspect-[4/5] rounded-3xl overflow-hidden border border-slate-800">
                        <img 
                          src={inspectedProfile.profilePhoto} 
                          alt="Main Profile" 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      
                      {inspectedProfile.additionalPhotos && inspectedProfile.additionalPhotos.map((photo, i) => (
                        <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
                          <img 
                            src={photo} 
                            alt={`gallery-${i}`} 
                            className="w-full h-full object-cover" 
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Profile Details Cards */}
                  <div className="bg-slate-900/50 rounded-3xl border border-slate-800 p-5 space-y-4">
                    <div className="flex items-baseline justify-between">
                      <h3 className="text-xl font-bold text-white">{inspectedProfile.name}, <span className="text-rose-400">{inspectedProfile.age}</span></h3>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs text-slate-300">
                      <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-900">
                        <MapPin className="w-4 h-4 text-rose-500" />
                        <span className="truncate">{inspectedProfile.address}</span>
                      </div>
                      <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-900">
                        <Briefcase className="w-4 h-4 text-slate-400" />
                        <span className="truncate">{inspectedProfile.occupation}</span>
                      </div>
                      <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-900 col-span-2">
                        <span className="font-semibold text-slate-400">Telegram:</span>
                        <span className="text-rose-400 font-bold">{inspectedProfile.telegram}</span>
                      </div>
                      {inspectedProfile.phone && currentUser?.id === "admin_user" && (
                        <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-900 col-span-2 font-mono text-[10px]">
                          <span className="font-semibold text-slate-400">Mod Access Phone:</span>
                          <span>{inspectedProfile.phone}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-slate-950">
                      <h4 className="text-xs font-bold text-slate-300 uppercase">About Me</h4>
                      <p className="text-xs text-slate-300 leading-relaxed font-medium">
                        {inspectedProfile.aboutMe}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setInspectedProfile(null)}
                    className="w-full py-3.5 bg-slate-800 text-slate-200 text-xs font-bold rounded-2xl border border-slate-700/60 text-center"
                  >
                    Close Profile Details
                  </button>

                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* DYNAMIC INNER OVERLAY: REPORT SUBMISSION DIALOG */}
          <AnimatePresence>
            {reportModalUser && (
              <div className="absolute inset-0 bg-slate-950/90 z-50 flex items-center justify-center p-6 text-left">
                <motion.form 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  onSubmit={handleReportUser}
                  className="bg-slate-900 border border-slate-800 p-5 rounded-3xl space-y-4 max-w-sm w-full"
                >
                  <div className="flex items-center gap-2 text-rose-400">
                    <Flag className="w-5 h-5" />
                    <h3 className="font-bold text-slate-100">Report Inappropriate Account</h3>
                  </div>

                  <p className="text-xs text-slate-400">
                    Please describe why you are reporting <strong>{reportModalUser.name}</strong>. Our administrators will review the report in real-time.
                  </p>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Select Reason</label>
                    <select
                      value={reportReason}
                      onChange={e => setReportReason(e.target.value)}
                      required
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-300"
                    >
                      <option value="">-- Choose reason --</option>
                      <option value="Fake Account / Impersonation">Fake Account / Impersonation</option>
                      <option value="Harassment or Offensive Messages">Harassment or Offensive Messages</option>
                      <option value="Inappropriate Content or Photos">Inappropriate Content or Photos</option>
                      <option value="Spam / Commercial solicitation">Spam / Commercial solicitation</option>
                      <option value="Other Policy Violation">Other Policy Violation</option>
                    </select>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="flex-1 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl cursor-pointer"
                    >
                      Submit Report
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setReportModalUser(null);
                        setReportReason("");
                      }}
                      className="px-4 py-2 bg-slate-800 text-slate-400 text-xs rounded-xl hover:text-slate-200"
                    >
                      Cancel
                    </button>
                  </div>
                </motion.form>
              </div>
            )}
          </AnimatePresence>

          {/* DYNAMIC MUTUAL MATCH CELEBRATION MODAL OVERLAY */}
          <AnimatePresence>
            {newMatchCelebration && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-slate-950/95 z-50 flex flex-col justify-center items-center p-6 text-center"
              >
                <div className="space-y-6">
                  
                  {/* Floating heart bursts */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    transition={{ duration: 0.6 }}
                    className="inline-block bg-gradient-to-tr from-rose-500 to-pink-500 p-5 rounded-full shadow-2xl shadow-rose-500/30"
                  >
                    <Heart className="w-14 h-14 text-white fill-white animate-bounce" />
                  </motion.div>

                  <div className="space-y-1.5">
                    <h2 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-rose-400 via-pink-400 to-rose-500 bg-clip-text text-transparent">
                      It's a Match!
                    </h2>
                    <p className="text-slate-300 text-sm font-medium">
                      You and <strong>{newMatchCelebration.profile.name}</strong> liked each other.
                    </p>
                  </div>

                  {/* Dual avatars circle overlay */}
                  <div className="flex items-center justify-center gap-4 py-4">
                    <div className="relative">
                      <img 
                        src={currentUser?.profilePhoto} 
                        alt="You" 
                        className="w-20 h-20 rounded-full object-cover border-4 border-slate-950 ring-4 ring-rose-500"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 bg-rose-500 text-[10px] font-bold px-2 py-0.5 rounded-full text-white">YOU</span>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-rose-950 border border-rose-800 flex items-center justify-center">
                      <Heart className="w-4.5 h-4.5 text-rose-400 fill-rose-400" />
                    </div>

                    <div className="relative">
                      <img 
                        src={newMatchCelebration.profile.profilePhoto} 
                        alt="Match partner" 
                        className="w-20 h-20 rounded-full object-cover border-4 border-slate-950 ring-4 ring-rose-500"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 bg-rose-500 text-[10px] font-bold px-2 py-0.5 rounded-full text-white">MATCH</span>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-4">
                    <button
                      onClick={() => {
                        setSelectedChatMatch(newMatchCelebration.match);
                        setActiveTab("chats");
                        setNewMatchCelebration(null);
                      }}
                      className="w-full py-3.5 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 font-bold text-white rounded-2xl shadow-xl active:scale-95 transition cursor-pointer"
                    >
                      Send a Message Now
                    </button>
                    <button
                      onClick={() => setNewMatchCelebration(null)}
                      className="w-full py-3 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 font-bold text-xs rounded-2xl transition cursor-pointer"
                    >
                      Keep Swiping
                    </button>
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </main>

      {/* Presentation Footer */}
      <footer className="px-6 py-4 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 bg-slate-950/40 gap-3 z-10">
        <div>
          <p>© 2026 Petraa Inc. Developed for Peter Find Love Applet.</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Smartphone className="w-3.5 h-3.5 text-rose-500" />
            <span>Interactive Mobile Mockup Wrapper</span>
          </span>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="flex items-center gap-1.5 bg-indigo-505/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Gemini Roleplay Active</span>
          </span>
        </div>
      </footer>

    </div>
  );
}
