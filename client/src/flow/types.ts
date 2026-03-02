export type UserPath = 'newUser' | 'returningUser';
export type ProfileUpdateChoice = 'editAnswers' | 'redoOnboarding';

export type AppScreen =
  | 'landing'
  | 'signUp'
  | 'login'
  | 'accountCreated'
  | 'onboardingIntro'
  | 'onboardingStep1'
  | 'onboardingStep2'
  | 'onboardingStep3'
  | 'onboardingStep4'
  | 'onboardingComplete'
  | 'blueprintGenerated'
  | 'firstTimeGuidance'
  | 'dashboardFirstTime'
  | 'firstSessionStart'
  | 'sessionChat'
  | 'sessionWrapUp'
  | 'sessionConfirmation'
  | 'dashboardActive'
  | 'dashboardReturning'
  | 'settings'
  | 'editProfile'
  | 'profileSaved';

export type Choice = {
  value: string;
  label: string;
};

export type DashboardScreen = 'dashboardActive' | 'dashboardReturning';

export type SpeechRecognitionEvent = Event & {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
    length: number;
  };
};

export type SpeechRecognitionType = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: Event) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

declare global {
  interface Window {
    webkitSpeechRecognition?: new () => SpeechRecognitionType;
    SpeechRecognition?: new () => SpeechRecognitionType;
  }
}

export const ONBOARDING_TOTAL = 10;

export const STEP1_OPTIONS: Choice[] = [
  { value: 'Pressure or overload', label: 'Pressure or overload' },
  { value: 'Needing clarity', label: 'Needing clarity' },
  { value: 'Conflict or tension', label: 'Conflict or tension' },
  { value: 'Decision-making', label: 'Decision-making' },
  { value: 'Burnout signs', label: 'Burnout signs' },
  { value: 'Something else', label: 'Something else' }
];

export const STEP2_OPTIONS: Choice[] = [
  { value: '0-2', label: '0-2' },
  { value: '3-10', label: '3-10' },
  { value: '11-40', label: '11-40' },
  { value: '40-150', label: '40-150' },
  { value: '150+', label: '150+' }
];

export const STEP3_OPTIONS: Choice[] = [
  { value: 'Calm & grounding', label: 'Calm & grounding' },
  { value: 'Direct & efficient', label: 'Direct & efficient' },
  { value: 'Warm & encouraging', label: 'Warm & encouraging' },
  { value: 'Analytical & strategic', label: 'Analytical & strategic' },
  { value: 'Collaborative & conversational', label: 'Collaborative & conversational' }
];

export const STEP4_OPTIONS: Choice[] = [
  { value: 'Act: I move quickly to maintain momentum.', label: 'Act: I move quickly to maintain momentum.' },
  { value: 'Integrate: I slow down to take in more information.', label: 'Integrate: I slow down to take in more information.' },
  { value: 'Check: I consult key people before committing.', label: 'Check: I consult key people before committing.' },
  { value: 'Pause: I wait until priorities become clearer.', label: 'Pause: I wait until priorities become clearer.' }
];

export const TONE_OPTIONS = ['Calm & grounding', 'Direct & efficient', 'Warm & encouraging', 'Analytical & strategic'];
export const TEAM_OPTIONS = ['0-2', '3-10', '11-40', '40-150', '150+'];

export function formatTimestamp(date: Date): string {
  const formatter = new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });

  return formatter
    .format(date)
    .replace(' AM', 'a')
    .replace(' PM', 'p')
    .replace(' AM', 'a')
    .replace(' PM', 'p');
}

export function isDashboardScreen(screen: AppScreen): screen is DashboardScreen {
  return screen === 'dashboardActive' || screen === 'dashboardReturning';
}

export {};
