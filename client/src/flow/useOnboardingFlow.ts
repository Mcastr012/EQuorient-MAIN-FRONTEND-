import { useEffect, useMemo, useRef, useState } from 'react';
import {
  type DashboardScreen,
  type ProfileUpdateChoice,
  type SpeechRecognitionType,
  type UserPath,
  formatTimestamp
} from './types';

export function useOnboardingFlow() {
  const [currentScreen, setCurrentScreen] = useState<'landing' | 'signUp' | 'login' | 'accountCreated' | 'onboardingIntro' | 'onboardingStep1' | 'onboardingStep2' | 'onboardingStep3' | 'onboardingStep4' | 'onboardingComplete' | 'blueprintGenerated' | 'firstTimeGuidance' | 'dashboardFirstTime' | 'firstSessionStart' | 'sessionChat' | 'sessionWrapUp' | 'sessionConfirmation' | 'dashboardActive' | 'dashboardReturning' | 'settings' | 'editProfile' | 'profileSaved'>('landing');
  const [userPath, setUserPath] = useState<UserPath>('newUser');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [reasonForJoining, setReasonForJoining] = useState<string | null>(null);
  const [leadershipScope, setLeadershipScope] = useState<string | null>(null);
  const [coachingTone, setCoachingTone] = useState<string | null>(null);
  const [domainChoice, setDomainChoice] = useState<string | null>(null);

  const [mentalSpaceText, setMentalSpaceText] = useState('');
  const [clarityScore, setClarityScore] = useState(4);
  const [confidenceScore, setConfidenceScore] = useState(3);
  const [wellbeingScore, setWellbeingScore] = useState(4);

  const [editTone, setEditTone] = useState('Analytical & strategic');
  const [editTeamSize, setEditTeamSize] = useState('3-10');
  const [editReasonForJoining, setEditReasonForJoining] = useState('Decision-making');
  const [editDecisionStyle, setEditDecisionStyle] = useState('Act: I move quickly to maintain momentum.');
  const [updateChoice, setUpdateChoice] = useState<ProfileUpdateChoice>('editAnswers');

  const [sessionSavedMessage] = useState('Session saved. Your trends have been updated.');
  const [sessionStartedAt, setSessionStartedAt] = useState(new Date());
  const [sessionWrapUpAt, setSessionWrapUpAt] = useState(new Date());
  const [sessionSavedAt, setSessionSavedAt] = useState(new Date());
  const [sessionReturnScreen, setSessionReturnScreen] = useState<DashboardScreen>('dashboardActive');

  const [chatInput, setChatInput] = useState('');
  const [wrapInput, setWrapInput] = useState('');
  const [permissionMessage, setPermissionMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [patternsEnabled, setPatternsEnabled] = useState(true);
  const [showPatternDetails, setShowPatternDetails] = useState(false);
  const [activeTrend, setActiveTrend] = useState<'clarity' | 'confidence' | 'wellbeing' | null>(null);

  const recognitionRef = useRef<SpeechRecognitionType | null>(null);

  const safeName = useMemo(() => {
    const trimmed = fullName.trim();
    return trimmed.length > 0 ? trimmed : 'User Name';
  }, [fullName]);

  const hasSignupFields = fullName.trim().length > 0 && email.trim().length > 0 && password.trim().length > 0;
  const hasLoginFields = email.trim().length > 0 && password.trim().length > 0;
  const hasMentalSpaceText = mentalSpaceText.trim().length > 0;

  const currentDashboardScreen: DashboardScreen = userPath === 'newUser' ? 'dashboardActive' : 'dashboardReturning';
  const sessionStartedTimestampLabel = formatTimestamp(sessionStartedAt);
  const wrapUpTimestampLabel = formatTimestamp(sessionWrapUpAt);
  const savedTimestampLabel = formatTimestamp(sessionSavedAt);

  const go = (screen: typeof currentScreen) => setCurrentScreen(screen);

  const syncEditFieldsFromCurrent = () => {
    if (coachingTone) setEditTone(coachingTone);
    if (leadershipScope) setEditTeamSize(leadershipScope);
    if (reasonForJoining) setEditReasonForJoining(reasonForJoining);
    if (domainChoice) setEditDecisionStyle(domainChoice);
  };

  const startNewUserFlow = () => {
    setUserPath('newUser');
    go('signUp');
  };

  const startReturningUserFlow = () => {
    setUserPath('returningUser');
    go('login');
  };

  const completeSignup = () => {
    if (!hasSignupFields) return;
    go('accountCreated');
  };

  const completeLogin = () => {
    if (!hasLoginFields) return;
    go('dashboardReturning');
  };

  const startSession = (returnScreen: DashboardScreen) => {
    setSessionReturnScreen(returnScreen);
    setMentalSpaceText('');
    setChatInput('');
    setWrapInput('');

    const now = new Date();
    setSessionStartedAt(now);
    setSessionWrapUpAt(now);
    setSessionSavedAt(now);
    go('firstSessionStart');
  };

  const submitSessionStart = () => {
    if (!hasMentalSpaceText) return;
    go('sessionChat');
  };

  const goToSessionWrapUp = () => {
    setSessionWrapUpAt(new Date());
    go('sessionWrapUp');
  };

  const submitWrapup = () => {
    setSessionSavedAt(new Date());
    go('sessionConfirmation');
  };

  const finalizeSession = () => {
    if (userPath === 'newUser') {
      go('dashboardActive');
      return;
    }
    go(sessionReturnScreen);
  };

  const saveProfileChanges = () => {
    setCoachingTone(editTone);
    setLeadershipScope(editTeamSize);
    setReasonForJoining(editReasonForJoining);
    setDomainChoice(editDecisionStyle);

    if (updateChoice === 'redoOnboarding') {
      go('onboardingIntro');
    } else {
      go('profileSaved');
    }
  };

  const logout = () => {
    setEmail('');
    setPassword('');
    go('landing');
  };

  const togglePatternsEnabled = () => {
    setPatternsEnabled((current) => !current);
  };

  const showMorePatterns = () => {
    setShowPatternDetails(true);
  };

  const hidePatternDetails = () => {
    setShowPatternDetails(false);
  };

  const selectTrend = (trend: 'clarity' | 'confidence' | 'wellbeing') => {
    setActiveTrend((current) => (current === trend ? null : trend));
  };

  const openRecentSession = (focus: string) => {
    setMentalSpaceText(focus);
    go('sessionChat');
  };

  const openSettings = () => {
    syncEditFieldsFromCurrent();
    go('settings');
  };

  const openEditProfile = () => {
    syncEditFieldsFromCurrent();
    go('editProfile');
  };

  const handleMicTap = () => {
    const SpeechRecognitionCtor = window.SpeechRecognition ?? window.webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      setPermissionMessage('Voice input is not available in this browser.');
      return;
    }

    if (!recognitionRef.current) {
      const recognition = new SpeechRecognitionCtor();
      recognition.lang = 'en-US';
      recognition.interimResults = true;
      recognition.continuous = true;

      recognition.onresult = (event) => {
        let transcript = '';
        for (let index = 0; index < event.results.length; index += 1) {
          transcript += event.results[index][0].transcript;
        }
        setMentalSpaceText(transcript.trim());
      };

      recognition.onerror = () => {
        setPermissionMessage('Enable microphone access in browser settings.');
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
      return;
    }

    setPermissionMessage('');
    recognitionRef.current.start();
    setIsRecording(true);
  };

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  return {
    currentScreen,
    userPath,
    fullName,
    email,
    password,
    reasonForJoining,
    leadershipScope,
    coachingTone,
    domainChoice,
    mentalSpaceText,
    clarityScore,
    confidenceScore,
    wellbeingScore,
    editTone,
    editTeamSize,
    editReasonForJoining,
    editDecisionStyle,
    updateChoice,
    sessionSavedMessage,
    chatInput,
    wrapInput,
    permissionMessage,
    isRecording,
    patternsEnabled,
    showPatternDetails,
    activeTrend,

    safeName,
    hasSignupFields,
    hasLoginFields,
    hasMentalSpaceText,
    currentDashboardScreen,
    sessionStartedTimestampLabel,
    wrapUpTimestampLabel,
    savedTimestampLabel,

    setFullName,
    setEmail,
    setPassword,
    setReasonForJoining,
    setLeadershipScope,
    setCoachingTone,
    setDomainChoice,
    setMentalSpaceText,
    setClarityScore,
    setConfidenceScore,
    setWellbeingScore,
    setEditTone,
    setEditTeamSize,
    setEditReasonForJoining,
    setEditDecisionStyle,
    setUpdateChoice,
    setChatInput,
    setWrapInput,

    go,
    startNewUserFlow,
    startReturningUserFlow,
    completeSignup,
    completeLogin,
    startSession,
    submitSessionStart,
    goToSessionWrapUp,
    submitWrapup,
    finalizeSession,
    saveProfileChanges,
    openSettings,
    openEditProfile,
    logout,
    handleMicTap,
    togglePatternsEnabled,
    showMorePatterns,
    hidePatternDetails,
    selectTrend,
    openRecentSession
  };
}
